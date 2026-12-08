import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:permission_handler/permission_handler.dart';
import 'package:url_launcher/url_launcher.dart';
import 'package:webview_flutter/webview_flutter.dart';
import 'package:webview_flutter_android/webview_flutter_android.dart';
import 'package:webview_flutter_wkwebview/webview_flutter_wkwebview.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  SystemChrome.setSystemUIOverlayStyle(
    const SystemUiOverlayStyle(
      statusBarColor: Colors.transparent,
      statusBarIconBrightness: Brightness.dark,
      statusBarBrightness: Brightness.light,
      systemNavigationBarColor: Color(0xFFF4EFFE),
      systemNavigationBarIconBrightness: Brightness.dark,
    ),
  );
  runApp(const FunLingoApp());
}

class FunLingoApp extends StatelessWidget {
  const FunLingoApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'SpeakQuest',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        brightness: Brightness.light,
        scaffoldBackgroundColor: const Color(0xFF1E1B4B),
        colorScheme: const ColorScheme.light(
          primary: Color(0xFF7C3AED),
          secondary: Color(0xFFF59E0B),
          surface: Color(0xFFF4EFFE),
        ),
        useMaterial3: true,
      ),
      home: const FunLingoScreen(),
    );
  }
}

class FunLingoScreen extends StatefulWidget {
  const FunLingoScreen({super.key});

  @override
  State<FunLingoScreen> createState() => _FunLingoScreenState();
}

class _FunLingoScreenState extends State<FunLingoScreen> {
  static const MethodChannel _nativeChannel = MethodChannel('com.speakquest/native');
  late final WebViewController _controller;
  bool _isLoading = true;
  bool _isDarkMode = false;
  String? _errorMessage;
  DateTime? _lastBackPressed;

  @override
  void initState() {
    super.initState();
    _setupNativeChannel();
    _initWebView();
  }

  void _applySystemTheme(bool dark) {
    if (_isDarkMode == dark) return;
    setState(() => _isDarkMode = dark);
    SystemChrome.setSystemUIOverlayStyle(
      SystemUiOverlayStyle(
        statusBarColor: Colors.transparent,
        statusBarIconBrightness: dark ? Brightness.light : Brightness.dark,
        statusBarBrightness: dark ? Brightness.dark : Brightness.light,
        systemNavigationBarColor: dark ? const Color(0xFF0F172A) : const Color(0xFFF4EFFE),
        systemNavigationBarIconBrightness: dark ? Brightness.light : Brightness.dark,
      ),
    );
  }

  void _setupNativeChannel() {
    _nativeChannel.setMethodCallHandler((call) async {
      if (call.method == 'onSpeechEvent' && call.arguments is Map) {
        final payload = jsonEncode(Map<String, dynamic>.from(call.arguments as Map));
        await _controller.runJavaScript(
          'window.onNativeSpeechEvent && window.onNativeSpeechEvent($payload);',
        );
      }
    });
  }

