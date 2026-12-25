# MQL5 scripts

Pine Studio can open, check and chart MQL5 indicator scripts alongside your Pine scripts. DegenView runs them with its own clean-room engine; it does not use MetaTrader or MetaQuotes code, and is not affiliated with MetaQuotes.

![Pine Studio editing an MQL5 indicator, with its Inputs tab and preview chart](/images/pine/mql5-studio.png)

## Create or open one

- Click **New Script…**, type a name and choose **MQL5** under **Language**. DegenView saves an `.mq5` file in the **Scripts** folder inside its data folder and opens it in the editor.
- Or put an `.mq5` file in the **Scripts** folder yourself. It appears in the script picker and in **Chart settings ▸ Scripts**, with an **MQL5** badge.
- In **New Script**, choose **MQL5** and then **Library** to create an `.mqh` include file (the default kind is **Indicator**). Shared `#include` files are `.mqh` library scripts in the **Scripts** folder. Includes resolve them by file name, and `.mqh` libraries sync with iCloud alongside `.mq5` indicators.

MQL5 scripts are indicators only. Expert Advisors, trading calls and MQL4 scripts are refused by the engine with a named error.

## Edit and check

The editor highlights MQL5 keywords, built-in functions and constants, numbers, strings, comments and names. Suggestions come from the MQL5 symbol tables and names declared in the file.

Open **Problems** to see compiler and runtime diagnostics with their line and column. Click an item to jump to the line in the editor. An MQL5 script that uses an unsupported feature stops with a named `MQL7…` error instead of failing silently.

The **Inputs** tab shows the script's declared `input` and `sinput` values, grouped by `input group`. **Settings…** on a chart script opens the same inputs and its plot styles. **Logs** shows `Print`, `Comment` and `Alert` messages.

The [debugger and profiler](/pine/debugger-profiler) work for MQL5 indicator scripts too. Set a breakpoint in the gutter, run the preview debugger to inspect variables, watches and the call stack, or turn on the profiler to see which lines take the time. MQL5 runs the whole series in one `OnCalculate` pass, so there is no **Stop at bar** or **Step bar** control and no bar context strip; use statement breakpoints and conditions on your loop index instead. Profile progress is shown while that single pass runs.

## Put it on a chart

Save the script, then add it from the [indicator picker](/charts/indicators) or **Chart settings ▸ Scripts**, just like a Pine script. It can be added more than once with different inputs, shown or hidden, moved between panes and reordered.

Plots, colour plots, histograms, sections, arrows, bars, candles, fills and mapped chart objects (`ObjectCreate` lines, rectangles, text, labels, arrows and shapes) draw with the chart's normal panes, legend, styles and snapshots. A script that stops while running leaves its last complete drawing on the chart.

## What MQL5 supports

| Area | Support |
| --- | --- |
| MQL5 indicators and libraries | **Supported:** `.mq5` indicators and `.mqh` include libraries, `OnInit`/`OnCalculate`/`OnDeinit`, timers and chart events. `.mq5` files saved as UTF-8 or UTF-16 with a byte-order mark are read. |
| Inputs, buffers and plots | **Supported:** declared inputs and groups, buffers, plots and levels, colors, arrows, fills, candles, separate panes, styles and snapshots. |
| Built-in indicator handles | **Supported:** MA, RSI, ATR, MACD, Bollinger Bands, Stochastic, ADX, WPR, DeMarker, CCI, Standard Deviation, Momentum, OBV, Volumes and SAR handles, plus `iCustom` from saved indicators. |
| Chart objects | **Supported subset:** lines, rectangles, text, corner-anchored pixel labels (`OBJ_LABEL`, including corner, anchor, distance, font size and font family), arrows and polyline shapes with their common properties. Unmapped objects and properties draw a fallback and report a named warning. |
| Alerts, logs and MCP | **Supported:** `Print`, `Comment`, `Alert`, saved script alerts, `.mqh` libraries frozen with alerts, and MCP script tools for MQL5. |
| Debugger and profiler | **Supported:** breakpoints, conditions, logpoints, hit counts, stepping, call stack, variables, expansion, watches, console evaluation, runtime-error stops and statement-level profiles using the preview chart's bars, declared inputs and `.mqh` includes. |
| Expressions, arrays, dates and math | **Supported:** the documented indicator subset with C-style and `int(x)`/`string(x)` casts, multidimensional arrays (`a[i, j]`), `D'…'` date literals in both date orders, `TimeCurrent` with an optional `MqlDateTime`, C math aliases (`pow`, `log`, …), `MathArctan2` and common string, array and math functions. |
| Multi-timeframe indicators | **Supported on charts and saved alerts:** standard `PERIOD_*` timeframes referenced by a script are fetched for the chart's or saved alert's own market. Other symbols' series are not fetched. |
| Files, network, DLL/EX5 imports, resources, blocking UI, sound and mail | **Refused:** scripts cannot read files, open network connections, import DLLs/EX5, embed resources or block the interface. Sound and mail calls are recognized but fail with a named error if a script calls them. |
| Expert Advisors, strategies, trading and MQL4 | **Not supported:** MQL5 support is for indicators and libraries only. |
| Rare built-ins, constants and language corners | **Limited or untested:** unsupported names fail with a named `MQL3…` or `MQL7…` error; if a script relies on one, the message in **Problems** names it. |

