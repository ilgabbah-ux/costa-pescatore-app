package com.gabbah.costapescatore

import android.app.Activity
import android.webkit.JavascriptInterface
import android.webkit.WebView
import com.google.android.gms.ads.AdRequest
import com.google.android.gms.ads.FullScreenContentCallback
import com.google.android.gms.ads.LoadAdError
import com.google.android.gms.ads.MobileAds
import com.google.android.gms.ads.rewarded.RewardedAd
import com.google.android.gms.ads.rewarded.RewardedAdLoadCallback
import com.google.android.ump.ConsentRequestParameters
import com.google.android.ump.UserMessagingPlatform
import java.util.concurrent.atomic.AtomicBoolean

/**
 * Video premio facoltativo (AdMob): window.CostaAds.available() / show().
 * Prima chiede il consenso GDPR (UMP), poi carica un video alla volta.
 * Risultato a JS: window.onCostaReward(true|false).
 */
class AdsBridge(private val act: Activity, private val web: WebView) {
    private val unitId = act.getString(R.string.admob_rewarded)
    private var ad: RewardedAd? = null
    private var loading = false
    private val started = AtomicBoolean(false)

    init {
        val consent = UserMessagingPlatform.getConsentInformation(act)
        consent.requestConsentInfoUpdate(act, ConsentRequestParameters.Builder().build(), {
            UserMessagingPlatform.loadAndShowConsentFormIfRequired(act) { _ -> if (consent.canRequestAds()) start() }
        }, { _ -> if (consent.canRequestAds()) start() })
        if (consent.canRequestAds()) start()
    }

    private fun start() {
        if (!started.compareAndSet(false, true)) return
        act.runOnUiThread { MobileAds.initialize(act) { load() } }
    }

    private fun load() {
        if (loading || ad != null) return
        loading = true
        RewardedAd.load(act, unitId, AdRequest.Builder().build(), object : RewardedAdLoadCallback() {
            override fun onAdLoaded(a: RewardedAd) { ad = a; loading = false; js("window.onCostaAdsReady && window.onCostaAdsReady()") }
            override fun onAdFailedToLoad(e: LoadAdError) { ad = null; loading = false }
        })
    }

    @JavascriptInterface fun available(): Boolean = ad != null

    @JavascriptInterface fun show() {
        act.runOnUiThread {
            val a = ad ?: run { js("window.onCostaReward && window.onCostaReward(false)"); load(); return@runOnUiThread }
            var earned = false
            a.fullScreenContentCallback = object : FullScreenContentCallback() {
                override fun onAdDismissedFullScreenContent() { ad = null; js("window.onCostaReward && window.onCostaReward($earned)"); load() }
                override fun onAdFailedToShowFullScreenContent(e: com.google.android.gms.ads.AdError) { ad = null; js("window.onCostaReward && window.onCostaReward(false)"); load() }
            }
            a.show(act) { earned = true }
        }
    }

    private fun js(code: String) = act.runOnUiThread { web.evaluateJavascript(code, null) }
}