  void _initWebView() {
    late final PlatformWebViewControllerCreationParams params;
    if (WebViewPlatform.instance is WebKitWebViewPlatform) {
      params = WebKitWebViewControllerCreationParams(
        allowsInlineMediaPlayback: true,
        mediaTypesRequiringUserAction: const <PlaybackMediaTypes>{},
      );
    } else {
      params = const PlatformWebViewControllerCreationParams();
    }

    final WebViewController controller =
        WebViewController.fromPlatformCreationParams(params);

    controller
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..setBackgroundColor(const Color(0xFF1E1B4B))
      ..addJavaScriptChannel(
        'SpeakQuestNative',
        onMessageReceived: (JavaScriptMessage msg) async {
          try {
            final data = jsonDecode(msg.message) as Map<String, dynamic>;
            final action = data['action']?.toString() ?? '';
            if (action == 'ttsSpeak') {
              final ok = await _nativeChannel.invokeMethod<bool>('ttsSpeak', {
                'text': data['text']?.toString() ?? '',
                'lang': data['lang']?.toString() ?? 'en-US',
                'rate': (data['rate'] is num) ? (data['rate'] as num).toDouble() : 1.0,
              });
              if (ok != true && data['fallbackId'] != null) {
                final fid = jsonEncode(data['fallbackId'].toString());
                await _controller.runJavaScript(
                  'window.onNativeTtsUnavailable && window.onNativeTtsUnavailable($fid);',
                );
              }
            } else if (action == 'ttsStop') {
              await _nativeChannel.invokeMethod('ttsStop');
            } else if (action == 'sttStart') {
              var perm = await Permission.microphone.status;
              if (!perm.isGranted) {
                perm = await Permission.microphone.request();
              }
              if (!perm.isGranted) {
                await _controller.runJavaScript(
                  'window.onNativePermissionStatus && window.onNativePermissionStatus({"type":"mic_denied"});',
                );
                await _controller.runJavaScript(
                  'window.onNativeSpeechEvent && window.onNativeSpeechEvent({"type":"unavailable"});',
                );
                return;
              }
              final ok = await _nativeChannel.invokeMethod<bool>('sttStart', {
                'lang': data['lang']?.toString() ?? 'en-US',
              });
              if (ok != true) {
                await _controller.runJavaScript(
                  'window.onNativeSpeechEvent && window.onNativeSpeechEvent({"type":"unavailable"});',
                );
              }
            } else if (action == 'openAppSettings') {
              await openAppSettings();
            } else if (action == 'setTheme') {
              _applySystemTheme(data['theme']?.toString() == 'dark');
            } else if (action == 'sttStop') {
              await _nativeChannel.invokeMethod('sttStop');
            } else if (action == 'scheduleReminder') {
              await Permission.notification.request();
              await _nativeChannel.invokeMethod('scheduleReminder', {
                'hour': (data['hour'] is num) ? (data['hour'] as num).toInt() : 20,
                'minute': (data['minute'] is num) ? (data['minute'] as num).toInt() : 0,
              });
            } else if (action == 'cancelReminder') {
              await _nativeChannel.invokeMethod('cancelReminder');
            } else if (action == 'testReminder') {
              await Permission.notification.request();
              await _nativeChannel.invokeMethod('testReminder');
            } else if (action == 'saveFile') {
              await _nativeChannel.invokeMethod('saveFile', {
                'filename': data['filename']?.toString() ?? 'speakquest-export.dat',
                'mimeType': data['mimeType']?.toString() ?? 'application/octet-stream',
                'base64Data': data['base64Data']?.toString() ?? '',
              });
            }
          } catch (_) {}
        },
      )
      ..setNavigationDelegate(
        NavigationDelegate(
          onPageStarted: (_) => setState(() {
            _isLoading = true;
            _errorMessage = null;
          }),
          onPageFinished: (_) => setState(() => _isLoading = false),
          onWebResourceError: (WebResourceError error) {
            if (error.isForMainFrame ?? true) {
              setState(() => _errorMessage = error.description);
            }
          },
          onNavigationRequest: (NavigationRequest request) {
            final url = request.url;
            if (url.startsWith('http://localhost') ||
                url.startsWith('file://')) {
              return NavigationDecision.navigate;
            }
            if (url.startsWith('http://') || url.startsWith('https://')) {
              launchUrl(Uri.parse(url), mode: LaunchMode.externalApplication);
              return NavigationDecision.prevent;
            }
            return NavigationDecision.navigate;
          },
        ),
      );

    if (controller.platform is AndroidWebViewController) {
      final ap = controller.platform as AndroidWebViewController;
      AndroidWebViewController.enableDebugging(false);
      ap.setMediaPlaybackRequiresUserGesture(false);
      ap.setOnPlatformPermissionRequest(
        (PlatformWebViewPermissionRequest req) => req.grant(),
      );
    }

    controller.loadFlutterAsset('assets/web/index.html');
    _controller = controller;
  }

