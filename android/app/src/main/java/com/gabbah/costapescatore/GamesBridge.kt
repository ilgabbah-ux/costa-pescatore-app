package com.gabbah.costapescatore

import android.app.Activity
import android.webkit.JavascriptInterface
import com.google.android.gms.games.PlayGames
import com.google.android.gms.games.PlayGamesSdk

/**
 * Classifiche Google Play Games: window.CostaGames.available() / submit(board, score) / show().
 * Si attiva solo quando in strings.xml ci sono gli ID presi dalla Play Console.
 */
class GamesBridge(private val act: Activity) {
    private val appId = act.getString(R.string.games_app_id).trim()
    private val boards = mapOf("depth" to act.getString(R.string.lb_depth).trim(), "loot" to act.getString(R.string.lb_loot).trim())
    private val on = appId.isNotEmpty() && boards.values.all { it.isNotEmpty() }

    init { if (on) try { PlayGamesSdk.initialize(act) } catch (_: Exception) {} }

    @JavascriptInterface fun available(): Boolean = on

    @JavascriptInterface fun submit(board: String, score: Long) {
        val id = boards[board] ?: return
        if (!on || id.isEmpty() || score <= 0) return
        act.runOnUiThread {
            PlayGames.getGamesSignInClient(act).isAuthenticated.addOnSuccessListener { r ->
                if (r.isAuthenticated) PlayGames.getLeaderboardsClient(act).submitScore(id, score)
            }
        }
    }

    @JavascriptInterface fun show() {
        if (!on) return
        act.runOnUiThread {
            val sign = PlayGames.getGamesSignInClient(act)
            sign.isAuthenticated.addOnSuccessListener { r ->
                val open = { PlayGames.getLeaderboardsClient(act).allLeaderboardsIntent.addOnSuccessListener { act.startActivityForResult(it, 9001) } }
                if (r.isAuthenticated) open() else sign.signIn().addOnSuccessListener { s -> if (s.isAuthenticated) open() }
            }
        }
    }
}
