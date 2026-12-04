package com.speakquest.app

import android.app.AlarmManager
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.os.Build
import java.util.Calendar

class DailyReminderReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent?) {
        val action = intent?.action ?: ""
        if (action == Intent.ACTION_BOOT_COMPLETED) {
            val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
            if (prefs.getBoolean(KEY_ENABLED, false)) {
                val h = prefs.getInt(KEY_HOUR, 20)
                val m = prefs.getInt(KEY_MINUTE, 0)
                scheduleDaily(context, h, m)
            }
            return
        }
        showNotification(context)
    }

    companion object {
        private const val PREFS_NAME = "speakquest_prefs"
        private const val KEY_ENABLED = "reminder_enabled"
        private const val KEY_HOUR = "reminder_hour"
        private const val KEY_MINUTE = "reminder_minute"
        private const val CHANNEL_ID = "speakquest_daily_reminders"
        private const val NOTIFY_ID = 1042
        private const val ACTION_DAILY_ALARM = "com.speakquest.app.ACTION_DAILY_REMINDER"

        private fun buildAlarmPendingIntent(context: Context): PendingIntent {
            val intent = Intent(context, DailyReminderReceiver::class.java).apply {
                action = ACTION_DAILY_ALARM
            }
            val flags = PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            return PendingIntent.getBroadcast(context, NOTIFY_ID, intent, flags)
        }

        fun scheduleDaily(context: Context, hour: Int, minute: Int) {
            val safeHour = hour.coerceIn(0, 23)
            val safeMin = minute.coerceIn(0, 59)
            context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
                .edit()
                .putBoolean(KEY_ENABLED, true)
                .putInt(KEY_HOUR, safeHour)
                .putInt(KEY_MINUTE, safeMin)
                .apply()

            val cal = Calendar.getInstance().apply {
                set(Calendar.HOUR_OF_DAY, safeHour)
                set(Calendar.MINUTE, safeMin)
                set(Calendar.SECOND, 0)
                set(Calendar.MILLISECOND, 0)
                if (timeInMillis <= System.currentTimeMillis()) {
                    add(Calendar.DAY_OF_YEAR, 1)
                }
            }

            val am = context.getSystemService(Context.ALARM_SERVICE) as? AlarmManager
            am?.setInexactRepeating(
                AlarmManager.RTC_WAKEUP,
                cal.timeInMillis,
                AlarmManager.INTERVAL_DAY,
                buildAlarmPendingIntent(context)
            )
        }

        fun cancelDaily(context: Context) {
            context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
                .edit()
                .putBoolean(KEY_ENABLED, false)
                .apply()
            val am = context.getSystemService(Context.ALARM_SERVICE) as? AlarmManager
            am?.cancel(buildAlarmPendingIntent(context))
        }

        fun showNotification(context: Context) {
            val nm = context.getSystemService(Context.NOTIFICATION_SERVICE) as? NotificationManager ?: return
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                val channel = NotificationChannel(
                    CHANNEL_ID,
                    "Daily Practice Reminders",
                    NotificationManager.IMPORTANCE_DEFAULT
                ).apply {
                    description = "Daily spoken English practice reminders to protect your SpeakQuest streak"
                }
                nm.createNotificationChannel(channel)
            }

            val openIntent = Intent(context, MainActivity::class.java).apply {
                flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP
            }
            val contentPi = PendingIntent.getActivity(
                context,
                0,
                openIntent,
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            )

            val builder = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                Notification.Builder(context, CHANNEL_ID)
            } else {
                @Suppress("DEPRECATION")
                Notification.Builder(context)
            }

            val notification = builder
                .setSmallIcon(R.mipmap.ic_launcher)
                .setContentTitle("🔥 SpeakQuest Daily Practice")
                .setContentText("Spend 5 quick minutes speaking English today to grow your streak!")
                .setAutoCancel(true)
                .setContentIntent(contentPi)
                .build()

            nm.notify(NOTIFY_ID, notification)
        }
    }
}