  Future<bool> _handlePop() async {
    try {
      final res = await _controller.runJavaScriptReturningResult(
        "window.handleNativeBack ? window.handleNativeBack() : 'exit'",
      );
      final cleaned = res.toString().replaceAll('"', '').trim();
      if (cleaned == 'handled') {
        return false;
      }
    } catch (_) {}

    if (await _controller.canGoBack()) {
      await _controller.goBack();
      return false;
    }

    final now = DateTime.now();
    if (_lastBackPressed == null ||
        now.difference(_lastBackPressed!) > const Duration(seconds: 2)) {
      _lastBackPressed = now;
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: const Text('Press back again to exit SpeakQuest'),
            duration: const Duration(seconds: 2),
            behavior: SnackBarBehavior.floating,
            backgroundColor: const Color(0xFF1E1B4B),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
          ),
        );
      }
      return false;
    }
    return true;
  }

  @override
  Widget build(BuildContext context) {
    return PopScope(
      canPop: false,
      onPopInvokedWithResult: (didPop, _) async {
        if (didPop) return;
        if (await _handlePop() && context.mounted) SystemNavigator.pop();
      },
      child: Scaffold(
        backgroundColor: _isDarkMode ? const Color(0xFF0F172A) : const Color(0xFFF4EFFE),
        body: SafeArea(
          top: true,
          bottom: false,
          child: Stack(
            children: [
              WebViewWidget(controller: _controller),

              // Error screen
              if (_errorMessage != null)
                Container(
                  color: const Color(0xFFF4EFFE),
                  padding: const EdgeInsets.all(24),
                  child: Center(
                    child: Column(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        const Icon(Icons.wifi_off_rounded, size: 64, color: Color(0xFFF59E0B)),
                        const SizedBox(height: 16),
                        const Text(
                          'Connection Notice',
                          style: TextStyle(
                            fontSize: 20,
                            fontWeight: FontWeight.bold,
                            color: Color(0xFF1E1B4B),
                          ),
                        ),
                        const SizedBox(height: 8),
                        Text(
                          _errorMessage!,
                          textAlign: TextAlign.center,
                          style: const TextStyle(fontSize: 14, color: Color(0xFF64748B)),
                        ),
                        const SizedBox(height: 24),
                        ElevatedButton.icon(
                          onPressed: () => _controller.loadFlutterAsset('assets/web/index.html'),
                          icon: const Icon(Icons.refresh_rounded),
                          label: const Text('Reload SpeakQuest'),
                          style: ElevatedButton.styleFrom(
                            backgroundColor: const Color(0xFF7C3AED),
                            foregroundColor: Colors.white,
                            padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 12),
                            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                          ),
                        ),
                      ],
                    ),
                  ),
                ),

              // Unified dark-purple native loading overlay (matches Web splash smoothly)
              if (_isLoading)
                Container(
                  decoration: const BoxDecoration(
                    gradient: RadialGradient(
                      center: Alignment(0, -0.25),
                      radius: 1.1,
                      colors: [Color(0xFF5B21B6), Color(0xFF1E1B4B), Color(0xFF0F172A)],
                    ),
                  ),
                  child: Center(
                    child: Column(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Container(
                          width: 156,
                          height: 156,
                          decoration: BoxDecoration(
                            borderRadius: BorderRadius.circular(32),
                            boxShadow: [
                              BoxShadow(
                                color: const Color(0xFF7C3AED).withOpacity(0.45),
                                blurRadius: 28,
                                offset: const Offset(0, 10),
                              ),
                            ],
                          ),
                          child: Image.asset(
                            'assets/speakquest_logo.png',
                            width: 156,
                            height: 156,
                            fit: BoxFit.contain,
                          ),
                        ),
                        const SizedBox(height: 24),
                        const SizedBox(
                          width: 26,
                          height: 26,
                          child: CircularProgressIndicator(
                            strokeWidth: 3,
                            valueColor: AlwaysStoppedAnimation<Color>(Color(0xFFF59E0B)),
                          ),
                        ),
                        const SizedBox(height: 14),
                        const Text(
                          'Loading SpeakQuest...',
                          style: TextStyle(
                            fontSize: 14,
                            color: Colors.white70,
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
            ],
          ),
        ),
      ),
    );
  }
}
