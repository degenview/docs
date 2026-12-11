# What Pine supports

DegenView runs Pine Script **version 6** and **version 5** with its own engine. Most everyday indicators and strategies work. This page says what does, what does not, and what to do when a script from elsewhere misbehaves.

## Versions

The `//@version` line decides how a script runs. New scripts are version 6. A version 5 script runs as written, with version 5's rules, next to your version 6 scripts: there is nothing to convert first. Each library keeps its own version too.

Version 5 differs from version 6 in ways that change results:

| | Version 5 | Version 6 |
| --- | --- | --- |
| A true/false value with nothing to give | `na` | `false` |
| `and` and `or` | Both sides always run | The second side runs only when needed |
| Two whole numbers written in the script, divided | A whole number: `5 / 2` is 2 | 2.5 |
| Strategy margin when `strategy()` names none | 0: no limit | 100: you cannot buy more than you can pay for |
| `strategy.exit()` given both a price and a distance in ticks | The price | Whichever is reached first |
| `color.red`, `color.teal`, `color.yellow` | Older shades | Newer shades |

`when` and `transp`, which version 6 removed, work in version 5. Features TradingView added for version 6 only are errors in a version 5 script, as on TradingView. Versions 4 and older do not run.

To move a script to version 6, see [Convert to v6](/pine/writing-scripts#convert-a-version-5-script-to-version-6).

## What works

- Indicators, strategies and libraries. A script can import your own libraries from Pine Studio. See [Libraries](/pine/libraries).
- Plots, fills, shapes, arrows, background and candle colours, labels, lines, boxes, tables, polylines and line fills.
- Inputs of every common type: numbers, true/false, colours, text, time, price, source, symbol, session, timeframe and drop-down lists.
- The `ta`, `math`, `str` and `color` libraries, plus arrays, maps and matrices.
- Your own functions, types and methods, and `varip` variables.
- Other timeframes and symbols through `request.security`, and finer-grained candles through `request.security_lower_tf`.
- `request.footprint()`, which builds volume rows from finer candles. This is an approximation, not true tick data.
- Strategies with entries, orders, exits, order groups, risk rules, margin and margin calls, backtest figures and a trade list.
- `alert()` and `alertcondition()`. See [Script alerts](/alerts/script-alerts).
- `log.info()`, `log.warning()` and `log.error()`.

## US indices

A script can read a US index from Yahoo Finance as `YAHOO:` and Yahoo's symbol, for example the VIX:

```pine
//@version=6
indicator("VIX")
plot(request.security("YAHOO:^VIX", "D", close))
```

These are the [same eleven indices you can chart](/markets/symbol-search#indices): `^GSPC`, `^NDX`, `^IXIC`, `^DJI`, `^RUT`, `^NYA`, `^SOX`, `^OEX`, `^MID`, `^SP600` and `^VIX`. Other indices, Treasury yields such as `^TNX` and indices outside the US do not work.

- The VIX is published until 16:15 New York (13:15 on a half day), so on a chart shorter than a day its daily value arrives then, not at 16:00.
- Below daily, 09:30 to 16:00 New York is read, except for the VIX: it is read over [its whole day](/markets/symbol-search#vix-hours). On a VIX chart, `syminfo.timezone` is `America/Chicago` and `session.ismarket` covers those hours.
- `volume` is zero where an index has none. The [table of indices](/markets/symbol-search#indices) says which have it, and whether only below daily.

## Crypto market caps and exchange prefixes

A script reads the [crypto market caps](/markets/symbol-search#crypto-market-caps) with the exchange `CRYPTOCAP`, or by their bare ticker:

```pine
//@version=6
indicator("BTC dominance vs the market")
plot(request.security("CRYPTOCAP:BTC.D", "D", close))
plot(request.security("TOTAL3", "D", close) / request.security("TOTAL", "D", close) * 100)
```

Caps are in US dollars and dominances in percent. A bare `TOTAL`, `TOTAL2`, `TOTAL3`, `BTC.D`, `ETH.D` or `USDT.D` means the index, and a well-known US stock or fund such as `AAPL` or `SPY` means the share, as on TradingView. Any other bare symbol is a Binance market. Name other stocks with their exchange, such as `NYSE:KO`.

Any exchange the symbol search lists can be written as a prefix, in any case, and so can the US stock exchanges: `NASDAQ:AAPL`, `NYSE:IBM` and `ARCA:SPY` come from Alpaca once your API keys are saved, and from Yahoo Finance without them. An exchange DegenView has no data for (`POLONIEX:BTCUSDT`) is an error that names it.

Inside `request.security`, `syminfo.*` still describes the chart's own symbol, not the one you asked for.

## Limits

| Limit | Value |
| --- | --- |
| Script size | Up to 500,000 characters and 50,000 words and symbols |
| Run time | 40 seconds per run |
| Work per bar | 20 million operations |
| Function call depth | 64 |

Scripts run on the [timeframe](/markets/adding-charts#timeframe) of the chart. Not every data source offers every length.

## What returns na or is approximate

When a script uses a data feed DegenView does not have, it gets `na` and a warning in **Problems**. Most other unsupported settings warn too.

- No data feed for `request.seed`, `request.dividends`, `request.earnings`, `request.economic`, `request.financial`, `request.quandl` or `request.splits`. `request.currency_rate` gives 1 for the same currency and `na` for any other. Many symbol-info values for dividends and earnings are also `na`.
- Order sizes are not rounded to the smallest amount a market trades, and fill prices are not rounded to its tick, so margin results can differ a little from TradingView's. Trailing stops do not work. The bar magnifier and `calc_on_order_fills` are ignored, with a warning. `strategy.convert_to_account` and `strategy.convert_to_symbol` return the amount unchanged.
- On stocks, calendar values such as the hour or day of week use UTC, not the exchange's time zone.
- Font family, bold and italic on labels, boxes and table cells are accepted but ignored.

If a script fails while running, it stops and keeps the bars it already drew. Warnings also appear for strategy settings that are ignored.

## Behaviour worth knowing

- Dividing by zero gives an infinity, and `math.sqrt(-1)` and similar give `na`. Dividing by a constant zero is a compile error.
- Decimal numbers that differ only by rounding noise compare as equal.
- A decimal history offset such as `close[1.5]` reads `close[1]`.
- A collection inside another collection, or a reserved word used as a name, is a compile error.
- With lookahead on, `request.security` shows the finished higher-timeframe bar from its first chart bar.
- `request.security` reads candles for the whole chart where the exchange can serve a time range, and honours `calc_bars_count`.
- An input declared inside an `if` or `switch` block now has its value instead of `na`.
- Warnings now flag calls such as `ta.sma` placed where a bar can skip them.
- An overlay declared with `scale = scale.none` gets a hidden scale of its own, so it no longer flattens the candles.

## If a script from TradingView does not work

1. **Check the version line.** It must be `//@version=6` or `//@version=5`. A script without one, or written for version 4 or older, is rejected. TradingView's editor can bring such a script up to version 5.
2. **Read Problems.** Open the **Problems** tab in [Pine Studio](/pine/writing-scripts). Click an item to jump to its line.
3. **Look for warnings about `na`.** They name the feature that is missing.
4. **Do not name a variable like a built-in.** Writing `open = 1` gives a warning, or an error if the script already used the built-in.
5. **Try a smaller version.** Remove parts until it runs, or use the [debugger](/pine/debugger-profiler) to see where values go wrong.
6. **Ask the assistant.** The [AI assistant](/pine/ai-assistant) can explain an error.

Community scripts are the work of their authors. Check a script's licence before you reuse it. Results can differ from TradingView's because the data sources differ.
