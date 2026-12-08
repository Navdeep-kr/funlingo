package com.speakquest.app

import android.content.ContentValues
import android.content.Intent
import android.os.Build
import android.os.Bundle
import android.os.Environment
import android.provider.MediaStore
import android.speech.RecognitionListener
import android.speech.RecognizerIntent
import android.speech.SpeechRecognizer
import android.speech.tts.TextToSpeech
import android.util.Base64
import io.flutter.embedding.android.FlutterActivity
import io.flutter.embedding.engine.FlutterEngine
import io.flutter.plugin.common.MethodChannel
import java.io.File
import java.util.Locale

class MainActivity : FlutterActivity(), TextToSpeech.OnInitListener {
    private val channelName = "com.speakquest/native"
    private var methodChannel: MethodChannel? = null
    private var tts: TextToSpeech? = null
    private var ttsReady = false
    private var speechRecognizer: SpeechRecognizer? = null

    override fun configureFlutterEngine(flutterEngine: FlutterEngine) {
        super.configureFlutterEngine(flutterEngine)
        tts = TextToSpeech(applicationContext, this)
        val channel = MethodChannel(flutterEngine.dartExecutor.binaryMessenger, channelName)
        methodChannel = channel

        channel.setMethodCallHandler { call, result ->
            when (call.method) {
                "ttsSpeak" -> {
                    val text = call.argument<String>("text") ?: ""
                    val lang = call.argument<String>("lang") ?: "en-US"
                    val rate = (call.argument<Double>("rate") ?: 1.0).toFloat()
                    if (ttsReady && text.isNotBlank()) {
                        runOnUiThread {
                            try {
                                tts?.language = Locale.forLanguageTag(lang)
                                tts?.setSpeechRate(rate.coerceIn(0.5f, 1.8f))
                                tts?.speak(text, TextToSpeech.QUEUE_FLUSH, null, "sq_tts")
                                result.success(true)
                            } catch (e: Exception) {
                                result.success(false)
                            }
                        }
                    } else {
                        result.success(false)
                    }
                }
                "ttsStop" -> {
                    runOnUiThread {
                        try { tts?.stop() } catch (_: Exception) {}
                        result.success(true)
                    }
                }
                "sttStart" -> {
                    val lang = call.argument<String>("lang") ?: "en-US"
                    runOnUiThread {
                        result.success(startNativeStt(lang))
                    }
                }
                "sttStop" -> {
                    runOnUiThread {
                        stopNativeStt()
                        result.success(true)
                    }
                }
                "scheduleReminder" -> {
                    val hour = call.argument<Int>("hour") ?: 20
                    val minute = call.argument<Int>("minute") ?: 0
                    DailyReminderReceiver.scheduleDaily(applicationContext, hour, minute)
                    result.success(true)
                }
                "cancelReminder" -> {
                    DailyReminderReceiver.cancelDaily(applicationContext)
                    result.success(true)
                }
                "testReminder" -> {
                    DailyReminderReceiver.showNotification(applicationContext)
                    result.success(true)
                }
                "saveFile" -> {
                    val filename = call.argument<String>("filename") ?: "speakquest-export.dat"
                    val mimeType = call.argument<String>("mimeType") ?: "application/octet-stream"
                    val b64 = call.argument<String>("base64Data") ?: ""
                    result.success(saveToDownloads(filename, mimeType, b64))
                }
                else -> result.notImplemented()
            }
        }
    }

    override fun onInit(status: Int) {
        ttsReady = (status == TextToSpeech.SUCCESS)
        if (ttsReady) {
            try { tts?.language = Locale.US } catch (_: Exception) {}
        }
    }

    private fun emitSpeechEvent(type: String, text: String = "", code: Int = 0) {
        runOnUiThread {
            methodChannel?.invokeMethod(
                "onSpeechEvent",
                mapOf("type" to type, "text" to text, "code" to code)
            )
        }
    }

    private fun startNativeStt(lang: String): Boolean {
        if (!SpeechRecognizer.isRecognitionAvailable(applicationContext)) {
            return false
        }
        stopNativeStt()
        return try {
            val sr = SpeechRecognizer.createSpeechRecognizer(applicationContext)
            speechRecognizer = sr
            sr.setRecognitionListener(object : RecognitionListener {
                override fun onReadyForSpeech(params: Bundle?) {
                    emitSpeechEvent("ready")
                }
                override fun onBeginningOfSpeech() {}
                override fun onRmsChanged(rmsdB: Float) {}
                override fun onBufferReceived(buffer: ByteArray?) {}
                override fun onEndOfSpeech() {}
                override fun onError(error: Int) {
                    emitSpeechEvent("error", code = error)
                }
                override fun onResults(results: Bundle?) {
                    val list = results?.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION)
                    val text = list?.firstOrNull() ?: ""
                    emitSpeechEvent("final", text = text)
                }
                override fun onPartialResults(partialResults: Bundle?) {
                    val list = partialResults?.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION)
                    val text = list?.firstOrNull() ?: ""
                    if (text.isNotBlank()) emitSpeechEvent("interim", text = text)
                }
                override fun onEvent(eventType: Int, params: Bundle?) {}
            })

            val intent = Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).apply {
                putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
                putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang)
                putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true)
                putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1)
            }
            sr.startListening(intent)
            true
        } catch (e: Exception) {
            false
        }
    }

    private fun stopNativeStt() {
        try {
            speechRecognizer?.cancel()
            speechRecognizer?.destroy()
        } catch (_: Exception) {}
        speechRecognizer = null
    }

    private fun saveToDownloads(filename: String, mimeType: String, base64Data: String): Boolean {
        return try {
            val bytes = Base64.decode(base64Data, Base64.DEFAULT)
            val cleanName = filename.replace(Regex("[^a-zA-Z0-9._-]"), "_")
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                val values = ContentValues().apply {
                    put(MediaStore.Downloads.DISPLAY_NAME, cleanName)
                    put(MediaStore.Downloads.MIME_TYPE, mimeType)
                    put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS)
                }
                val uri = contentResolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values) ?: return false
                contentResolver.openOutputStream(uri)?.use { it.write(bytes) } ?: return false
            } else {
                val dir = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS) ?: filesDir
                if (!dir.exists()) dir.mkdirs()
                File(dir, cleanName).writeBytes(bytes)
            }
            true
        } catch (_: Exception) {
            false
        }
    }

    override fun onDestroy() {
        stopNativeStt()
        try {
            tts?.stop()
            tts?.shutdown()
        } catch (_: Exception) {}
        tts = null
        super.onDestroy()
    }
}
