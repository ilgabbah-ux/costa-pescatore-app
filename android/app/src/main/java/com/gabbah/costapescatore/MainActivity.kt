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
import androidx.core.content.pm.PackageInfoCompat
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import android.os.Handler
import android.os.Looper
import java.io.File

/**
 * Il gioco gira in una WebView su un'origine fissa (https://costa.app.local/),
 * così i salvataggi restano sempre gli stessi.
 * All'apertura Updater controlla files.json sul sito e scarica solo i file cambiati (il logo resta
 * a schermo intanto, al massimo qualche secondo). Il gioco poi legge solo dal telefono: dalla versione
 * scaricata o dalla copia inclusa nell'app, quindi funziona anche offline e non mescola mai versioni.
 */
class MainActivity : AppCompatActivity() {
    private lateinit var web: WebView
    private lateinit var billing: BillingBridge
    private lateinit var updater: Updater
    private val lock = Any()
    @Volatile private var loaded = false

    companion object {
        const val ORIGIN = "https://costa.app.local/"
        const val REMOTE = "https://ilgabbah-ux.github.io/costa-pescatore-app/"
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        val splash = installSplashScreen()
        super.onCreate(savedInstanceState)
        splash.setKeepOnScreenCondition { !loaded }
        updater = Updater(this, REMOTE, PackageInfoCompat.getLongVersionCode(packageManager.getPackageInfo(packageName, 0)).toInt())
        updater.prepare()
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
        // aggiornamento: se arriva in tempo si gioca subito con la versione nuova,
        // altrimenti si parte con quella di prima e la nuova si applica al prossimo avvio
        Thread {
            updater.update()
            synchronized(lock) { if (!loaded) updater.apply() }
            runOnUiThread { start() }
        }.start()
        Handler(Looper.getMainLooper()).postDelayed({ start() }, 7000)
    }

    private fun start() {
        synchronized(lock) { if (loaded) return; loaded = true }
        web.loadUrl(ORIGIN + "index.html")
    }

    private fun mime(p: String) = when (p.substringAfterLast('.').lowercase()) {
        "html" -> "text/html"; "js" -> "application/javascript"; "css" -> "text/css"
        "webp" -> "image/webp"; "png" -> "image/png"; "mp3" -> "audio/mpeg"
        "json", "webmanifest" -> "application/json"; "woff2" -> "font/woff2"; else -> "application/octet-stream"
    }

    private fun serve(path: String): WebResourceResponse? {
        val type = mime(path)
        val enc = if (type.startsWith("text") || type.contains("javascript") || type.contains("json")) "utf-8" else null
        val f = File(updater.web, path)
        if (f.isFile && f.canonicalPath.startsWith(updater.web.canonicalPath)) return WebResourceResponse(type, enc, f.inputStream())
        return try { WebResourceResponse(type, enc, assets.open("game/$path")) } catch (_: Exception) { null }
    }

    override fun onPause() { super.onPause(); web.evaluateJavascript("window.__costaPause && window.__costaPause()", null) }
    override fun onResume() { super.onResume(); web.evaluateJavascript("window.__costaResume && window.__costaResume()", null) }
    override fun onDestroy() { billing.close(); super.onDestroy() }
}
