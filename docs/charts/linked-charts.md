# Linked charts

When a tab has several charts, linking keeps them looking at the same stretch of time. Pan or zoom one, and the others follow. You can also give each chart its own timeframe.

## How to use it

1. Put two or more market charts in one tab. The link button appears on the left tool strip, below the drawing tools and behind its own divider. With fewer than two market charts it is not shown.
2. Click the link button. The **Link charts** popover opens.
3. Switch on what you want to share:
   - **Sync timeframe** (newer builds): all charts show the same timeframe. See [Different timeframes](#different-timeframes).
   - **Sync horizontal position**: panning one chart moves the others to the same point in time.
   - **Sync zoom level**: zooming one chart adjusts the others.

All switches start on. **Vertical scales remain independent**, so each chart keeps its own price range.

![Link charts popover on the tool strip, with Sync timeframe as its first switch](/images/charts/linked-charts.png)

## Different timeframes

::: info Newer builds
The **Sync timeframe** switch is not in the last release.
:::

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
- Versions of the app without this switch put every chart back on one timeframe when they save. The newer version on the same computer restores them.

Position and zoom linking work across timeframes, because charts are matched by time. With **Sync zoom level** on, zooming a long-timeframe chart asks a short one to show the same long stretch; switch zoom off if you want each chart to keep its own.

## What to expect

- Charts are matched by time, not by bar count, so each one shows the same dates even when their history differs in length.
- Switching an option on moves nothing straight away. The charts line up at your next pan or zoom.
- The settings are saved with the layout, and changing them marks the layout as changed. See [Layouts](/workspace/layouts).
- Portfolio cards are ignored.

## Charts that are not linked

Renko, Kagi, Line Break, Point & Figure and Range charts have no shared time axis. The popover lists them as **Not linked** and leaves them alone. See [Chart types](/charts/chart-types).

## The shared crosshair

The crosshair is shared whether or not you link. Hover over one chart and a vertical line shows at the same point in time on every other chart in the tab, whatever its zoom or timeframe. A chart that does not have that time on screen shows no line.

::: info Newer builds
Zooming with the **Zoom in** tool moves linked charts in time only. See [Charts & navigation](/charts/charts).
:::
