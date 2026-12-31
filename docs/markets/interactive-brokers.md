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

- **Trading hours.** On an intraday stock or ETF chart, click **RTH** and choose [**Extended**](/charts/charts#extended-and-overnight-hours) to see candles with volume from 04:00 to 20:00 New York time (17:00 on half days). Options and daily or longer charts use the regular session.
- **Overnight trading.** Choose **24 hours** to start at 20:00 New York time the evening before the trading day, or **23 hours** to start at 21:00. The first hour uses the EARLY exchange and requires a Gateway or TWS version that supports it. Both sessions use SMART from 21:00 onward. Availability depends on the symbol and your market data permissions.
- **Watchlists.** A [pre-market, post-market or overnight price](/markets/watchlists#pre-market-and-post-market-prices) appears alongside the regular close when Interactive Brokers supplies the trade time and closing price. It may take another refresh to appear.
- **Timeframes:** 1m, 5m, 15m, 30m and 1D. Other lengths are made from these.
- **History:** older candles load as you scroll back. Interactive Brokers limits how often it answers, so a long scroll takes a moment.
- **Real-time or delayed:** prices are real-time where your account has the market data subscription, and delayed otherwise.
- A chart's newest candle refreshes every few seconds, and a watchlist's prices about every 15 seconds.

TWS or IB Gateway has to be running and signed in for new prices to arrive.

## If it does not work

- **Start Trader Workstation or IB Gateway.** Check that it is running and that **Enable ActiveX and Socket Clients** is on. If you changed its port, enter the same one in DegenView.
- **Sign in there.** The program is running but not connected to Interactive Brokers.
- **No results in the search.** Without a running program, Interactive Brokers lists nothing. Type `IBKR:` before the ticker to see why.
- **Your subscriptions do not include this data.** Check the market data subscriptions of your Interactive Brokers account.
