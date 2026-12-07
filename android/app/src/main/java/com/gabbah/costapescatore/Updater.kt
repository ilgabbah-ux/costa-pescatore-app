package com.gabbah.costapescatore

import android.content.Context
import org.json.JSONObject
import java.io.File
import java.net.HttpURLConnection
import java.net.URL
import java.security.MessageDigest

/**
 * Aggiornamento del gioco dal sito (GitHub Pages), un file alla volta ma sempre a versione intera.
 * - files.json elenca i file con la loro impronta: si scaricano solo quelli cambiati.
 * - I file nuovi vanno in "web_new"; solo quando sono arrivati tutti (e l'impronta torna) la versione
 *   viene applicata a "web". Se la rete cade a metà resta la versione di prima, mai un misto.
 * - Il gioco legge da "web" e, per ciò che manca, dalla copia inclusa nell'app (assets/game).
 */
class Updater(private val ctx: Context, private val remote: String, private val apkVersion: Int) {
    val web = File(ctx.filesDir, "web")
    private val next = File(ctx.filesDir, "web_new")
    private val ready = File(next, ".ready")
    @Volatile var busy = false; private set

    /** All'avvio, prima di servire file: applica una versione scaricata la volta scorsa. */
    fun prepare() {
        // app aggiornata dallo Store: la copia inclusa è più nuova di quella scaricata, si riparte da lì
        val stamp = File(web, ".apk")
        if (web.exists() && (!stamp.exists() || stamp.readText().trim() != apkVersion.toString())) {
            web.deleteRecursively(); next.deleteRecursively()
        }
        web.mkdirs(); stamp.writeText(apkVersion.toString())
        apply()
    }

    @Synchronized fun apply() {
        if (!ready.exists()) { if (next.exists() && !busy) next.deleteRecursively(); return }
        next.walkTopDown().filter { it.isFile && it.name != ".ready" }.forEach { f ->
            val dest = File(web, f.relativeTo(next).path)
            dest.parentFile?.mkdirs()
            if (!f.renameTo(dest)) { f.copyTo(dest, overwrite = true); f.delete() }
        }
        next.deleteRecursively()
    }

    private fun localManifest(): JSONObject? {
        val f = File(web, "files.json")
        val txt = if (f.exists()) f.readText() else try { ctx.assets.open("game/files.json").bufferedReader().use { it.readText() } } catch (_: Exception) { return null }
        return try { JSONObject(txt) } catch (_: Exception) { null }
    }

    /** Scarica la versione nuova in web_new (la applica chi chiama, con apply(), se il gioco non è ancora partito). */
    fun update(): Boolean {
        busy = true
        try {
            val remoteTxt = String(get("files.json?t=${System.currentTimeMillis()}", 3000) ?: return false)
            val rem = JSONObject(remoteTxt).getJSONObject("files")
            val loc = localManifest()?.optJSONObject("files")
            val todo = rem.keys().asSequence().filter { loc == null || loc.optString(it) != rem.getString(it) }.toList()
            if (todo.isEmpty()) return false
            next.deleteRecursively(); next.mkdirs()
            for (path in todo) {
                if (path.contains("..") || path.startsWith("/")) return false
                val hash = rem.getString(path)
                val bytes = get("$path?h=$hash", 15000) ?: return false
                if (sha(bytes) != hash) return false // copia del sito non ancora aggiornata: riprova al prossimo avvio
                File(next, path).apply { parentFile?.mkdirs(); writeBytes(bytes) }
            }
            File(next, "files.json").writeText(remoteTxt)
            ready.writeText("ok")
            return true
        } catch (_: Exception) {
            return false
        } finally { busy = false }
    }

    private fun get(path: String, timeout: Int): ByteArray? {
        val c = URL(remote + path).openConnection() as HttpURLConnection
        c.connectTimeout = 2500; c.readTimeout = timeout; c.useCaches = false
        c.setRequestProperty("Cache-Control", "no-cache")
        return try { if (c.responseCode == 200) c.inputStream.use { it.readBytes() } else null } finally { c.disconnect() }
    }

    private fun sha(b: ByteArray) = MessageDigest.getInstance("SHA-256").digest(b).joinToString("") { "%02x".format(it) }.take(16)
}
