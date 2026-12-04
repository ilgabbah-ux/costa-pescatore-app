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

    /** list = [{id, at (ms), title, text}] — promemoria locali, nessun server. */
    @JavascriptInterface fun schedule(list: String) {
        val arr = try { JSONArray(list) } catch (_: Exception) { return }
        if (Build.VERSION.SDK_INT >= 33 && act.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            act.runOnUiThread { act.requestPermissions(arrayOf(Manifest.permission.POST_NOTIFICATIONS), 77) }
        }
        val am = act.getSystemService(Context.ALARM_SERVICE) as AlarmManager
        for (i in 0 until arr.length()) {
            val o = arr.getJSONObject(i)
            val it = Intent(act, NotifReceiver::class.java)
                .putExtra("id", o.getInt("id")).putExtra("title", o.getString("title")).putExtra("text", o.getString("text"))
            val pi = PendingIntent.getBroadcast(act, o.getInt("id"), it, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
            am.cancel(pi)
            am.set(AlarmManager.RTC, o.getLong("at"), pi)
        }
    }
}
