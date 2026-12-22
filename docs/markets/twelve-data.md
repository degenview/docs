# Twelve Data candles

Chart candles from Twelve Data, a market data provider, in DegenView: stocks, forex pairs and crypto that your own Twelve Data account includes, free plan too. Each symbol becomes a series such as `CUSTOM:TD_AAPL` that you can put on a chart, in a [watchlist](/markets/watchlists), in a [Pine](/pine/overview) script, in an [alert](/alerts/price-alerts) or in [replay](/trading/replay).

DegenView never trades on these symbols.

## Add it

Get an API key from your Twelve Data account, then open **Settings ▸ Data Sources ▸ Add a source ▸ Add Twelve Data…**.

![The Add Twelve Data sheet](/images/markets/twelve-data-sheet.png)

1. Type your **API key**. It is kept in the system's password storage.
2. Type the **Symbols**, separated by commas or spaces, as Twelve Data writes them: `AAPL`, `EUR/USD`, `BTC/USD`, or `AAPL:NASDAQ` to name the exchange.
3. Pick the **Candle length**: 1m, 5m, 15m, 30m, 1h or 1D.
4. Pick the **Hours of the market**, which says where a day starts and ends on the chart.
5. Leave **Days of history** empty for the usual for that length, or type how far back to start.
6. Leave **Check every (seconds)** empty for the usual for that length, or type how often to ask Twelve Data for new candles.
7. Press **Add**.

## What you get

Each symbol is a series named `TD_` and the symbol, with anything but letters and digits turned into `_`: `EUR/USD` is `CUSTOM:TD_EUR_USD`. History arrives first, then DegenView asks again every so often and the candle that is still forming is updated. A symbol can be in only one source, and you can add up to 20 at a time.

Only stocks and futures come with volume: pairs and coins have none.

DegenView must be open to receive candles.

## Plan limits

Every check is one request to Twelve Data for each symbol. The free plan allows 8 requests a minute and 800 a day, so many symbols on short candles will reach it. When Twelve Data says no, the source waits and tries again, and its card in **Settings ▸ Data Sources** shows why. Fewer symbols, longer candles or a longer **Check every (seconds)** keep you inside the plan.

## Managing it

Each symbol is an ordinary [web API source](/markets/your-own-data) named `Twelve Data` and the symbol, so it appears in **Settings ▸ Data Sources**, where you can look at it, change it, turn it off or remove it.
