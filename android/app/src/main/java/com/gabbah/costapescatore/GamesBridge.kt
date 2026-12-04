package com.gabbah.costapescatore

import android.app.Activity
import android.webkit.JavascriptInterface
import android.webkit.WebView
import com.google.android.gms.games.PlayGames
import com.google.android.gms.games.PlayGamesSdk
import com.google.android.gms.games.SnapshotsClient
import com.google.android.gms.games.snapshot.SnapshotMetadataChange
import org.json.JSONObject

/**
 * Google Play Games: classifiche (submit/show) e salvataggio nel cloud (saveCloud/loadCloud).
 * Si attiva solo quando in strings.xml c'è games_app_id (Play Console → Servizi per i giochi di Play).
 */
class GamesBridge(private val act: Activity, private val web: WebView) {
    private val appId = act.getString(R.string.games_app_id).trim()
    private val boards = mapOf("depth" to act.getString(R.string.lb_depth).trim(), "loot" to act.getString(R.string.lb_loot).trim())
    private val on = appId.isNotEmpty()
    private val SLOT = "costa_save"

    init { if (on) try { PlayGamesSdk.initialize(act) } catch (_: Exception) {} }

    @JavascriptInterface fun available(): Boolean = on && boards.values.all { it.isNotEmpty() }
    @JavascriptInterface fun cloudReady(): Boolean = on

    private fun authed(then: () -> Unit) = act.runOnUiThread {
        PlayGames.getGamesSignInClient(act).isAuthenticated.addOnSuccessListener { if (it.isAuthenticated) then() }
    }

    @JavascriptInterface fun submit(board: String, score: Long) {
        val id = boards[board] ?: return
        if (!on || id.isEmpty() || score <= 0) return
        authed { PlayGames.getLeaderboardsClient(act).submitScore(id, score) }
    }

    @JavascriptInterface fun show() {
        if (!available()) return
        act.runOnUiThread {
            val sign = PlayGames.getGamesSignInClient(act)
            sign.isAuthenticated.addOnSuccessListener { r ->
                val open = { PlayGames.getLeaderboardsClient(act).allLeaderboardsIntent.addOnSuccessListener { act.startActivityForResult(it, 9001) } }
                if (r.isAuthenticated) open() else sign.signIn().addOnSuccessListener { s -> if (s.isAuthenticated) open() }
            }
        }
    }

    @JavascriptInterface fun saveCloud(json: String) {
        if (!on) return
        authed {
            val sc = PlayGames.getSnapshotsClient(act)
            sc.open(SLOT, true, SnapshotsClient.RESOLUTION_POLICY_MOST_RECENTLY_MODIFIED).addOnSuccessListener { r ->
                val snap = r.data ?: return@addOnSuccessListener
                snap.snapshotContents.writeBytes(json.toByteArray())
                sc.commitAndClose(snap, SnapshotMetadataChange.Builder().setDescription("Costa il Pescatore").build())
            }
        }
    }

    @JavascriptInterface fun loadCloud() {
        if (!on) return
        authed {
            PlayGames.getSnapshotsClient(act).open(SLOT, true, SnapshotsClient.RESOLUTION_POLICY_MOST_RECENTLY_MODIFIED).addOnSuccessListener { r ->
                val snap = r.data ?: return@addOnSuccessListener
                val txt = try { String(snap.snapshotContents.readFully()) } catch (_: Exception) { "" }
                PlayGames.getSnapshotsClient(act).discardAndClose(snap)
                if (txt.isNotEmpty()) web.evaluateJavascript("window.onCostaCloud && window.onCostaCloud(${JSONObject.quote(txt)})", null)
            }
        }
    }
}
