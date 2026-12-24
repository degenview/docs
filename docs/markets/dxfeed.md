# dxFeed

dxFeed is a market data provider. Turn it on and DegenView searches and charts its markets like any other: they appear in the symbol search with the dxFeed logo and work in [watchlists](/markets/watchlists), [Pine](/pine/overview) scripts, [comparisons](/charts/compare) and [replay](/trading/replay). Use its free public demo, or your own dxFeed account.

DegenView never trades on these symbols. Nothing from dxFeed appears until you turn it on.

## Turn it on

Use the **dxFeed** step of the [Setup Assistant](/getting-started/setup-assistant), or Settings:

1. Open **Settings ▸ Market Data** and unfold the **dxFeed** card.
2. Turn on **Use dxFeed**.
3. Choose **Public demo**, or **My account**.

The card's badge reads **On** once dxFeed is ready. With **My account** it reads **Not configured** until an address and a token are saved.

![The dxFeed card in Settings](/images/settings/dxfeed.png)

For **My account**, type the **WebSocket address** (it starts with `wss://`) and the **Token** from your dxFeed welcome letter. The address saves as you type, the token when you leave its field. The token is kept in your system's password storage (see [Platforms](/reference/platforms)); leaving the field empty keeps the saved one. If it cannot be saved, the card says why.

Switching dxFeed off, or changing between the demo and your account, applies to open charts at once.

## The public demo

The demo needs no account. It has a few US stocks, ETFs and indices, about 15 minutes late. It answers no forex or futures candles.

Because its prices are late, [price alerts](/alerts/price-alerts) and [paper trading](/trading/paper-trading) do not act on them.

## Find a market

Open the search (**⌘K**, Windows and Linux: **Ctrl+K**) and type a name or a ticker, such as `apple` or `SPY`. dxFeed's markets are listed in the tab of their kind: **Stocks**, **ETFs**, **Indices**, **Forex**, **Crypto** or **Futures**.

![dxFeed results in the symbol search](/images/markets/dxfeed-search.png)

To search dxFeed alone, put `DXFEED:` before the symbol. Symbols are written as dxFeed writes them: `AAPL`, `SPX`, `BTC/USD:CXDXF`, or `/ES:XCME` for a future. A symbol the search list does not have is found when you type it exactly, if your connection serves it. A watchlist [import](/markets/watchlists#import-format) takes the same form.

## Charts and prices

- **Timeframes:** minutes, hours and days, and longer lengths made from them. History goes back about 8,000 candles of a length.
- **Live:** a chart's forming candle and watchlist prices stream.
- **Hours:** stocks and ETFs follow the New York session, regular hours only. An index's intraday candles start on the clock hour.
- **Countdown:** the time to the candle's close is hidden while the market is shut.

## If it shows nothing

- **Turn on dxFeed in Settings to use its charts.** The **Use dxFeed** switch is off.
- **Add your dxFeed address and token in Settings.** **My account** is chosen, and the address or the token is missing.
- **dxFeed refused your token. Check it in Settings.** Enter the token from your dxFeed welcome letter again.
- **dxFeed could not be reached.** Check the address and your connection (see [Network and proxy](/settings/network)).
- **No data.** dxFeed says nothing about a symbol it does not know, or about data your connection does not include.

## Sources added as your own data

A dxFeed source in [**Custom Sources**](/markets/your-own-data), with symbols such as `CUSTOM:DX_SPY`, works as an ordinary [stream](/markets/your-own-data#chart-a-live-stream): change it or remove it there.
