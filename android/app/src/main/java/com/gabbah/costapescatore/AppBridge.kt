package com.gabbah.costapescatore

import android.Manifest
import android.app.Activity
import android.app.AlarmManager
import android.app.PendingIntent
import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import android.webkit.JavascriptInterface
import org.json.JSONArray

/** Condivisione, copia testo e promemoria: window.CostaApp.share / copy / schedule. */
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

    /** "granted" se le notifiche sono permesse (sempre, prima di Android 13), altrimenti "ask". */
    @JavascriptInterface fun notifState(): String =
        if (Build.VERSION.SDK_INT < 33 || act.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED) "granted" else "ask"

    /** Chiede il permesso: solo dopo che il gioco ha spiegato a cosa serve e il giocatore ha detto sì. */
    @JavascriptInterface fun askNotif() {
        if (Build.VERSION.SDK_INT >= 33) act.runOnUiThread { act.requestPermissions(arrayOf(Manifest.permission.POST_NOTIFICATIONS), 77) }
    }

    /** list = [{id, at (ms), title, text}] — promemoria locali, nessun server. Salvati anche per riprogrammarli dopo un riavvio. */
    @JavascriptInterface fun schedule(list: String) {
        try { JSONArray(list) } catch (_: Exception) { return }
        act.getSharedPreferences("costa", Context.MODE_PRIVATE).edit().putString("notifs", list).apply()
        Reminders.set(act, list)
    }
}
