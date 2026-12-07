package com.gabbah.costapescatore

import android.app.Activity
import android.webkit.JavascriptInterface
import android.webkit.WebView
import com.android.billingclient.api.*
import org.json.JSONObject

/** Acquisti in-app per la pagina del gioco: window.CostaBilling.buy(id) / prices() / restore(). */
class BillingBridge(private val act: Activity, private val web: WebView) : PurchasesUpdatedListener {
    private val consumables = setOf("perle_100", "perle_550", "perle_1200")
    private val all = listOf("pass_pescatore") + consumables
    private var details: Map<String, ProductDetails> = emptyMap()
    private val client = BillingClient.newBuilder(act)
        .setListener(this)
        .enablePendingPurchases(PendingPurchasesParams.newBuilder().enableOneTimeProducts().build())
        .enableAutoServiceReconnection()
        .build()

    init { connect() }

    private fun connect(then: (() -> Unit)? = null) {
        if (client.isReady) { then?.invoke(); return }
        client.startConnection(object : BillingClientStateListener {
            override fun onBillingSetupFinished(r: BillingResult) { if (r.responseCode == BillingClient.BillingResponseCode.OK) { loadDetails(); then?.invoke() } }
            override fun onBillingServiceDisconnected() {}
        })
    }

    private fun loadDetails() {
        val params = QueryProductDetailsParams.newBuilder().setProductList(all.map {
            QueryProductDetailsParams.Product.newBuilder().setProductId(it).setProductType(BillingClient.ProductType.INAPP).build()
        }).build()
        client.queryProductDetailsAsync(params) { r, res ->
            if (r.responseCode != BillingClient.BillingResponseCode.OK) return@queryProductDetailsAsync
            details = res.productDetailsList.associateBy { it.productId }
            val prices = JSONObject()
            details.forEach { (id, d) -> d.oneTimePurchaseOfferDetails?.let { prices.put(id, it.formattedPrice) } }
            js("window.onCostaPrices && window.onCostaPrices(${JSONObject.quote(prices.toString())})")
        }
    }

    @JavascriptInterface fun prices() { connect { loadDetails() } }

    @JavascriptInterface fun buy(id: String) {
        act.runOnUiThread {
            connect {
                val d = details[id] ?: run { js("window.onCostaError && window.onCostaError('Prodotto non disponibile')"); return@connect }
                val p = BillingFlowParams.ProductDetailsParams.newBuilder().setProductDetails(d).build()
                client.launchBillingFlow(act, BillingFlowParams.newBuilder().setProductDetailsParamsList(listOf(p)).build())
            }
        }
    }

    @JavascriptInterface fun restore() {
        connect {
            client.queryPurchasesAsync(QueryPurchasesParams.newBuilder().setProductType(BillingClient.ProductType.INAPP).build()) { r, list ->
                if (r.responseCode == BillingClient.BillingResponseCode.OK) list.forEach { handle(it) }
            }
        }
    }

    override fun onPurchasesUpdated(r: BillingResult, list: MutableList<Purchase>?) {
        if (r.responseCode == BillingClient.BillingResponseCode.OK) list?.forEach { handle(it) }
    }

    private fun handle(p: Purchase) {
        if (p.purchaseState != Purchase.PurchaseState.PURCHASED) return
        val id = p.products.firstOrNull() ?: return
        // Prima il gioco accredita e salva (risponde true), poi l'acquisto si consuma o si conferma.
        // Se l'app si chiude nel mezzo, al prossimo avvio restore() lo ritrova e il gioco non lo accredita due volte (token).
        give(id, p.purchaseToken) { ok ->
            if (!ok) return@give
            if (id in consumables) {
                client.consumeAsync(ConsumeParams.newBuilder().setPurchaseToken(p.purchaseToken).build()) { _, _ -> }
            } else if (!p.isAcknowledged) {
                client.acknowledgePurchase(AcknowledgePurchaseParams.newBuilder().setPurchaseToken(p.purchaseToken).build()) {}
            }
        }
    }

    private fun give(id: String, token: String, done: (Boolean) -> Unit) = act.runOnUiThread {
        web.evaluateJavascript("window.onCostaPurchase ? window.onCostaPurchase(${JSONObject.quote(id)}, ${JSONObject.quote(token)}) : false") { r ->
            done(r == "true")
        }
    }
    private fun js(code: String) = act.runOnUiThread { web.evaluateJavascript(code, null) }
    fun close() { try { client.endConnection() } catch (_: Exception) {} }
}
