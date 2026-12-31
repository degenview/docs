# Paper trading

Paper trading lets you practise with simulated money on the same charts you already use. Nothing you do here touches a real exchange or a real broker.

## Open the panel and set up an account

Click the **Trading panel** tile in the tool sidebar to show the panel. A **PAPER** marker is always visible so you never mix it up with real money.

The first time you open it, DegenView creates an account called **Paper Trading** with a starting balance of 100,000 USD. Create more from the panel's account menu with **New Account…**. The account sheet has:

| Setting | Options |
| --- | --- |
| **Account name** | Any name |
| **Starting balance** | Any amount above zero |
| **Currency** | USD, EUR, GBP, JPY, VND, USDT or USDC |
| **Leverage** | From 1× (no borrowing) to 1000×, the same for every market |
| **Commission** | **None**, **Fixed**, **Percent** or **Per contract** |

The account menu also has **Export Trading Data…**, **Reset Account…** (a fresh balance, with everything else removed) and, when you have more than one account, **Delete Account…**.

![The Paper Trading panel](/images/trading/paper-panel.png)

Paper trading converts no currencies. A market trades only in an account of the currency it is priced in: `BTC-EUR` needs a EUR account, `USD_JPY` a JPY account. USD, USDT and USDC accounts all trade markets priced in dollars or a dollar stablecoin. Markets priced in anything else, such as CHF, TRY or BTC, cannot be paper traded; the order ticket says why.

## Futures

A futures order is in whole contracts, and each contract has the exchange's size. A one-point move in `ES=F` (E-mini S&P 500) is 50 USD a contract, in `GC=F` (gold) 100 USD. Corn, wheat, soybeans and soybean oil are priced in US cents and traded in a USD account: one cent in `ZC=F` (corn) is 50 USD a contract.

Margin is the contract's full value divided by the account's leverage. At 1× one `ES=F` contract at 6,800 needs 340,000 USD, more than the first account holds, so raise the leverage or start with a larger balance.

## Place an order

Orders work on any market chart except CoinMarketCap indices. Nothing is placed until you confirm in the ticket.

1. Click **SELL** or **BUY** in the chart header (shown while the panel is open), or right-click the chart and choose **Add order on SYMBOL at PRICE…**. Quick entries such as **Sell SYMBOL @ PRICE limit** are in the same menu.
2. In the order sheet beside the chart, choose Buy or Sell and a type: **Market**, **Limit**, **Stop** or **Stop limit**.
3. Fill in the limit and stop prices that your type needs.
4. Enter the size, or use the 10%, 25%, 50%, 75% and 100% buttons.
5. Under **Exits**, switch on **Take profit** and **Stop loss** if you want them.
6. Check the order value and the total, then click the Buy or Sell button.

![The order sheet](/images/trading/paper-ticket.png)

### Choose how to type the size

Click the name above the size field to choose what you type:

| Size | What it means |
| --- | --- |
| **Units** | Coins, shares or contracts |
| **Margin** | The money the order takes from your account: its value divided by the leverage |
| **% of balance** | That margin as a part of your balance |
| **Risk** | What you lose if the stop loss is hit |
| **Risk, % of balance** | That loss as a part of your balance |

The converted value stands at the right of the field. Click it to see all of them, or click the arrows to swap the two.

With a risk size, the order's size is worked out from the stop loss: set a stop for the whole order first. A stop closer to the entry gives a larger order for the same risk. Commission and slippage are not counted.

### Take profit and stop loss

Each has its own switch. Type it as a **Price**, **Ticks**, **% of price**, an **Amount** made or lost, or **% of balance**; click its name to choose. **Ticks** is offered only for markets with a known tick size.

![Two exit levels on the order sheet](/images/trading/paper-exits.png)

**Add level** splits the order into several exits. Each level has its own size, take profit and stop loss, and the trash icon removes it. When a level's take profit or stop loss fills, only that level's other exit is canceled.

- **Protected size** is the part of the order that a stop loss closes.
- **Reward / risk** compares what all the take profits make with what all the stop losses lose.

Every order stays open until it fills or you cancel it. There is no time-in-force setting. If the ticket says **Order not placed**, it also says why.

## Trade on the chart

![Paper positions and orders on a chart](/images/trading/paper-chart.png)

Each open position and working order has a dashed line and a pill with its profit or loss and a close or cancel button. **Drag an order's pill** to move its price. It snaps to the price tick. Take-profit lines are green and stop-loss lines red. The eye button in the panel header hides these markers.

### Drag take profit and stop loss

While the order sheet is open, the order you are typing is on the chart too, with small **TP** and **SL** handles at its pill. Drag one to where you want the exit: the chart shades the way there and shows the profit or loss, and the order sheet follows. Click a handle to place the exit one percent away. You can also drag the line of a limit or stop order to change its price.

![Take profit and stop loss of the order being typed, on the chart](/images/trading/paper-exits-chart.png)

After the order is placed:

- An order that has not filled shows its exits as lines. Drag one to move it or click its ✕ to remove it.
- Point at the pill of an order or an open position that has no take profit or stop loss to see its handles, then drag one out.

Press Escape while dragging to put it back.

## The panel tabs

The header shows Equity, Balance, Realized P&L, Available, Margin used and Margin buffer. The tabs are:

- **Positions**: **Close** and **Reverse…** on each row, and **Close All**.
- **Orders**: working orders, with **Cancel All**.
- **History**: every placed, filled and canceled order.
- **Trades**: closed trades.
- **Journal**: fills, rejections and account changes.

**Export…** on History, Trades and Journal saves `paper-orders.csv`, `paper-fills.csv` and `paper-trades.csv` into a folder you choose.

## Things to know

- Orders fill at the chart's own last price, not at a bid or ask. Real fills can differ.
- Orders only fill while DegenView is open and a chart for that market is showing. They never fill while the app is quit or the Mac is asleep.
- Old prices are ignored, and US stocks do not fill outside the regular session (9:30 to 16:00 Eastern, weekdays).
- On [Tiingo](/markets/forex) pairs, orders use the live price, not the chart's saved candles, and do not fill over the weekend.
- You cannot start new orders during [replay](/trading/replay).
- Export needs a file dialog, which Windows does not have yet.
