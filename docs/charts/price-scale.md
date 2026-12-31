# Price scale

The price scale is the axis on the right of a chart. It has four modes, set per chart and saved with your layout. Chart templates do not carry the mode.

## The four modes

| Mode | The axis reads |
| --- | --- |
| **Regular** | Prices. Equal price differences are equally tall. |
| **Percent** | The signed percent change from the close of the first bar you can see. |
| **Indexed to 100** | 100 at that same bar, and 100 plus the change after it. |
| **Logarithmic** | Prices, but equal ratios are equally tall. Useful for long moves or fast growth. |

## How to change the mode

- Click the small button where the price and time axes meet, and pick a mode from the menu.
- Right-click the price axis and pick a mode.
- Open **Chart settings ▸ Appearance**, then **Price axis ▸ Scale**.
- Press ⌥P for Percent or ⌥L for Logarithmic (Alt+P and Alt+L on Windows and Linux). Pressing the active mode's key returns to Regular. They act on the focused chart and are ignored while you are typing in a text field. Indexed to 100 has no shortcut.

![Corner menu with the four price scale modes](/images/charts/price-scale-menu.png)

## Invert the scale

::: info Newer builds
Inverting the scale is not in the latest release yet.
:::

**Invert scale** turns the price axis over so prices grow downward: the highest price is at the bottom of the chart. It works with every mode above and is saved per chart with your layout.

- Pick **Invert scale** from the corner button's menu or from the price axis's right-click menu.
- Open **Chart settings ▸ Appearance** and turn on **Invert scale**.
- Press ⌥I (Alt+I on Windows and Linux) on the focused chart. Press it again to turn the scale back.

Drawings, alerts and orders keep their prices, so they move with the candles. Dragging the chart up or down still follows your pointer. Column charts hang from the top, while Area and Baseline charts still fill to the bottom. A Pine script's `location.abovebar` and `location.belowbar` markers stay on the same side of the price, so they swap sides on the screen.

## What the range fits

By default the price axis fits everything the chart draws on it: the candles, compared markets and every indicator or script plotted on the price scale. Right-click the price axis for the two checks that change that, the same as TradingView's:

- **Auto (fits data to screen)** is checked while the axis follows the bars you can see. Uncheck it to pin the range as it is now, so scrolling no longer rescales the chart. Check it again to fit the data once more. Dragging the chart up or down, or stretching the axis, also unchecks it, and double-clicking the axis checks it again.
- **Scale price chart only** makes the range fit the candles and compared markets alone. An indicator far from the price, such as a distant band or a script line at three times the close, is then drawn off the scale instead of squeezing the candles into a thin strip. Indicators in their own pane are not affected.

**Scale price chart only** is set per chart, saved with your layout and carried by chart templates. **Chart settings ▸ Canvas ▸ Scales** has the same switch.

## Last price label and line

The last price has a label on the price axis and a dotted line across the chart. To hide either one, right-click the price axis and uncheck **Labels ▸ Last price label** or **Lines ▸ Last price line**. **Chart settings ▸ Canvas ▸ Scales** has the same switches.

![Price axis menu with the Labels entries open](/images/charts/price-axis-menu.png)

- Both are on by default, set per chart, saved with your layout and carried by chart templates.
- The countdown to bar close has its own check. With the label hidden, it stays on the axis by itself, as on TradingView.
- On Renko, Kagi and the other price-based charts, the switches also cover the dashed line and outlined label of the chart's own last close.
- A pre market or after hours price keeps its own label and line.
- The line and label take the color of the price change. Under **Chart settings ▸ Canvas ▸ Scales ▸ Last price** you can pick a color of your own for both, and set the line's thickness.

## High and low

A chart can also mark the highest and lowest prices of the bars you can see: a label on the price axis for each, with **High** or **Low** beside it, and a dotted line across the chart. They follow the chart as you scroll and zoom.

![Daily candles with High and Low price labels and dotted lines](/images/charts/price-high-low.png)

Right-click the price axis and check **Labels ▸ High and low price labels** or **Lines ▸ High and low price lines**, or use **Chart settings ▸ Canvas ▸ Scales ▸ High and low**, which also sets their color and the line's thickness. Both are off by default, set per chart, saved with your layout and carried by chart templates.

## Indicator values

Each line a Pine script or bundled indicator draws is tagged on the price scale with its last value on screen, in the line's colour. Lines drawn on the price are tagged on the chart's axis, and lines in a pane of their own on that pane's axis. Tags move apart so they do not cover each other or the last price.

A script keeps a line off the scale by leaving `display.price_scale` out of its `display`, for example `plot(x, display = display.all - display.price_scale)`. A hidden line has no tag, and neither does a script on a scale of its own that no axis shows (`scale = scale.none`).

![Indicator values tagged on the price axis and on the RSI and MACD panes](/images/charts/indicator-values-axis.png)

## Countdown to bar close

Right-click the price axis and turn on **Labels ▸ Countdown to bar close** to see how long the forming bar has left. It sits under the last price on the axis, or in its place when the label is hidden, and reads `MM:SS` under an hour, `HH:MM:SS` under a day and `2d 14h` from a day on.

It counts on crypto, currency pairs, futures, US and Toronto shares, ETFs and indices, and Indian shares, ETFs and the Nifty indices. A share's bars follow its session, so:

- A bar of an hour or less closes where the session cuts it. An hour bar opens at 09:30, 10:30 and so on, and the last one of a session ends at the close, or at 1 pm on a half day.
- A day closes at the close, and a week or month at the close of its last trading day: Thursday's, when Good Friday falls in the week.
- With the extended, 24 hour or 23 hour [session](/charts/charts#extended-and-overnight-hours) chosen, the countdown follows those hours: it runs in the pre market and after hours, and the night where the provider has one.
- It is hidden while the market is shut: outside the session, at weekends and on holidays.
- An Indian share or index counts within 09:15 to 15:30 Mumbai time. On a bar of a day or shorter the countdown starts with the day's first candle.

It is also hidden on Renko, Kagi, Line Break, Point & Figure and Range charts, whose bars close on price moves, in replay, and on markets whose hours the app does not keep (European, Saudi, Colombian, Vietnamese and Russian shares), options and formulas of shares.

## Good to know

- Percent and Indexed change only the axis labels and the crosshair tag. Drawings, alerts, orders and the open-high-low-close box still use real prices.
- The reference bar moves as you pan, so percent values change as the left edge moves.
- Percent and Indexed are the axes to read [compared markets](/charts/compare) on. Adding the first compared market to a chart on **Regular** switches it to **Percent**.
- If any visible price is zero or below, Logarithmic is drawn as Regular until the data allows it. The button's tooltip says so.

![Axis in Percent mode on example candles](/images/charts/price-scale-percent.png)

![Axis in Logarithmic mode on example candles](/images/charts/price-scale-log.png)

Both pictures use made-up example candles.

## Price formatting

**Chart settings ▸ Appearance ▸ Price axis** also sets how prices are written:

- **Decimal places**: **Auto** or a fixed number from 0 to 12. Auto picks a precision from the price: none from 1,000 up, two from 1, and two significant digits below 1. Forex markets are the exception: **Auto** writes them with the places they are quoted in, such as `1.08372` (see [Forex](/markets/forex#prices)).
- **Small prices**: for prices below 0.001, either **Count the zeros** (0.0₅278, where the small number counts the zeros after the point) or **Write out the zeros** (0.00000278).

The change applies to the axis, the crosshair and the readouts, and a preview shows sample prices as you edit. Dragging and double-clicking the axis are covered in [Charts & navigation](/charts/charts).
