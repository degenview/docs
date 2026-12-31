# Strategy reports

A strategy places simulated trades on the candles of the chart it runs on. Its results are shown in three places: the **Strategy report** panel under the chart, the **Report** tab of [Pine Studio](/pine/writing-scripts), and **Chart settings ▸ Scripts** under **Backtest**, for a strategy that is on a chart. The panel and the Report tab show everything below; the chart settings keep to a compact summary.

In Pine Studio the strategy runs over the preview's [history range](/pine/writing-scripts#the-preview-chart): 500 bars unless you pick more. Under the figures the report says which dates and how many bars they are of.

On a chart, the strategy trades with the capital, order size, commission, slippage and pyramiding set on its [Properties](/pine/using-scripts#strategy-properties) page, which start as the script's own. The line under the figures also says whether the [bar magnifier](/pine/using-scripts#bar-magnifier) was used.

On a future or an option a point of the price counts at the contract's size, which a script reads as `syminfo.pointvalue`: one `ES=F` contract that gains 10 points makes 500 dollars. A market priced in US cents, such as corn, reports in cents; declare `currency=currency.USD` in `strategy()` to count dollars.

## The report under the chart

Choose **Strategy report** from a strategy's menu in the [legend](/charts/indicators#the-legend), or from its pane's menu, to open the full report in a panel under the charts, as TradingView's Strategy Tester sits under its chart. The chart stays in view, so you can draw on it, change inputs and read the result together. The figures follow each run as it finishes: change an input or a [property](/pine/using-scripts#strategy-properties) and the panel shows the new result.

![The Strategy report panel under a chart](/images/pine/strategy-report-panel.png)

The panel's header shows the chart's market and timeframe, a menu of the chart's strategies when it has more than one, a gear that opens the strategy's [Properties](/pine/using-scripts#strategy-properties), and a close button. Drag its top edge to change its height. Instead of a report, the panel says when the strategy is still running, has failed (with the error), is hidden, or has been taken off the chart. Closing the chart closes the panel.

## Fill prices and fees

Orders fill on the market's price steps (`syminfo.mintick`):

- A candle's prices count at the nearest step, a half going up.
- A buy limit and a sell stop move down to the next step, a sell limit and a buy stop up.
- Slippage is added after, to market and stop fills.

An entry that reverses a position fixes its size when it is placed: its own quantity plus the opposite position, counting the market orders already waiting. It trades that much even if the position has changed by the time it fills.

`pyramiding` in `strategy()` limits how many entries can be open on one side, and `strategy.risk.max_position_size` how large an entry can make the position. Both are applied when an entry is placed, counting the market orders already waiting, and not again when it fills:

- An entry placed with no room is never placed, even if a later order closes the position first. It still cancels the waiting order with the same ID.
- Two limit or stop entries placed while there is room for one can both fill.

`strategy.order` is not limited by either.

Orders that fill at the same price fill in this order:

1. Market orders: every buy before any sell, each in the order the script called them. A close of a short is a buy.
2. Stop orders, buys before sells.
3. Limit orders, buys before sells.

At a bar's open there is one exception: a buy stop the open has already passed fills before the market sells.

`strategy.close` and `strategy.close_all` with `immediately=true` fill at the close of the bar that calls them, not the next open. They take only what the market orders already waiting will leave open, and do nothing if that is nothing. `strategy.position_size` shows the result from the next bar.

The limit counts the entries that still have contracts for their own `strategy.close`, not the open trades. Trades close oldest first, so with entries `a` and `b`, `strategy.close("b")` closes `a`'s trade first while `a` keeps its contracts and still counts.

With `commission_type=strategy.commission.cash_per_order`, each order pays the fee once. An order that fills several trades, such as a reversal that closes one and opens another, shares the fee among them by size.

## Order sizes and margin

An order's size is cut down to whole shares, contracts or units of currency, and to hundredths on CFDs such as metals and index CFDs. Coins are not cut. A script reads the step as `syminfo.mincontract`. A close that asks for part of one step closes one: 33% of a single contract closes it.

A default size set as a share of equity or a sum of cash is worked out when the order is placed, at the price the order can fill at: the bar's close, or the order's limit or stop price while the market has not reached it. A stop-limit order is sized at its stop. A share of equity leaves room for the commission; a sum of cash does not.

`margin_long` and `margin_short` in `strategy()` say how much of a position's value the account must hold, 100% by default:

- An entry the account cannot afford is dropped. Only its own quantity counts: the part that reverses a position trades either way. It is checked against the account as it was when the order was placed, so two orders that are each affordable can both fill and then be margin called together. A market order that cannot be afforded and has no position to close is not placed at all. A `strategy.order` must be able to afford everything it would open beyond the position it closes, or it does not even close that. A stop or limit `strategy.entry` placed while flat must afford its full size, including what reverses a position that pending orders will open. These checks count only what is open when the order is placed.
- A reversal that was affordable when placed but not at its fill price, after a gap for example, does nothing: the old position stays open. A reversal that was never affordable still closes the old position.
- When equity no longer covers the margin, a **margin call** closes four times what is missing, oldest trades first. It is checked at the open, high, low and close of each bar; at the open, after the orders that fill there. An order there that leaves the account short sets the call, even if a later order at the same price covers the shortfall: the call still closes that much of whatever is then open. A short can be called at 100%, and a fully invested long can be called for its commission.
- `margin_long=0` or `margin_short=0` turns the checks off for that side.

`strategy.margin_liquidation_price` gives the price at which the open position would be called.

## Which trade closes

`strategy.close` and `strategy.exit` close the oldest open contracts first, whichever entry they name: with entries `u` then `v`, closing `v` takes `u`'s contracts, and the trade list shows `u`. The quantity is still the named entry's, so `v` cannot be closed a second time. Reductions that name no entry, such as `strategy.order` or a reversal, use up the oldest entries' quantity.

With `close_entries_rule="ANY"` in `strategy()`, a close or exit takes the named entry's own trade.

With `process_orders_on_close=true`, orders fill at the close of the bar that placed them. That includes a stop or limit order whose price the close has already passed; one not yet reached waits for later bars.

`strategy.close` and `strategy.close_all` close what is open at the moment of the call. With nothing open they do nothing, so they cannot close a position that opens later, and a second `strategy.close` on the same bar is a second order, which sells its own amount even if the first has already closed that entry. A second `strategy.close_all` on the same bar is ignored.

`strategy.close_all` is also ignored when a `strategy.close` or `strategy.order` waiting to fill before it closes everything one entry order bought. With two entries of 4 each, `strategy.close("A")` followed by `strategy.close_all()` closes only `A`, and 4 stay open. An ignored `strategy.close_all` still cancels the pending `strategy.exit` orders of the entries the other orders leave untouched; call `strategy.exit` again to protect them. It is placed when an order that adds to the position is waiting too. Once placed it trades the size the position had. On a short, what orders before it have already bought back, a `close_all` or `close` opens long, for a short entry called before it, which closes that again. With `close_entries_rule="ANY"` it instead closes all that is held as it fills, including a buy made on the same bar. Call `strategy.close_all` alone to go flat. With `close_entries_rule="ANY"`, TradingView can leave a different number open than the app does.

`strategy.closedtrades.entry_comment` and `exit_comment` give the order's ID when the order had no comment or an empty one.

## Partial exits

`strategy.exit` closes each entry once per exit ID. After it has filled, issuing it again, changing it or cancelling and re-issuing it does nothing for that entry; a new entry can be closed by it again.

An exit needs an open position or a pending entry to protect; otherwise the call does nothing. It waits while it has not closed anything, and is removed once the trades it took from are all closed. That also holds between two orders of one bar. A short closed and entered again buys back before it sells, so the old exit is gone and the new short has none until `strategy.exit` is called again. A long entered again buys before it sells, so it is never flat and keeps its exit.

A call with the same ID for one `from_entry` takes that entry away from an exit without `from_entry`; a later call without it replaces them all.

Several exits share an entry: each reserves its `qty` or `qty_percent` in the order they were first placed, and a later one gets only what is left. An exit without a quantity takes all that is left, so a second one after it waits and never fills unless the first is cancelled. To take profit and stop out of the same contracts, give one `strategy.exit` both `limit` and `stop`. `qty_percent` is a share of the size the entry opened with.

## Figures

Every figure has an info icon beside its name that says what it means. Point at it to read the explanation, or click it to keep the explanation open until you press Esc or click elsewhere.

| Figure | What it is |
| --- | --- |
| **Net profit** | Profit of all closed trades after commission, in money and as a percentage of the initial capital. |
| **Closed trades** | How many round trips the strategy has finished. |
| **Win rate** | The share of closed trades that made money. |
| **Profit factor** | Gross profit divided by gross loss. Shown as a dash until there is a losing trade. |
| **Max drawdown** | The largest fall of equity from a peak, in money and as a percentage of that peak. The first peak is the initial capital. |
| **Avg trade** | Net profit divided by the number of closed trades. |
| **Open P&L** | Profit or loss of the trade still open on the last bar. |
| **Final equity** | Equity after the last bar, open trade included. |
| **Buy & hold** | What the market itself returned: the initial capital bought at the first trade's entry price and held to the last bar, with no costs. |
| **Commission** | What each order was charged, as the script's `strategy()` call set it. |
| **Slippage** | How many ticks worse than the market price market and stop orders filled, as the script set it. |

Compare **Net profit** with **Buy & hold**: a strategy that made money but less than holding did not earn its trades. **Commission** and **Slippage** read **None** unless the script sets them, so add `commission_value` and `slippage` to `strategy()` before trusting a result that trades often.

Green is a gain and red a loss. Nothing else on the page is coloured.

## Risk and return

These figures weigh the result against the risk taken for it. The Report tab shows them together under **Risk and return**; the chart settings show the Sharpe ratio only.

![The Risk and return card: Sharpe, Sortino, Calmar and Omega above CAGR, annual volatility, recovery factor and average win over average loss](/images/pine/strategy-report-risk.png)

| Figure | What it is |
| --- | --- |
| **Sharpe** | The average monthly return above the risk-free rate, divided by how much the monthly returns vary. Higher means a steadier gain for the risk. |
| **Sortino** | Like the Sharpe ratio, but only returns below the risk-free rate count as risk. |
| **Calmar** | Yearly growth divided by the deepest fall from a peak, as a percentage of that peak. That can be another fall than **Max drawdown**, which is the largest in money. |
| **Omega** | The returns of the good days added up, divided by those of the bad days. Above 1 the good days outweigh the bad. |
| **CAGR** | Growth of the account per year, compounded. |
| **Annual volatility** | How much the daily returns vary, scaled to a year. Lower means a steadier account. |
| **Recovery factor** | What the account made, open position included, divided by its largest drawdown in money. |
| **Avg win / avg loss** | The average winning trade divided by the average losing one. Trades closed by a [margin call](#order-sizes-and-margin) count like any other. |

A dash means there is nothing to show yet, for example no losing trade to divide by.

The figures are measured in two ways:

- **Sharpe** and **Sortino** follow TradingView. They use the monthly returns of closed trades, starting at the first entry; the profit of a trade still open, before commission, is added to the last month. While the last bar is less than three months after the first trade, daily returns are used instead. They are not annualised and need at least two trades. The risk-free rate is 2% a year, which `strategy(risk_free_rate = …)` changes.
- **CAGR**, **Annual volatility** and **Omega** use the account's equity at the end of each day, open positions included, over every bar of the run, those before the first trade too. A bar longer than a day gives one return.

Days and months are UTC ones, not the market's trading days. **CAGR** and **Calmar** need a run of 30 days, **Omega** and **Annual volatility** 30 daily returns; the report says so when a run is too short. A longer [history range](/pine/writing-scripts#the-preview-chart) gives a strategy more to be measured on.

## Equity and trades

The **Equity** curve follows the account bar by bar, with a dashed line at the initial capital. The **Trades** list shows the latest 100 closed trades, newest first, with side, entry and exit price and profit. Hover a trade to see its order ids, its size and the comments of the orders that opened and closed it. Hovering a trade also shows a target beside its entry price and its exit price. Click one to take the chart to that bar: it moves to the middle of the chart and is marked for a few seconds. The zoom stays as it is, and a price scale you have set by hand is refitted to the bars now in view. This works in the panel under the chart and in Pine Studio's Report tab, where the preview chart moves.

::: warning Price-based charts
On a Heikin Ashi, Renko, Kagi, Line Break, Point & Figure or Range chart, a strategy fills at that chart's constructed prices, which no market traded at. The report says so above the figures. Treat those results as indicative only.
:::

## Simulation

A backtest is one history, and the wins and losses in it came out one way. The **Simulation** card on the Report tab asks how far the result could move if they had come out differently. It takes your closed trades and draws them at random, with replacement, as many times as there are trades, so a trade can turn up several times in one run and not at all in another. It repeats this hundreds of times. Each run adds the drawn profits to the initial capital.

Drawing with replacement is what spreads the final equity: a run that happens to draw the big winners more often ends higher. The order of the draws only shapes the path, so it matters for the drawdown and not for where a run ends.

The card shows:

- **Median result**, **5th percentile** and **95th percentile**: the profit at the end of the run in the middle, and the runs that ended lower than 95 in 100 and higher than 95 in 100. A wide gap between them means the result leans on a few trades turning up.
- **Chance of a loss**: the share of runs that ended with less than the initial capital. A run that breaks even is not counted as a loss.
- **Median drawdown** and **Drawdown, worst 5%**: the typical largest fall from a peak across the runs, and the fall that only one run in twenty was worse than. It can be over 100% when a run takes equity below zero.
- A **fan chart** of equity along the trades: the shaded band is the middle 90% of runs, the line through it is the median, and the dashed line is the initial capital.

The simulation takes 10 to 20,000 closed trades. With fewer, the card says how many it is waiting for; with more, it says the list is too long, so the tab stays quick to open.

The results are the same every time for the same trades: the random draws use a fixed seed, so reopening the report does not change the figures. The number of runs goes from 1,000 down to 100 as the trade list gets longer. The card is on the Report tab only; the chart settings do not show it.

::: warning What the simulation can and cannot tell you
- It redraws the trades you have. It says nothing about trades the strategy has not made, or about a market that behaves differently from the one tested.
- Profits are added as money. A strategy that sizes each trade as a percentage of equity would compound in real life, so the simulated range is an approximation for it.
- Trades are treated as independent of each other. Strings of wins or losses that come from the market, not from chance, are broken up by the draws.
:::

Like every figure in DegenView, this is a tool for looking at a strategy, not advice. See [What Pine supports](/pine/language) for what the strategy emulator does and does not model.
