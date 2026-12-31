# Linked charts

When a tab has several charts, linking keeps them looking at the same stretch of time. Pan or zoom one, and the others follow. You can also keep them on one market, or give each chart its own timeframe.

## How to use it

1. Put two or more market charts in one tab.
2. Click **Chart grid** in the toolbar, right of the layout name. **Link charts** is the second column of the menu. With fewer than two market charts it is not shown.
3. Switch on what you want to share (the **?** beside each switch says what it does):
   - **Sync symbol**: all charts show the same market. See [The same market](#the-same-market).
   - **Sync timeframe**: all charts show the same timeframe. See [Different timeframes](#different-timeframes).
   - **Sync horizontal position**: panning one chart moves the others to the same point in time.
   - **Sync zoom level**: zooming one chart adjusts the others.

**Sync symbol** starts off; the other switches start on. **Vertical scales remain independent**, so each chart keeps its own price range.

![The Chart grid menu: chart counts on the left, the Link charts switches on the right](/images/charts/linked-charts.png)

## The same market

Switch **Sync symbol** on to look at one market in several ways, for example with different chart types, indicators or timeframes.

- Turning it on puts every chart on the selected chart's market at once.
- After that, a market you pick in the [symbol search](/markets/symbol-search), click in a [watchlist](/markets/watchlists) or receive from a linked tab goes to all of them.
- Each chart keeps its own chart type, indicators and scripts. A [prediction market](/charts/indicators#prediction-markets) shows only its EMA and Bollinger Bands; the others come back on the next market they work on. Drawings belong to their market.
- One **Undo** takes all charts back.
- A chart you add keeps the market you added it with, until the next change.
- Portfolio cards and CoinMarketCap gauges never change.

## Different timeframes

Turn **Sync timeframe** off to watch one tab at several timeframes, for example the daily, hourly and 15-minute candles of the same market.

1. Open **Link charts** and switch **Sync timeframe** off. Nothing changes yet.
2. Click a chart to select it.
3. Pick a timeframe on the toolbar. Only the selected chart changes. Its header names the timeframe.

![Three charts of one tab on different timeframes](/images/charts/unlinked-timeframes.png)

- The toolbar shows the timeframe of the selected chart. A new chart starts on it too.
- With a portfolio card selected no chart would change, so the timeframe buttons are greyed.
- Each chart's timeframe is saved with the layout.
- Switching **Sync timeframe** back on puts every chart on the selected chart's timeframe.
- In [replay](/trading/replay), the chart you started on is stepped bar by bar. The others show only the bars that are over by that point. A short-timeframe chart fetches older candles if the replay starts before the ones it has, and says so when its market has none that far back.

Position and zoom linking work across timeframes, because charts are matched by time. With **Sync zoom level** on, zooming a long-timeframe chart asks a short one to show the same long stretch; switch zoom off if you want each chart to keep its own.

## What to expect

- Charts are matched by time, not by bar count, so each one shows the same dates even when their history differs in length.
- Switching position or zoom linking on moves nothing straight away. The charts line up at your next pan or zoom.
- The settings are saved with the layout, and changing them marks the layout as changed. See [Layouts](/workspace/layouts).
- Portfolio cards are ignored.

## Charts that are not linked

Renko, Kagi, Line Break, Point & Figure and Range charts have no evenly spaced time axis. The menu lists them under **Time not linked**, and panning or zooming leaves them alone. They still share the crosshair. See [Chart types](/charts/chart-types).

## The shared crosshair

The crosshair is shared whether or not you link. Hover over one chart and a vertical line shows at the same point in time on every other chart in the tab, whatever its zoom or timeframe. A chart that does not have that time on screen shows no vertical line.

Renko, Kagi, Line Break, Point & Figure and Range charts take part too. Such a chart marks its first bar dated at or after the time you are hovering, and hovering one of its bars shows that bar's date on the other charts.

The horizontal line is shared too, by price: every other chart draws it at the same price on its own scale, with its price tag, whenever that price is on its plot. A different market often has no room for that price, so no line shows there. A value read in an indicator pane stays on the chart you are hovering.

Zooming with the **Zoom in** tool moves linked charts in time only. See [Charts & navigation](/charts/charts).
