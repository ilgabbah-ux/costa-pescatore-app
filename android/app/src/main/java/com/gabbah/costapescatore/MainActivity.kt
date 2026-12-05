package com.gabbah.costapescatore

import android.annotation.SuppressLint
import android.os.Bundle
import android.view.WindowManager
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.OnBackPressedCallback
import androidx.appcompat.app.AppCompatActivity
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import java.io.File
import java.net.HttpURLConnection
import java.net.URL

/**
 * Il gioco gira in una WebView su un'origine fissa (https://costa.app.local/),
 * così i salvataggi restano sempre gli stessi.
 * Ogni file viene preso prima dal sito (GitHub Pages: il gioco si aggiorna da solo all'apertura),
 * poi dalla copia salvata sul telefono, infine dalla copia inclusa nell'app (funziona anche offline).
 */
class MainActivity : AppCompatActivity() {
    private lateinit var web: WebView
    private lateinit var billing: BillingBridge
    @Volatile private var offlineUntil = 0L

    companion object {
        const val ORIGIN = "https://costa.app.local/"
        const val REMOTE = "https://ilgabbah-ux.github.io/costa-pescatore-app/"
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        installSplashScreen()
        super.onCreate(savedInstanceState)
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        WindowCompat.setDecorFitsSystemWindows(window, false)
        WindowInsetsControllerCompat(window, window.decorView).apply {
            hide(WindowInsetsCompat.Type.systemBars())
            systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
        }
        web = WebView(this)
        setContentView(web)
        web.setBackgroundColor(0xFF06202B.toInt())
        web.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            mediaPlaybackRequiresUserGesture = false
            setSupportZoom(false)
            textZoom = 100 // la grandezza del testo di sistema non deve sballare la grafica del gioco
        }
        billing = BillingBridge(this, web)
        web.addJavascriptInterface(billing, "CostaBilling")
        web.addJavascriptInterface(AppBridge(this), "CostaApp")
        web.addJavascriptInterface(GamesBridge(this, web), "CostaGames")
        web.addJavascriptInterface(AdsBridge(this, web), "CostaAds")
        web.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(view: WebView, req: WebResourceRequest): WebResourceResponse? {
                val url = req.url.toString()
                if (!url.startsWith(ORIGIN)) return null
                var path = url.removePrefix(ORIGIN).substringBefore('?').substringBefore('#')
                if (path.isEmpty()) path = "index.html"
                return serve(path)
            }
        }
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                web.evaluateJavascript("window.__costaBack ? window.__costaBack() : false") { r ->
                    if (r != "true") moveTaskToBack(true)
                }
            }
        })
        web.loadUrl(ORIGIN + "index.html")
    }

    private fun mime(p: String) = when (p.substringAfterLast('.').lowercase()) {
        "html" -> "text/html"; "js" -> "application/javascript"; "css" -> "text/css"
        "webp" -> "image/webp"; "png" -> "image/png"; "mp3" -> "audio/mpeg"
        "json", "webmanifest" -> "application/json"; else -> "application/octet-stream"
    }

    private fun serve(path: String): WebResourceResponse? {
        val type = mime(path)
        val enc = if (type.startsWith("text") || type.contains("javascript") || type.contains("json")) "utf-8" else null
        val cache = File(filesDir, "web/$path")
        // 1) dal sito, con tempi brevi: così il gioco è sempre aggiornato.
        //    Se il sito non risponde, per un minuto si salta: senza rete l'avvio resta veloce
        if (System.currentTimeMillis() >= offlineUntil) try {
            val c = URL(REMOTE + path).openConnection() as HttpURLConnection
            c.connectTimeout = 2500; c.readTimeout = 6000; c.useCaches = false
            c.setRequestProperty("Cache-Control", "no-cache")
            if (c.responseCode == 200) {
                val bytes = c.inputStream.use { it.readBytes() }
                try { cache.parentFile?.mkdirs(); cache.writeBytes(bytes) } catch (_: Exception) {}
                return WebResourceResponse(type, enc, bytes.inputStream())
            }
        } catch (_: Exception) { offlineUntil = System.currentTimeMillis() + 60_000 }
        // 2) dall'ultima copia scaricata
        if (cache.exists()) return WebResourceResponse(type, enc, cache.inputStream())
        // 3) dalla copia inclusa nell'app
        return try { WebResourceResponse(type, enc, assets.open("game/$path")) } catch (_: Exception) { null }
    }

    override fun onPause() { super.onPause(); web.evaluateJavascript("window.__costaPause && window.__costaPause()", null) }
    override fun onResume() { super.onResume(); web.evaluateJavascript("window.__costaResume && window.__costaResume()", null) }
    override fun onDestroy() { billing.close(); super.onDestroy() }
}
