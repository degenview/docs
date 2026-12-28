# Interactive Brokers

Chart US stocks, ETFs, their options and CME Group futures from your own Trader Workstation (TWS) or IB Gateway. They appear in the symbol search like any other market and work in [watchlists](/markets/watchlists), [Pine](/pine/overview) scripts and [alerts](/alerts/price-alerts).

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

It lists stocks and ETFs on US exchanges, priced in US dollars, and [CME Group futures](#futures). Over-the-counter shares, listings outside the US and forex are not included.

## Options

Open the search, choose the **Options** tab and pick **Interactive Brokers** in the pull-down, then a stock or ETF. The chain works as described under [Options](/markets/symbol-search#options), with these differences:

- Prices and open interest are shown for the 20 strikes nearest the stock's price. Other strikes are listed without figures and chart the same way.
- Daily and longer candles are made from 30 minute ones.
- Expired contracts cannot be charted.

## Futures

Open the search, choose the **Futures** tab and type a root (`ES`, `/ES`), a name (`gold`, `corn`) or a contract month (`ESZ6`, `ESZ2026`). Interactive Brokers results appear once TWS or IB Gateway answers. To write one directly, use `IBKR:ES1!` or `IBKR:ESZ2026`.

| Group | Products |
| --- | --- |
| Equity indices | `ES`, `NQ`, `YM`, `RTY`, and the micros `MES`, `MNQ`, `MYM`, `M2K` |
| Treasuries | `ZT`, `ZF`, `ZN`, `ZB` |
| Metals | `GC`, `MGC`, `SI`, `SIL`, `HG`, `PL`, `PA` |
| Energy | `CL`, `MCL`, `BZ`, `NG`, `HO`, `RB` |
| Grains | `ZC`, `ZW`, `KE`, `ZS`, `ZM`, `ZL` |
| Currencies | `6E`, `6B`, `6J`, `6A`, `6C` |

- **Front month:** `ES1!` follows the front month and moves to the next one a few sessions before expiry or before the delivery month, depending on the product. The price is not adjusted, so a change of month can show a gap.
- **Single months:** `ESZ2026` is the December 2026 contract (month letters F G H J K M N Q U V X Z). Expired months reach back as far as Interactive Brokers keeps them, about two years.
- **Hours:** the whole session, night included. Exchange holidays are not taken into account.
- **Prices:** grains are in US cents. Volume counts contracts; Interactive Brokers leaves some trades out of it, so it can be below the exchange's figure.
- **Real-time** needs your account's CME, CBOT, NYMEX or COMEX market data subscription. Without it prices are delayed, and Interactive Brokers may refuse the candle history, so a futures chart can stay empty.

## Candles and prices

- **Stocks and options: regular session only.** There is no pre- or post-market.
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
