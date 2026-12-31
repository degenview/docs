# Using scripts on charts

Once a script is saved, you can run it on any chart, alongside the built-in indicators. You can add the same script more than once, with different inputs.

## Add a script to a chart

Pick whichever is nearest:

1. **From the indicator picker.** Click a chart, then **Indicators** in the toolbar. Your saved indicators and strategies are under **My scripts**, or search for one by name. Click it, then **Add to chart**. Libraries are not listed, and line charts offer no scripts. A script already on the chart shows **On chart**, and its button reads **Add another copy**. See [Indicators](/charts/indicators).
2. **From chart settings.** Open **Chart settings ▸ Scripts**. Switch a script on under **Available** (**Your scripts** while none runs yet). Scripts already running are under **On this chart**.
3. **From Pine Studio.** Right-click a script in the [script picker](/pine/writing-scripts#the-script-picker) and choose **Add to Chart**. It goes to the chart you have focused.

![The Scripts page of chart settings, before any script is saved](/images/charts/settings-scripts.png)

## Change a script

Save the script and the open charts that run it switch to the new version. Each keeps the inputs and style you set on it. A save with compile errors changes nothing on your charts: they run the last version until you save one without errors.

[Script alerts](/alerts/script-alerts) keep the version they were created with. Saved layouts open with the latest saved version too.

A change made to the `.pine` file by another program does not reach open charts until you save the script in DegenView.

## The script on the chart

Each script on a chart gets a row in the [legend](/charts/indicators#the-legend). Its menu, behind **More** on the row, has:

| Item | What it does |
| --- | --- |
| **Hide** / **Show** | Hides or shows the script on this chart. |
| **Settings…** | Opens the inputs and style popover. |
| **Pine logs** | Opens the script's log messages on the chart. |
| **Strategy report** | For a strategy: opens its report in a panel under the charts. See [Strategy reports](/pine/strategy-reports#the-report-under-the-chart). |
| **Create Alert** | Opens the script alert editor with this chart's market and the script's inputs. |
| **Reset points…** | For scripts with time or price inputs: click them on the chart again. |
| **Remove** | Takes the script off this chart. |

In **Chart settings ▸ Scripts**, right-click a row for more: **Visual Order** (in front of or behind the candles), **Add Another Copy**, **Move Up** and **Move Down**.

## Inputs, properties and style

**Settings…** opens a popover with two pages. **Inputs** has the script's controls. **Style** lets you show or hide each plot, and change its colour and line width. A strategy has a third page, **Properties**, for its backtest settings: see [Strategy properties](#strategy-properties). Nothing changes until you click **Apply**; **Cancel** discards your edits, and **Reset Style** returns to the script's own look.

![The Inputs page of a script's popover](/images/pine/popover-inputs.png)

![The Style page, with one plot's width, colour and visibility](/images/pine/popover-style.png)

The popover grows with the window, so a script with many inputs needs little scrolling. Turn on **Compact** at the bottom of the **Inputs** page to fit more: inputs become slim rows, and one with a description gets an info icon. Rest the pointer on the icon or the name to read it. DegenView remembers the choice on this computer.

![The Inputs page with Compact turned on](/images/pine/popover-compact.png)

### Apply as you go, move it, or dock it

By default the script reruns only when you click **Apply**. Turn on **Auto apply** at the bottom of the popover and each edit reaches the chart as you make it; the buttons become a single **Close**. DegenView remembers the choice on this computer.

Drag the popover by its title to move it away from the chart. Once moved it points at nothing and stays open when you click elsewhere, until you press Esc or its **✕**.

The pin next to the title docks the settings as a panel beside the charts, as TradingView does. A docked panel always applies edits as you make them, and when you open another script's **Settings…** it switches to that script. Drag its left edge to resize it; click the pin again to undock.

### Strategy properties

The **Properties** page changes the backtest settings a strategy's `strategy()` call declares, without editing the script:

| Property | What it does |
| --- | --- |
| **Initial capital** | The money the strategy starts with. |
| **Order size** | How large each order is, unless the script gives an order its own size: **% of equity**, **Cash** (in the market's quote currency) or **Contracts**. |
| **Pyramiding** | The most entries the strategy may hold in one direction at once, 1 or more. |
| **Commission** | A percentage of each order's value: type `0.05` for 0.05%. When the script charges per order or per contract, the field is empty and shows that charge greyed; typing a percentage replaces it. |
| **Slippage** | Ticks each market and stop order fills against the strategy. |
| **Fill orders on bar close** | Fills orders at the close of the bar that placed them instead of at the next bar's open. |
| **Bar magnifier** | Fills orders along the shorter candles each bar is made of. See [Bar magnifier](#bar-magnifier). |

![The Properties page of a strategy, compact, with the capital and commission changed and the bar magnifier on](/images/pine/popover-properties.png)

Each field shows the script's own value until you change it. A number takes effect when you press Return or leave the field. A changed property gets an arrow that returns it to the script's value, the **Properties** tab counts the changed ones, and **Reset Properties** at the bottom returns them all. Properties apply as inputs do, on **Apply** or at once with **Auto apply**. They are saved with the chart and copied with the script, and Undo reverts a change.

The gear in the header of the [strategy report](/pine/strategy-reports#the-report-under-the-chart) opens this page.

### Bar magnifier

A candle records only its open, high, low and close, so a backtest cannot tell whether a bar reached a strategy's stop or its target first. With **Bar magnifier** on, DegenView loads candles of a shorter timeframe over the chart's bars and fills the strategy's orders along them. Once it is on, pick their timeframe beside the switch. By default it is the longest timeframe that divides the chart's bars evenly, and it follows the chart to another timeframe.

The shorter candles load in the background, a page at a time, and the strategy runs again when they arrive. A chart holds up to 375,000 of them, so on a long history only the newest bars are magnified. The line under the report's figures says what the run used, for example **5m bar magnifier on 4,320 bars**, **5m bar magnifier on the newest 4,320 bars (capped)** when the older bars were left out, or **5m bar magnifier not loaded** when the candles could not be fetched. A run started 30 seconds or more later tries a failed load again.

The switch is greyed out, and the row's description says why, when no shorter timeframe divides the chart's bars evenly, on a chart whose bars are built from price, such as Renko, or when the market has no candles at a shorter timeframe.

## Set inputs by clicking the chart

Some scripts, such as a fixed range or an anchored study, mark time or price inputs with `confirm = true`. Adding one asks you to click each point on the chart; the message at the bottom says which. If the script has other inputs marked `confirm`, a **Confirm Inputs** sheet follows, and the script starts after it. Pressing Esc while picking removes the script again; during **Reset points…** it keeps the old values.

![A script asking for its anchor time on the chart](/images/pine/pick-inputs.png)

To change them later, click the script's name in the legend and drag its markers, or choose **Reset points…** from its menu.

![A selected script with draggable markers for its level and time](/images/pine/script-points.png)

Undo also reverts changing a script's settings, hiding, reordering or removing it.

## Pine logs

If a script calls `log.info()`, `log.warning()` or `log.error()`, choose **Pine logs** from its menu to read the messages next to the chart. You can search, filter by level and jump to the bar or source line that wrote one. The same view is the **Logs** tab in [Pine Studio](/pine/writing-scripts). It keeps the last 10,000 historical messages and 50,000 live ones.

![The Logs view with search and level filters](/images/pine/logs.png)

## Strategies

A strategy places simulated trades on the chart's bars. Choose **Strategy report** from its menu to read the results in a panel under the charts, or open **Chart settings ▸ Scripts**, where **Backtest** shows figures, an equity curve and the trade list. Hover a trade in the list and click the target beside its entry or exit price to take the chart to that bar. Its capital, order size, commission and the rest come from the [Properties](#strategy-properties) page. The numbers come from candles only. Orders are [sized and margined](/pine/strategy-reports#order-sizes-and-margin) as on TradingView. The Report tab in Pine Studio goes further, with a Monte Carlo simulation of the trades. See [Strategy reports](/pine/strategy-reports) and [What Pine supports](/pine/language).

## Alerts

Choose **Create Alert** from the script's legend menu to monitor its signals. The alert keeps the script and chart settings you save in its editor. See [Script alerts](/alerts/script-alerts).
