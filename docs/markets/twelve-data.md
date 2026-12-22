# Twelve Data

Twelve Data is a market data provider. With a key of your own, DegenView searches and charts its US stocks and ETFs, forex pairs, metals and coins like any other market: they appear in the symbol search under **Stocks**, **ETFs**, **Forex** and **Crypto**, wear the Twelve Data logo, and work in [watchlists](/markets/watchlists), [Pine](/pine/overview) scripts, [alerts](/alerts/price-alerts), [comparisons](/charts/compare) and [replay](/trading/replay). The free plan is enough to start.

DegenView never trades on these symbols. Nothing from Twelve Data appears until a key is set.

## Set it up

1. Create a Twelve Data account and copy your API key from its dashboard. The **Open Twelve Data's API keys page** button in Settings opens that page.
2. Open **Settings ▸ Twelve Data** and paste the key into **API Key**. It is saved as you type, and the badge changes to **API key configured**.
3. Click **Test Connection** to check it. A test counts as one of your plan's requests.

**Remove Key** deletes it. The key is kept in your system's secret storage, such as the macOS Keychain (see [Platforms](/reference/platforms)). The [Setup Assistant](/getting-started/setup-assistant) has a step for it too.

You can also set the environment variable `DEGENVIEW_TWELVEDATA_API_KEY` before starting DegenView. It is used only when no key is saved, and the badge in Settings still reads **Not configured**.

## Find a market

Open the search (**⌘K**, Windows and Linux: **Ctrl+K**) and type a name or a ticker: `apple`, `AAPL`, `eurusd`, `gold`, `btc`. Twelve Data's markets are listed in the tab of their kind:

| Tab | What Twelve Data lists |
| --- | --- |
| **Stocks** | Shares listed in the US, on NASDAQ, NYSE and NYSE American |
| **ETFs** | US exchange-traded funds |
| **Forex** | Currency pairs, and metals such as `XAU/USD` |
| **Crypto** | Coins against the dollar and other quotes, such as `BTC/USD` |

With no key, the tab offers **Open Settings** instead of results. To pick Twelve Data over another provider, type `TWELVEDATA:AAPL`. The same form works when you [import a watchlist](/markets/watchlists#import-format).

Its lists are downloaded the first time you search and kept for a day, so typing never waits for the network.

## Candles and prices

**Timeframes:** 1m, 5m, 15m, 30m, 1h, 4h, 1D, 1W and 1M. Other lengths are made from these. History goes back as far as Twelve Data has it: for most US stocks, to the 1990s or 2000s on daily candles.

**Stocks** follow the New York session, with regular hours only (no pre- or post-market), and have volume. **Forex pairs and coins have no volume**: Twelve Data does not send any, so volume bars, **Volume Candles** and VWAP have nothing to work with there. Forex pairs rest over the weekend.

Prices refresh by asking Twelve Data again every so often rather than through a live connection: a chart's last candle and a watchlist's prices are up to a minute old.

The countdown under the price of a stock chart counts to the close of the candle, and not while the market is shut.

## Plan limits

Twelve Data counts requests as credits. The free plan allows 8 a minute and 800 a day; larger plans allow more. DegenView reads your plan's limit once and keeps to three quarters of it, so a chart, a watchlist and the search can all be open together. Many watchlist rows on a small plan refresh more slowly, and a chart that waits for its turn shows its candles as soon as they come. When Twelve Data refuses a request, the chart or the row says so.
