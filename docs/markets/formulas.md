# Formula charts

A formula is arithmetic over markets, charted like a market of its own: the price of Ether in Bitcoin, one stock against another, or the crypto market without a coin.

## Chart a formula

1. Press **⌘K** (Windows and Linux: **Ctrl+K**).
2. Type the formula, such as `ETHUSDT/BTCUSDT`.
3. Press **Return**. The one row listed is your formula.

![The symbol picker listing a typed formula](/images/markets/formula-picker.png)

The same works for **Compare**, **Add Chart** and a watchlist's plus.

![A chart of ETHUSDT divided by BTCUSDT](/images/markets/formula-chart.png)

## What you can write

- `+`, `-`, `*`, `/`, `^` (power), parentheses and numbers, such as `(BTC/ETH)-TOTAL2`, `NASDAQ:AAPL/NASDAQ:MSFT` or `1/OANDA:EUR_USD`.
- Up to 10 different markets in one formula. A formula cannot start with a minus.
- Name a market with its exchange (`BINANCE:SOLUSDT`, `COINBASE:BTC-USD`) to say exactly which one you mean.
- After an exchange, a pair can be written the TradingView way, in one piece: `COINBASE:BTCUSD/BINANCE:BTCUSDT`, `KRAKEN:XBTUSD`, `OANDA:EURUSD`.
- Without an exchange, a [crypto market cap](/markets/symbol-search#crypto-market-caps) such as `TOTAL2` is the index, a well-known US stock or fund such as `AAPL` or `SPY` is the share, and anything else is a Binance market (`SOL` is `SOLUSDT`). Write other stocks with their exchange, such as `NYSE:KO`.
- Two coin or currency names on their own, such as `BTC/USDT`, `BTC/ETH` or `SOL/BNB`, are searched as a trading pair. To divide one coin's price by another's, write full symbols: `ETHUSDT/BTCUSDT`.
- Where a symbol itself holds `-` or `/`, put a space before the minus or divide sign if you mean the sign.

Prediction markets, CoinMarketCap charts and [your own data](your-own-data.md) cannot be part of a formula.

## What the candles are

- The open and close are the formula applied to the markets' opens and closes.
- The high and low also take in the formula applied to all the highs and to all the lows. This is how TradingView draws its daily spread charts. On shorter intervals TradingView says it works from 1-minute data and DegenView does not, so wicks there can differ.
- Weekly, monthly and other candles longer than a day are the formula's daily candles put together, as on TradingView.
- Only times where every market has a candle are drawn. A formula with a stock in it therefore shows the stock's trading hours, and reads as closed when the stock's market is.
- Volume is the sum of the markets' volumes.

## Good to know

- A formula refreshes every little while; it does not stream tick by tick.
- In a [watchlist](/markets/watchlists), its change is since the previous day's close.
- Its values have no currency sign, and it cannot be traded on [paper](/trading/paper-trading).
- [Price alerts](/alerts/price-alerts) work on it for levels above zero.
- A formula that subtracts can go below zero. Its row then shows how far it moved, without a percentage.
- A watchlist import takes a formula as one line, such as `BINANCE:ETHUSDT/BINANCE:BTCUSDT`.
