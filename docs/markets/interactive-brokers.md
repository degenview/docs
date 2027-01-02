# Interactive Brokers

Chart US stocks, ETFs and their options from your own Trader Workstation (TWS) or IB Gateway. They appear in the symbol search like any other market and work in [watchlists](/markets/watchlists), [Pine](/pine/overview) scripts and [alerts](/alerts/price-alerts).

TWS or IB Gateway runs on the same computer as DegenView and is the one signed in to your Interactive Brokers account, so DegenView stores no key, token or password. It only reads prices and never places orders. To trade, see [Live trading](/trading/live-trading).

## Set it up

1. Start Trader Workstation or IB Gateway and sign in.
2. In its settings, open **API ▸ Settings** and turn on **Enable ActiveX and Socket Clients**. Leave **Read-Only API** on.
3. In DegenView, open **Settings ▸ Market Data ▸ Interactive Brokers** and click **Test Connection**.
4. The first time DegenView connects, the program may ask you to accept it.

You normally have nothing to type in Settings. With **Port** empty, DegenView looks on the ports the two programs use:

| Port | Program |
| --- | --- |
| **7496** | TWS, live account |
| **7497** | TWS, paper account |
| **4001** | IB Gateway, live account |
| **4002** | IB Gateway, paper account |

If you changed the port in TWS or IB Gateway, enter it under **Port**.

## Find a market

Open the search (**⌘K**, Windows and Linux: **Ctrl+K**) and type a company name or a ticker, such as `apple` or `AAPL`. Interactive Brokers' results are listed under **Stocks** and **ETFs**. To pick it over another provider, type `IBKR:AAPL`. A share class is written with a dot, such as `BRK.B`.

It lists stocks and ETFs on US exchanges, priced in US dollars. Over-the-counter shares, listings outside the US, forex and futures are not included.

## Options

Open the search, choose the **Options** tab and pick **Interactive Brokers** in the pull-down, then a stock or ETF. The chain works as described under [Options](/markets/symbol-search#options), with these differences:

- Prices and open interest are shown for the 20 strikes nearest the stock's price. Other strikes are listed without figures and chart the same way.
- Daily and longer candles are made from 30 minute ones.
- Expired contracts cannot be charted.

## Candles and prices

For a one-second chart, open a US stock or ETF such as `IBKR:AAPL`, type `1s` and press Return. You can also choose **5s**, **10s**, **15s** or **30s**. Options start at **1m**.

**Second charts update in batches.** Each candle covers the interval you chose. DegenView checks for completed candles about every 30 seconds. Interactive Brokers keeps up to six months of second bars. Opening several charts or scrolling back quickly can delay updates because the charts share a request limit.

- **Sessions** for stocks and ETFs include **Regular**, **Extended**, **23 hours** and **24 hours**. Options use regular hours.
- **Longer timeframes** use 1m, 5m, 15m, 30m and daily candles.
- **History:** older candles load as you scroll back. Interactive Brokers limits how often it answers, so a long scroll takes a moment.
- **Real-time or delayed:** prices are real-time where your account has the market data subscription, and delayed otherwise.
- On charts of one minute or longer, the newest candle normally refreshes every few seconds. Watchlist prices refresh about every 15 seconds.

TWS or IB Gateway has to be running and signed in for new prices to arrive.

## If it does not work

- **Start Trader Workstation or IB Gateway.** Check that it is running and that **Enable ActiveX and Socket Clients** is on. If you changed its port, enter the same one in DegenView.
- **Sign in there.** The program is running but not connected to Interactive Brokers.
- **No results in the search.** Without a running program, Interactive Brokers lists nothing. Type `IBKR:` before the ticker to see why.
- **Your subscriptions do not include this data.** Check the market data subscriptions of your Interactive Brokers account.
