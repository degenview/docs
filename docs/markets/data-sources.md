# Data sources

DegenView gets candles and quotes straight from public market-data providers. Most need no setup. The [Setup Assistant](/getting-started/setup-assistant) walks you through the optional keys on first launch, and you can reopen it any time. The services that need a key or a switch are cards on one page, **Settings ▸ Market Data**: click a card to unfold it. Stocks work without setup through Yahoo Finance; Alpaca keys are optional, and so are CoinMarketCap keys. Forex charts need a Tiingo token or an Oanda account, or come from [Yahoo Finance](/markets/symbol-search#futures-and-currency-pairs) (the pairs of the eight major currencies) or [biquote](#biquote) with no key. If you reach the internet through a proxy, see [Network and proxy](/settings/network).

To chart data of your own (files, web APIs, live streams, databases, or values your programs send), see [Your own data](/markets/your-own-data).

![The Market Data page in Settings](/images/settings/market-data.png)

## Providers

| Provider | Section in Add Chart | Good to know |
| --- | --- | --- |
| **Binance** | Crypto | Spot markets and [USDⓈ-M perpetual futures](#perpetual-futures). Live candle updates. Older history loads as you scroll back. |
| **Coinbase** | Crypto | Refreshes every few seconds. Older history loads as you scroll back. |
| **OKX** | Crypto | Spot markets, no key. Live candle updates. Older history loads as you scroll back. |
| **Kraken** | Crypto | Spot markets, no key. Live candle updates. Keeps only its newest 720 candles per timeframe (12 hours of 1m, 30 days of 1h, 2 years of 1D) and allows one request every few seconds, so there is little history to scroll back to and it refreshes slowly between live updates. |
| **Bybit** | Crypto | Spot markets and [USDT and inverse perpetual futures](#perpetual-futures), no key. Live candle updates. Older history loads as you scroll back. Not served in some countries. |
| **Bitget** | Crypto | Spot markets and [USDT perpetual futures](#perpetual-futures), no key. Live candle updates. Older history loads as you scroll back. There are no 2h candles from Bitget itself; DegenView builds them from shorter ones. Its tokenised stocks on the spot market (names such as `rAAPL`) are left out of search. Not served in some countries. |
| **KuCoin** | Crypto | Spot markets, no key. Live candle updates, except on 1W. Older history loads as you scroll back. Perpetual futures are not included. |
| **BingX** | Crypto | Spot markets and [USDT and USDC perpetual futures](#perpetual-futures), no key. Live candle updates on charts, live prices for perpetuals on watchlists. Older history loads as you scroll back, as far as BingX keeps it (about a year of 1m candles, a few years of hourly ones). Its stock, forex, commodity and index perpetuals are included. Daily, weekly and monthly candles are built from shorter ones, so they open at UTC midnight on spot too. It has no order book, liquidations or taker flow here. |
| **Gate.io** | Crypto | Spot markets, no key. Live candle updates. History reaches back about 8,900 candles of the timeframe. Not served in some countries. |
| **MEXC** | Crypto | Spot markets, no key. Live candle updates. Older history loads as you scroll back. Its tokenised stocks and commodities are left out of search. |
| **Pionex** | Crypto | Spot markets and [perpetual futures](#perpetual-futures), no key. Live updates on charts and watchlists come from its trades. Older history loads as you scroll back, as far as Pionex keeps it: the newest 10,000 candles of each length it serves, which is a week of 1m, about a year of 1h, and daily candles back to 2017 for its oldest spot pairs. It has no order book, liquidations or taker flow here. |
| **Bitvavo** | Crypto | Spot markets, priced in euros (a few in USDC), no key. Live candle updates. Older history loads as you scroll back. Has an [order book](/charts/order-book) and counts in the [taker flow](/charts/liquidations-taker-flow#taker-flow). |
| **Bitstamp** | Crypto | Newer builds. Spot markets in dollars, euros, pounds and stablecoins, no key. History back to 2011 for the oldest pairs. Live prices: a chart's forming candle moves with each trade, its volume and each new candle come with the refresh every few seconds. Its perpetual futures are left out. |
| **Bitpanda** | Crypto | The markets of Bitpanda Fusion, mostly priced in euros. Needs a Fusion API key. No live stream. See [Bitpanda](#bitpanda). |
| **Robinhood** | Crypto | US dollar crypto pairs, no key. No volume and no live stream. History is short: one day of 1m, a week of 5m, a month of 30m, three months of 1h and five years of 1D. See [Robinhood](#robinhood). |
| **Hyperliquid** | Crypto | [Perpetual futures and spot pairs](#hyperliquid), no key. Live candle updates, except on 1W and 1M. Keeps only about the newest 5,000 candles of a timeframe. |
| **DEXScreener** | Crypto | Search comes from DEXScreener and candles from GeckoTerminal, which serves about 180 days on its free tier. Longer timeframes are shallow. |
| **CoinGecko** | Crypto | No volume and no older history. Rate-limited, so it refreshes more slowly. |
| **Alpaca (IEX)** | Stocks, Options | US stocks and ETFs, and their [options](/markets/symbol-search#options) on Alpaca's free indicative feed, 15 minutes late. Also gives US stock [news](/charts/news). Needs keys. With Alpaca's paid **Algo Trader Plus** plan, stocks come from every US exchange (SIP) in real time. On the free plan, live intraday prices are IEX's, a single exchange. Volume is that of all exchanges, except in the newest minutes of a regular-session intraday chart, which show IEX's smaller figure until SIP's arrives. Daily and extended-hours bars are SIP, 15 minutes late. DegenView detects the plan by itself; there is nothing to set. |
| **Yahoo Finance** | Stocks, Indices, Futures, Forex, Options | US stocks and ETFs, their [options](/markets/symbol-search#options), [futures and currency pairs](/markets/symbol-search#futures-and-currency-pairs), no key. Candles come in 1m, 5m, 15m, 30m and daily (and 1h for US stocks and ETFs, [futures and currency pairs](/markets/symbol-search#futures-and-currency-pairs)) and fold into the rest; 1-minute history reaches back about 29 days, 5 to 30 minutes about 59 days and 1h about two years (stock charts that show pre and post market build their hours from 30 minutes and reach back about 59 days). Stock prices include pre and post market. Charts, search and watchlists take US stocks, ETFs, [Toronto stocks and ETFs](/markets/symbol-search#canadian-stocks-and-etfs) (`.TO`, `.V`), [eleven US indices](/markets/symbol-search#indices) and a fixed list of futures and currency pairs, and [ETFs on European exchanges](/markets/symbol-search#etfs) (`.PA`, `.AS`, `.DE` and a few more, with weekends skipped and the exchange's hours of 09:00 to 17:30 Central European time deciding when a price reads as live, but not its holidays), [Saudi stocks](/markets/symbol-search#saudi-stocks) (`.SR`, on the exchange's Sunday-to-Thursday week), [Indian stocks and the Nifty indices](/markets/symbol-search#indian-stocks-and-indices) (`.NS`) and [Colombian stocks and ETFs](/markets/symbol-search#colombian-stocks-and-etfs) (`.CL`, on New York's hours): other shares and exchanges (`.L`) are refused. [Scripts can read the same indices](/pine/language#us-indices). Indices have no pre and post market; the VIX has [longer hours](/markets/symbol-search#vix-hours) of its own. Not an official feed, so Yahoo may slow or refuse requests. Earnings and dividends on stock charts still need Alpaca keys and a SEC EDGAR address. |
| **Interactive Brokers** | Stocks | US stocks, ETFs and their options from Trader Workstation or IB Gateway running on your computer, no key. Regular session only. Real-time with a market data subscription, delayed otherwise. Candles are polled. See [Interactive Brokers](/markets/interactive-brokers). |
| **Moscow Exchange** | Stocks | Shares, depositary receipts and ETFs of the main board, priced in roubles, no key. 15 minutes late and marked as delayed. Candles come in 1m, 10m, 1h, 1D, 1W, 1M and 3M and fold into the rest. No live stream: a chart refreshes about every 20 seconds. Indices, bonds and futures are not included. See [Russian shares and ETFs](/markets/symbol-search#russian-shares-and-etfs). |
| **Tiingo** | Forex | Currency pairs, metals, oil and index CFDs on the free plan. Needs a token. 30m and longer, no volume. See [Forex](/markets/forex). |
| **Twelve Data** | Stocks, ETFs, Forex, Crypto | US stocks and ETFs, currency pairs, metals and coins. Needs an API key; the free plan is enough. Candles are polled within the plan's limits. Volume for stocks only. See [Twelve Data](/markets/twelve-data). |
| **dxFeed** | Stocks, ETFs, Indices, Forex, Crypto, Futures | Off until turned on. A free public demo about 15 minutes late, or your own account. See [dxFeed](/markets/dxfeed). |
| **Oanda** | Forex | Currency pairs, metals and index CFDs. Needs an Oanda account from the US, Canada, the UK, Australia, Singapore or Japan; EU and Global Markets accounts don't have the API. See [Forex](/markets/forex#oanda). |
| **biquote** | Forex, Indices, Stocks, Crypto | Newer builds. Currencies, metals, oil, indices, US shares, crypto and Turkish bazaar gold, no key. Indicative prices with a short history: see [biquote](#biquote). |
| **Deriv** | Indices | Deriv's synthetic indices (Volatility, Boom, Crash, Jump, Step, Range Break, Bull and Bear, and the baskets), no key or account. Live candles and prices. No volume. About a year of history. See [Deriv synthetic indices](#deriv). |
| **Polymarket** | Predictions | Drawn as a probability line. Has a **Trending on Polymarket** list. |
| **Kalshi** | Predictions | Drawn as a probability line. |
| **CRYPTOCAP** | Indices | The [crypto market caps](/markets/symbol-search#crypto-market-caps) `TOTAL`, `TOTAL2`, `TOTAL3`, `BTC.D`, `ETH.D`, `USDT.D`, `OTHERS` and `OTHERS.D`, from CoinMarketCap's website data: no key, not an official feed. Candles from 5m up and no volume. Older history loads as you scroll back, to late 2013 (`ETH.D`, `OTHERS` and `OTHERS.D`: July 2017). A chart refreshes slowly. |
| **CoinMarketCap** | CoinMarketCap | Altcoin Season Index, Altcoin Season History, Fear & Greed Index and Fear & Greed History. |

Volume exists for the exchanges (Binance, Coinbase, OKX, Kraken, Bybit, Bitget, KuCoin, BingX, Gate.io, MEXC, Pionex, Bitvavo, Bitstamp, Bitpanda and Hyperliquid), DEXScreener, Alpaca, Yahoo Finance, Interactive Brokers, the Moscow Exchange, dxFeed, Oanda and biquote. CoinGecko, Tiingo and Deriv have none, and neither have Yahoo's currency pairs. Prediction markets and CoinMarketCap charts are drawn as lines: they have no chart-type choice and no volume bars, and the indicator picker offers no Pine scripts on them. CoinMarketCap charts also have no indicators or scripts, so their chart settings offer only **Appearance** and **Canvas**.

## Perpetual futures

Binance, Bybit, Bitget, BingX and Pionex list a perpetual next to many spot pairs (USDⓈ-M on Binance, USDT-settled on Bybit and Bitget, USDT or USDC on BingX, mostly USDT on Pionex). Its price differs from spot, so DegenView treats it as a market of its own, written with `.P` at the end: `BTCUSDT` is spot, `BTCUSDT.P` is the perpetual. Search for `btc` and each perpetual sits right under its exchange's spot pair, labelled **Perpetual**.

Bybit also lists inverse (coin-margined) perpetuals, quoted in `USD`, such as `BTCUSD.P`. Their volume is in US dollars, as on TradingView. The [order book](/charts/order-book) shows their sizes in the coin.

A perpetual chart has history and live candles, and on Binance and Bybit its own [order book](/charts/order-book). You can put it in a [watchlist](/markets/watchlists), set price alerts on it and draw it over a spot chart with [Compare](/charts/compare).

What is different from spot:

- On Binance there are no **1s** candles, or other lengths made from seconds.
- Watchlist prices of a Bybit perpetual refresh every few seconds instead of streaming.
- It cannot be added to a portfolio as an asset.
- Funding rate, mark price and leverage are not shown. Dated futures are not listed, nor are Binance's and Bitget's coin-margined contracts or Bybit's and Bitget's USDC perpetuals.

## Hyperliquid

DegenView charts Hyperliquid's own perpetuals, its spot pairs, and the markets other teams list there. Names are written as Hyperliquid writes them, capitals and small letters included:

- `BTC` or `kPEPE`: a perpetual. `kPEPE` trades 1,000 PEPE at a time.
- `xyz:SP500` or `xyz:XYZ100`: a perpetual listed by another team, here trade.xyz's S&P 500 and Nasdaq 100. Search for `s&p 500` or `nasdaq` finds them.
- `xyz:GOLD` and `PAXG`: gold perpetuals, on trade.xyz and on Hyperliquid itself. Search for `gold`, `XAU` or `XAUUSD` finds them.
- `PURR/USDC` or `HYPE/USDC`: a spot pair. Hyperliquid numbers most pairs (`HYPE/USDC` is `@107`); DegenView shows the pair's name.

Search finds another team's market by its full name too (`xyz:SP500`) and then lists that one alone, since two teams can list the same ticker. Search labels each perpetual **Perpetual**. Prices are in dollars, and watchlists stream them.

What to know:

- History reaches back about 5,000 candles of the timeframe: about three and a half days on 1m.
- There is no order book, liquidations or taker flow for Hyperliquid.
- Hyperliquid limits live connections per internet address. With many tabs open on different timeframes, some charts may stop streaming and refresh every few seconds instead.
- Funding rate and leverage are not shown, and a perpetual cannot be added to a portfolio as an asset.
- A numbered pair added from a [watchlist import](/markets/watchlists#import-format) rather than from search is shown by its number.
- Importing from TradingView does not match Hyperliquid symbols.

## Bitpanda

The crypto markets of [Bitpanda Fusion](https://www.bitpanda.com), written `BTC-EUR`. Fusion answers only signed-in requests, so it needs a key even for prices.

1. Sign in to Bitpanda and open [API keys](https://app.bitpanda.com/my-account/apikey?tab=Fusion) in your account settings.
2. On the **Fusion** tab, create a key with the **Read** scope. A Bitpanda Public API key does not work.
3. Open **Settings ▸ Market Data ▸ Bitpanda** and paste it into **API Key**. It is saved as you type. **Test Connection** checks it.

What to know:

- Candles come in 1m, 5m, 10m, 15m, 30m, 1h, 4h and 1D and fold into the rest. Older history loads as you scroll back.
- There is no live stream: charts and watchlists refresh every few seconds.
- A watchlist row shows the change over the last 24 hours, and no volume.

This key is only for market data. [Trading on Bitpanda Fusion](/trading/live-trading) has its own card under **Settings ▸ Brokers**.

## Robinhood

Robinhood's crypto prices in US dollars, written `BTC-USD`. There is nothing to set up and no account is needed.

What to know:

- DegenView reads what Robinhood's own apps read. Robinhood does not document this for other programs, so it can change or stop without notice.
- History reaches back about a month on 1m, about a year on 5m, 30m and 1h, and to 2018 on 1D. Scroll left to load it. The other timeframes are built from these.
- Robinhood states no volume, so these charts have none.
- Charts and watchlists refresh every few seconds. The newest candle is up to 15 seconds behind on 1m and about a minute behind on longer timeframes.
- A watchlist row shows the change over the last 24 hours.

## biquote

::: info Newer builds
biquote is in builds newer than the last release.
:::

[biquote](https://biquote.io) puts currencies, metals, oil, stock indices, US shares, crypto and Turkish bazaar gold in one source, with no key and nothing to set up. Search for `eurusd`, `gold`, `us500` or `apple`; each result sits under the tab for its kind. In a [watchlist import](/markets/watchlists#import-format) write `BIQUOTE:EURUSD`.

What to know:

- Its prices are indicative: collected from third parties, not an exchange's, and they can differ from other sources.
- Its candles do not all line up with TradingView's: a currency, metal or index day ends at midnight UTC, not 5 pm New York, 4h candles start on UTC hours, share candles include early trading, and some days are missing from share history.
- History is short. It keeps about 300 one-minute candles, a week of hourly ones and 500 days. A weekly chart has about 70 candles, and there is nothing older to scroll to.
- Candles come in 1m, 5m, 15m, 30m, 1h, 4h and 1D; longer ones are built from these.
- Prices stream into charts and watchlists, one or two a second for a busy market. A chart's forming candle moves with them; its volume, and each new candle, come with the refresh every few seconds.
- Volume on its `USDT` markets is the amount traded, in USDT. On every other market it counts how often the price changed, not how much was traded.
- biquote publishes no market hours, so the countdown to the bar's close shows only while biquote says the market is open.
- A [paper order](/trading/paper-trading) does not fill on a price whose last tick is more than 30 seconds old. Its shares trade in whole shares.
- A watchlist row shows the change since the previous day's close, and **Market closed** when biquote says the market is shut.
- Crypto and share tokens written with `USDT` (such as `BTCUSDT` or `AAPLUSDT`) are listed under **Crypto**.

## Deriv synthetic indices {#deriv}

A synthetic index is a price series that [Deriv](https://deriv.com) generates from random numbers, such as **Volatility 75** or **Boom 1000**. It is traded only at Deriv and follows no market, so it cannot be charted from any other source. No key or account is needed.

![A Volatility 75 chart beside a watchlist of Deriv indices](/images/markets/deriv-chart.png)

Search by name (`volatility 75`, `boom`) or by Deriv's code (`R_75`, `BOOM1000`, `stpRNG`). They are under **All** and **Indices**, grouped as **Synthetic indices**; typing `deriv:` in front searches Deriv alone. A watchlist imports one as `DERIV:R_75`, with the code's capitals and small letters kept.

What to know:

- Candles come in 1m, 2m, 3m, 5m, 10m, 15m, 30m, 1h, 2h, 4h, 8h and 1D; longer ones are built from these. There are no seconds.
- History goes back about a year, on every timeframe.
- Prices are index points, not money, and there is no volume.
- Most indices run day and night, every day. The currency and gold **baskets** close at weekends and show no countdown to the bar's close.
- Days and weeks start at midnight UTC, and 4h and 8h candles on UTC hours, as Deriv's own do. TradingView's `DERIV:` symbols start theirs at 17:00 New York, and its prices sit slightly below Deriv's, so the two charts are close but not identical.
- The other markets Deriv offers, such as its forex and stock indices, are not included.

## How fresh is the data

Binance, OKX, Kraken, Bybit, Bitget, KuCoin, BingX, Gate.io, MEXC, Bitvavo and Hyperliquid stream live candles. Pionex streams trades to charts and watchlists. In newer builds Bitstamp streams trades to charts and watchlists. Coinbase, OKX, Kraken, Bybit (spot), Bitget, KuCoin, Gate.io, Bitvavo and Hyperliquid also stream prices to [watchlists](/markets/watchlists). Tiingo streams live forex prices, for charts and watchlists, and biquote streams prices to both. Deriv streams candles to charts and prices to watchlists. dxFeed streams candles to charts and prices to watchlists. Every other provider is polled on a timer, more slowly for rate-limited ones. The [Liquidations and taker flow](/charts/liquidations-taker-flow) panel listens to public Binance and Bybit sockets for as long as it is open, with no key, and the [order book](/charts/order-book) to the focused chart's exchange (Binance, Bybit or Bitvavo). If a refresh fails, the chart keeps the last data and shows a pill such as **Couldn't refresh · showing the last result**. Background tabs and hidden windows pause their feeds.

## Set up Alpaca for stocks (optional)

Stocks from Yahoo Finance need nothing. Use Alpaca if you prefer its feed: open **Settings ▸ Market Data ▸ Alpaca** (or the Alpaca step of the [Setup Assistant](/getting-started/setup-assistant)). You can sign in with your Alpaca account or paste an API key.

**Sign in with Alpaca**

1. Click **Connect with Alpaca**. DegenView shows what you are authorizing.
2. Click **Continue to Alpaca**. Your browser opens Alpaca, where you approve DegenView.
3. Return to DegenView. The badge says **Signed in**, and stock charts load.

DegenView never sees your Alpaca password. It keeps a sign-in token in the Keychain (Secret Service on Linux, Credential Manager on Windows) and checks that the token works for market data before it saves it. **Sign Out** removes the token from your computer; to take DegenView's access away at Alpaca, remove it under Connected Apps in [Alpaca Connect](https://app.alpaca.markets/connect).

**API keys**

They sit in the **Use API keys** card under the sign-in, closed until you open it. It says **Keys saved** at its right edge when you have saved keys, and holds the steps for getting them, the fields, **Test Connection** and **Remove Keys**.

1. The page walks you through **Getting your keys**: create a free account and generate a key in the API Keys section of the Alpaca dashboard.
2. Paste **API Key ID** and **Secret Key**. They save as you type, and the badge changes to **Keys saved**.
3. Use **Remove Keys** to delete them.

You can use both. While you are signed in, the sign-in is used and your saved keys stay as they are. Sign out and the keys are used again. Dividends and splits on a stock chart use the same login: the sign-in while you are signed in, otherwise your keys.

![The Alpaca card in Settings](/images/settings/alpaca.png)

Without keys, Alpaca's results in the **Stocks** section say **Set up Alpaca before adding a stock chart.** and offers **Open Settings**.

## Set up forex

Tiingo needs a free token, and Oanda needs an account; [biquote](#biquote) needs neither. See [Forex, metals & index CFDs](/markets/forex).

## SEC EDGAR for company data

Earnings, statements and filings of US companies come from the SEC. See [US stock events & financials](/markets/us-stocks).

## CoinMarketCap key (optional)

**Settings ▸ Market Data ▸ CoinMarketCap** works in **Public API mode** without a key. A key only raises rate limits. **Test Connection** checks it.

![The CoinMarketCap card in Settings](/images/settings/cmc.png)

::: info Where keys are stored
On macOS keys go to the Keychain, on Linux to the Secret Service, and on Windows to Windows Credential Manager. You can also set the environment variables `DEGENVIEW_ALPACA_KEY_ID`, `DEGENVIEW_ALPACA_SECRET_KEY`, `DEGENVIEW_CMC_API_KEY`, `DEGENVIEW_BITPANDA_API_KEY` and `DEGENVIEW_TIINGO_API_KEY` before starting DegenView; they are used when nothing is saved. See [Platforms](/reference/platforms).
:::

## Next steps

- [Adding charts](/markets/adding-charts)
- [Troubleshooting](/reference/troubleshooting) if a chart stays empty.