## Compared with MetaTrader 5

![Paired comparison: PairedEmas on EURUSD H1 in MetaTrader 5 on the left and in DegenView on the right](/images/pine/mql5-compare.png)

The same original MQL5 indicator — `PairedEmas`, three exponential moving averages (12, 26 and 50) — on the same EURUSD H1 candles from MetaTrader 5 build 6416 (left) and DegenView reading that terminal's live MetaTrader 5 feed (right). DegenView draws the same Aqua, Orange and Yellow lines over the same bars in its own default dark chart theme.

Coloured plots, histograms, arrows, fills, separate panes, levels and chart objects draw in the same colours on the same bars as MetaTrader 5. The pairs below compare an indicator with a coloured trend line, buy and sell arrows and chart objects (rectangle, trend line, horizontal line and text), and a separate-window oscillator with a coloured histogram, signal line and levels.

![MetaTrader 5 and DegenView showing a coloured trend line, arrows and chart objects on EURUSD H1](/images/pine/mql5-visual-suite.png)

![MetaTrader 5 and DegenView showing a separate-window oscillator with a coloured histogram, signal line and levels](/images/pine/mql5-visual-oscillator.png)

![MetaTrader 5 and DegenView showing the Bollinger Squeeze Advanced oscillator in a separate pane with a coloured histogram and lines](/images/pine/mql5-visual-bollinger-squeeze.png)

![MetaTrader 5 and DegenView showing a red spread label over the chart window](/images/pine/mql5-visual-spread.png)

The public Bollinger Squeeze Advanced indicator draws the same coloured histogram and lines in a separate pane as MetaTrader 5. The public Spread indicator writes a corner-anchored label using its corner, anchor and pixel distances; DegenView draws it in the same chart corner and font colour, while the value follows the host feed's spread, so the number can differ from MetaTrader 5.

## Alerts, MCP and iCloud

Saved script alerts work for MQL5 indicators that call `Alert()`. Create one with **Create Alert** in Pine Studio or from the indicator on a chart, choose the market, timeframe and frequency (**Only once**, **Once per bar**, **Once per bar close** or **Every update**), and optionally webhooks and desktop notifications. `Alert()` messages become the alert text; `.mqh` includes are saved with the alert. Saved MQL5 alerts appear in the Alerts window and history like Pine alerts, and `Alert()` messages also appear in **Logs** while the indicator runs on a chart.

The [MCP server](/mcp/setup) uses the same script tools for both languages. List, read, compile, create, update and save tools return `language` (`pine` or `mql5`); **Create Script** and inline compile accept `language: "mql5"`.

[iCloud Sync](/settings/icloud-sync) syncs `.mq5` indicators and `.mqh` libraries with their language and type, including conflict copies, without changing existing Pine scripts.

## Limits

MQL5 support covers custom indicators and a bounded subset of the language. Files, network access, DLL/EX5 imports, resources and blocking system calls are refused. An indicator runs over the newest 1,000 bars of the chart; values that depend on bars before that window (such as `iSAR`, EMA and RSI) can differ near its start. Multi-timeframe handles on a chart or saved alert can read standard `PERIOD_*` timeframes of that chart or alert's own market; other symbols have only their own series. The engine's known differences are documented with the engine repository.
