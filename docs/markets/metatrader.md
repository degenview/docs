# MetaTrader 5 prices

Chart your MetaTrader 5 broker's markets in DegenView: the forex pairs, metals, indices and stocks it offers, including the ones no other source has. You can put them on a chart, in a [watchlist](/markets/watchlists), in a [Pine](/pine/overview) script or in an [alert](/alerts/price-alerts).

DegenView only reads: it never trades, signs in or starts the terminal.

On **Windows**, DegenView reads the terminal itself. On **macOS and Linux**, an [Expert Advisor](#macos-and-linux) in the terminal sends the prices to DegenView.

## Set it up on Windows

1. Start MetaTrader 5 and log in to your account. A demo account works.
2. In DegenView, open **Settings ▸ MetaTrader 5** and turn on **Read MetaTrader 5**. The setup assistant offers the same switch when it finds a running terminal.
3. Open the symbol search and type the name of a symbol or what it trades. Your broker's markets are listed under **MetaTrader 5**.

There is nothing to install, no token and no list of symbols to set up. If more than one MetaTrader 5 is running, choose one under **Which terminal**.

![Settings ▸ MetaTrader 5, connected to a terminal](/images/markets/mt5-page.png)

Symbols keep your broker's names, such as `MT5:EURUSD.r`. In a [formula](/markets/formulas#what-you-can-write), a name with a space or a sign such as `+` in it goes in single quotes: `'MT5:EURUSD+'*2`.

## What is loaded, and when

Nothing is downloaded in advance. A chart loads the newest 5,000 candles of the timeframe you open, and older ones as you scroll back. The first time you open a symbol, MetaTrader downloads it from your broker. A long history, such as decades of weekly candles, can take a few minutes, and other MetaTrader charts wait until it is done.

How far back you can scroll is up to your broker and to MetaTrader's **Max bars in chart** (**Tools ▸ Options ▸ Charts**, then restart MetaTrader).

MetaTrader has to be open. While it is closed, open charts keep their candles, and no new prices arrive.

Two settings under **Advanced** in **Settings ▸ MetaTrader 5** make charts open sooner:

- **Show recent candles first** (on): a chart shows its newest candles at once, then loads the rest.
- **Keep candles on this computer** (off): a chart you opened before shows at once, also while MetaTrader is busy or closed. **Settings ▸ Storage** removes them.

## When the market is closed

History loads as usual. New prices arrive once the market opens.

## Your broker's clock

MetaTrader stamps every candle with the broker's own time. DegenView works it out from the broker's history, so you normally have nothing to set. If candles show at the wrong hour, pick the clock yourself under **Broker clock** in **Settings ▸ MetaTrader 5**.

## Volume and prices

- **Volume** is the number of price changes, which is all that forex has. With **Traded volume** on, a symbol that reports traded volume shows that instead.
- **Prices are your broker's**, with its spread. They differ from other sources of the same pair.

## macOS and Linux

Here the **DegenView MT5 Bridge** Expert Advisor runs inside the terminal and sends its candles to a [push source](/markets/push-data).

1. In DegenView, open **Settings ▸ Custom Sources ▸ Add a source ▸ Add a push source…**, give it a name and press **Add**. Copy the token; it is shown once.
2. Download `DegenViewBridge.mq5` from the [MT5 Bridge repository](https://github.com/degenview/mt5-bridge/tree/main/mql5), copy it into MetaTrader's `Experts` folder and press F7 in MetaEditor to compile it.
3. In MetaTrader, open **Tools ▸ Options ▸ Expert Advisors** and allow **WebRequest** for the address the push source shows, such as `http://127.0.0.1:8766`.
4. Drag the Expert Advisor onto a chart, paste the token and set your broker's clock.

DegenView must be open for prices to arrive.

## If it does not work

On Windows, the settings page says what is wrong.

- **Open MetaTrader 5 and sign in.** Start the terminal, log in and give it a moment.
- **A symbol is not in the search.** Check that MetaTrader is connected to your broker. The list is read when DegenView connects, so restart DegenView after your broker adds symbols.
- **Candles are hours off.** Change **Broker clock**.
- **It stopped working after a MetaTrader update.** DegenView reads the terminal in a way MetaQuotes does not document, so an update can break it.
