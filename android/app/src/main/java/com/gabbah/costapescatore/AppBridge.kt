package com.gabbah.costapescatore

import android.app.Activity
import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.webkit.JavascriptInterface

/** Condivisione e copia testo: window.CostaApp.share(text) / copy(text). */
class AppBridge(private val act: Activity) {
    @JavascriptInterface fun share(text: String) {
        act.runOnUiThread {
            val i = Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, text)
            act.startActivity(Intent.createChooser(i, null))
        }
    }
    @JavascriptInterface fun copy(text: String) {
        act.runOnUiThread {
            (act.getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager).setPrimaryClip(ClipData.newPlainText("Costa", text))
        }
    }
    @JavascriptInterface fun setLang(lang: String) {}
}
