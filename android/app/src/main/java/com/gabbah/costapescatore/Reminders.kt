package com.gabbah.costapescatore

import android.app.AlarmManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import org.json.JSONArray

/** Programma i promemoria locali (premio del giorno, torneo del sabato). */
object Reminders {
    fun set(ctx: Context, list: String) {
        val arr = try { JSONArray(list) } catch (_: Exception) { return }
        val am = ctx.getSystemService(Context.ALARM_SERVICE) as AlarmManager
        val now = System.currentTimeMillis()
        for (i in 0 until arr.length()) {
            val o = arr.getJSONObject(i)
            var at = o.getLong("at")
            // dopo un riavvio una data passata slitta di una settimana (torneo) o di un giorno (premio)
            val step = if (o.getInt("id") == 2) 7 * 86_400_000L else 86_400_000L
            while (at <= now) at += step
            val it = Intent(ctx, NotifReceiver::class.java)
                .putExtra("id", o.getInt("id")).putExtra("title", o.getString("title")).putExtra("text", o.getString("text"))
            val pi = PendingIntent.getBroadcast(ctx, o.getInt("id"), it, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
            am.cancel(pi)
            am.set(AlarmManager.RTC, at, pi)
        }
    }
}

/** Al riavvio del telefono Android cancella le sveglie: qui si rimettono quelle salvate. */
class BootReceiver : BroadcastReceiver() {
    override fun onReceive(ctx: Context, i: Intent) {
        if (i.action != Intent.ACTION_BOOT_COMPLETED && i.action != "android.intent.action.MY_PACKAGE_REPLACED") return
        val list = ctx.getSharedPreferences("costa", Context.MODE_PRIVATE).getString("notifs", null) ?: return
        Reminders.set(ctx, list)
    }
}
