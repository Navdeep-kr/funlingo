-keep class com.speakquest.app.** { *; }
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
-keepattributes *Annotation*
-dontwarn io.flutter.embedding.**
-dontwarn androidx.webkit.**
