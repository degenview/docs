# MetaTrader 5 prices

Chart the prices of your MetaTrader 5 terminal in DegenView: the forex pairs, metals, indices and stocks your broker offers, including the ones no other source has. Each one becomes a symbol such as `CUSTOM:MT5_EURUSD` that you can put on a chart, in a [watchlist](/markets/watchlists), in a [Pine](/pine/overview) script, in an [alert](/alerts/price-alerts) or in [replay](/trading/replay).

DegenView only reads: it never trades, signs in or starts the terminal.

On **Windows**, DegenView reads the terminal itself. On **macOS and Linux**, an [Expert Advisor](#macos-and-linux) in the terminal sends the prices to DegenView.

## Set it up on Windows

1. Start MetaTrader 5 and log in to your account. A demo account works.
2. In DegenView, open **Settings ▸ MetaTrader 5** and press **Add MetaTrader 5…**.
3. Pick your symbols. Your **Market Watch** is selected already; **Search symbols** finds any other one your broker offers, by name or description.
4. Check **Broker's server clock** and **History bars** (both below), then press **Add**.

There is nothing to install, and no token. If more than one MetaTrader 5 is running, the sheet asks which one to read.

![The sheet that adds MetaTrader 5: symbols with their Market Watch selected, the broker's clock and History bars](/images/markets/mt5-add.png)

The source appears on the same page. **Details** shows what has arrived, and **More** holds **Edit…** (to change the symbols or settings), **Clear data…** and **Remove…**.

![Settings ▸ MetaTrader 5 with a connected source](/images/markets/mt5-page.png)

MetaTrader and DegenView both have to be open for prices to move. When DegenView opens again, it reads what it missed. If a [push source](/markets/push-data) already holds some of the symbols you pick, DegenView asks before replacing it.

## Your broker's clock

MetaTrader stamps every candle with the **broker's clock**, not UTC, and the terminal does not say which clock that is. A wrong answer moves every candle by hours.

| Choice | Meaning |
| --- | --- |
| **Detect automatically** | Reads the clock from a live price. The market must be open. |
| **New York close (GMT+2, +3)** | GMT+2 in winter, GMT+3 in summer, switching on the US dates. Most forex brokers. |
| **European (GMT+2, +3)** | GMT+2 in winter, GMT+3 in summer, switching on the European dates. |
| **UTC** | The broker uses UTC. |
| **Another clock** | The hours ahead of UTC: `+5.5` all year, or `us:+3` and `eu:+1` with one hour more in summer. |

If you chose the wrong one, change it with **More ▸ Edit…**. DegenView reads everything again.

## How much history

DegenView reads one-minute candles and builds every longer timeframe from them. Leave **History bars** empty to read all the terminal has, or type a number to read at most that many for each symbol. The newest arrive first, so charts work while older ones are still coming.

MetaTrader itself keeps only 100,000 candles of a chart to begin with, which is about three months of one-minute forex candles. The source says so when that holds back what you asked for. For more, in MetaTrader open **Tools ▸ Options ▸ Charts**, raise **Max bars in chart** and restart it. DegenView then adds the older candles.

A million candles take about 110 MB of disk space, so with many symbols a long history adds up. One chart holds up to 100,000 candles; use a longer timeframe to see further back.

## What you get

- **Names.** A broker name becomes `MT5_` and the name's letters and digits: `EURUSD.r` is `CUSTOM:MT5_EURUSD_R`, `#AAPL` is `CUSTOM:MT5_AAPL`.
- **Volume.** The number of price changes (tick volume), which is all that forex has. With **Use traded volume where there is any** on, a symbol that reports traded volume shows that instead.
- **Prices are your broker's.** They are CFD prices with your broker's spread, not an exchange's, and they differ from other sources of the same pair.

## macOS and Linux

Here the **DegenView MT5 Bridge** Expert Advisor runs inside the terminal and sends its candles to a [push source](/markets/push-data).

1. In DegenView, open **Settings ▸ Data Sources ▸ Add a source ▸ Add a push source…**, give it a name and press **Add**. Copy the token; it is shown once.
2. Download `DegenViewBridge.mq5` from the [MT5 Bridge repository](https://github.com/degenview/mt5-bridge/tree/main/mql5), copy it into MetaTrader's `Experts` folder and press F7 in MetaEditor to compile it.
3. In MetaTrader, open **Tools ▸ Options ▸ Expert Advisors** and allow **WebRequest** for the address the push source shows, such as `http://127.0.0.1:8766`.
4. Drag the Expert Advisor onto a chart, paste the token and set your broker's clock.

DegenView must be open for prices to arrive.

## If it does not work

On Windows, the source and the sheet say what is wrong.

- **MetaTrader 5 is not running** or **not answering yet.** Start the terminal and give it a moment.
- **MetaTrader 5 is not connected to your broker.** Log in to your account in the terminal.
- **Candles are hours off.** The broker's clock is wrong: change it with **More ▸ Edit…**.
- **A new symbol is missing.** Add it with **More ▸ Edit…**; symbols added to Market Watch later are not picked up by themselves.
- **It stopped working after a MetaTrader update.** DegenView reads the terminal in a way MetaQuotes does not document, so an update can break it. Until DegenView is updated, use the Expert Advisor [as on macOS and Linux](#macos-and-linux).
