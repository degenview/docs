# Live trading

Live trading sends **real orders with real money** to a broker you connect. (A [BingX futures account](#view-a-bingx-futures-account) is view only: DegenView reads it and sends nothing.) It sits next to [paper trading](/trading/paper-trading), which stays simulated and is never mixed up with it: everything live carries an amber **LIVE** marker that paper trading never uses.

::: warning Read this first
Live trading is new. DegenView checks every order before it is sent and asks before the ones that matter, but a market order is a real order, and the software cannot know whether you meant it. Start with an amount you can afford to lose, and use a small, far-from-the-market limit order to see how everything behaves before you rely on it.
:::

## Brokers

| Broker | Trades | Notes |
| --- | --- | --- |
| **Coinbase** | Spot markets on Coinbase Advanced Trade | Orders are placed in the portfolio the API key belongs to. Futures, perpetuals and equities are not supported. |
| **Binance** | Spot markets on Binance.com | Binance.US, margin, futures and options are not supported. Orders cannot be edited in place: cancel and place a new one. |
| **OKX** (experimental) | Spot markets on OKX | OKX runs a separate service for the US and Australia, one for the EEA and a global one, and a key works only on its own: choose your account's **region** when you connect. Futures, margin, options and stop orders are not supported; only limit orders are edited in place. OKX has no test-order endpoint, so the preview of an order is an estimate. It has not been tried with a real key yet, so its card carries an **Experimental** chip: start with a key that can only read, then a small post-only limit order far from the market. |
| **Bitvavo** (experimental) | Euro and USDC spot markets on Bitvavo, such as `BTC-EUR` | A Bitvavo account with a key that has **View** and **Trade digital assets**. Leave **Withdraw digital assets** off: Bitvavo lets a key with it withdraw without a second confirmation. Bitvavo needs no region choice. Changing an order is Bitvavo's own in-place update. Its order lists are read per market, so they cover the markets seen with the account (recent orders and holdings), and an order placed elsewhere that has finished may not appear. Bitvavo has no test-order endpoint and no sandbox for keys, so the preview of an order is an estimate. It has not been tried with a real key yet, so its card carries an **Experimental** chip: start with a key that can only read, then a small limit order far from the market. |
| **Alpaca** (experimental) | US stocks and ETFs on Alpaca | Real money; a funded Alpaca brokerage account. Charts must use the Alpaca data source. Alpaca's keys cannot be limited to reading: whoever holds the key and its secret can trade the account, so keep them private. Orders last the day or until cancelled; fractional and dollar-sized orders are day only. Short positions, extended hours, bracket and trailing orders are not offered. Changing an order is Alpaca's replace: the order gets a new number and the old one ends as replaced. Alpaca has no test-order endpoint, so the preview is an estimate. It has not been tried with a real key yet, so its card carries an **Experimental** chip: connect **Alpaca Paper** first. |
| **Alpaca Paper** (experimental) | The same markets, with simulated money | A free Alpaca paper account and its own paper key. It is marked **TEST** instead of **LIVE**: nothing real is bought or sold. Use it to learn how the ticket and the panel behave before connecting a live key. |
| **Kraken** (experimental) | Spot markets on Kraken | Futures, margin, Earn and tokenized stocks are not supported. Only limit orders are edited in place. It has not been tried with a real key yet, so its card carries an **Experimental** chip: start with a key that can only read, then a small limit order far from the market. |
| **Robinhood** (experimental) | Crypto against US dollars on Robinhood | **US customers only.** Stocks and options are not supported. Market orders are sized in the coin, not in dollars. Orders cannot be edited: cancel and place a new one. Robinhood has no order preview, so the preview is an estimate, and no live order feed, so DegenView looks for changes every few seconds. It has not been tried with a real key yet, so its card carries an **Experimental** chip: start with a key that can only read, then a small limit order far from the market. |
| **Bitpanda Fusion** (experimental) | Crypto on Bitpanda Fusion | Charts must use the [Bitpanda](/markets/data-sources#bitpanda) data source. Market, limit (good-til-cancelled) and stop-limit orders. Orders cannot be edited: cancel and place a new one. There is no order preview, so the preview is an estimate, and no live order feed, so DegenView looks for changes every few seconds. Fusion does not let DegenView tag its orders: after a lost connection, check your open orders at Bitpanda before placing the same order again. It has not been tried with a real key yet, so its card carries an **Experimental** chip: start with a key that can only read, then a small limit order far from the market. |
| **BingX** (experimental) | Spot markets on BingX | Charts must use the [BingX](/markets/data-sources) data source, spot markets only (not its perpetuals; a futures account is [view only](#view-a-bingx-futures-account)). A new BingX key can only read: switch on spot trading for it, and leave futures, withdrawals and transfers off. Limit orders (good-til-cancelled, immediate-or-cancel, fill-or-kill, post-only) and market orders; a market buy is sized in the quote currency and a market sell in the coin. Stop-limit orders are not supported, and orders cannot be edited: cancel and place a new one. BingX has no test-order endpoint, so the preview is an estimate. It has not been tried with a real key yet, so its card carries an **Experimental** chip: start with a key that can only read, then a small limit order far from the market. |
| **BingX Futures** (experimental) | Nothing: view only | Shows your USDT-M perpetual futures account. See [View a BingX futures account](#view-a-bingx-futures-account). |
| **BingX Futures Demo** (experimental) | Nothing: view only | The same for BingX's demo account, with simulated money. |
| **Bitget** (experimental) | Spot markets on Bitget | Charts must use the [Bitget](/markets/data-sources) data source, spot markets only (not its perpetuals). Needs a **Unified Trading Account**: a Classic account can be upgraded on bitget.com. A key has an API key, a secret key and a passphrase you choose; leave withdrawals and transfers off. Limit orders (good-til-cancelled, immediate-or-cancel, fill-or-kill, post-only) and market orders; a market buy is sized in the quote currency and a market sell in the coin. Stop-limit orders are not supported. The preview is an estimate. Finished orders and fills go back 90 days. It has not been tried with a real key yet, so its card carries an **Experimental** chip: start with a key that can only read, then a small limit order far from the market. |
| **Bitget Demo** (experimental) | Bitget's demo trading, simulated money | The way to try Bitget without risk; its card carries a **Test** chip. Switch to demo trading on bitget.com and create a Demo API key there: a real key is refused. Otherwise as Bitget above. |
| **Pionex** (experimental) | Spot markets on Pionex | Charts must use the [Pionex](/markets/data-sources) data source, spot markets only (not its perpetuals). Create the key on Pionex's **API Management** page: switch on **Enable reading** and, to place orders, **Enable trading**. Leave **Enable transfer** and every bot, earn and institutional permission off. Pionex does not tell DegenView what a key may do, so DegenView cannot warn you about a key that can move funds, and a key without **Enable trading** is only noticed when an order is refused. Limit orders (good-til-cancelled or immediate-or-cancel) and market orders; a market buy is sized in the quote currency and a market sell in the coin. There is no post-only, fill-or-kill or stop-limit, and orders cannot be edited: cancel and place a new one. The preview is an estimate and leaves out the fee, because Pionex does not state it. An open buy you placed on Pionex itself, in a coin you do not hold and have not traded here, can take minutes to appear, and up to a few hours in a rarely traded market: check Pionex before you place it again. **History** and **Fills** cover only a few markets: those with orders seen since connecting and those of coins you hold. It has not been tried with a real key yet, so its card carries an **Experimental** chip: start with a key that can only read, then a small limit order far from the market. |

More brokers can be added without changing how any of this works.

## Connect a broker

Open **Settings ▸ Brokers**. Each broker has a card with the steps for creating an API key at the broker. In short:

1. Create a key at the broker (for Coinbase, for the portfolio you want to trade; for Binance, a **System generated (HMAC)** key, the other types are not supported; for Kraken, a key with **WebSocket interface** switched on, which DegenView needs to follow an order live; for OKX, a trading key, not a demo key, made on the OKX site your account was registered with, with a passphrase you choose and keep; for Alpaca, a key from the live or the paper account on app.alpaca.markets, whose secret is shown only once; for Robinhood, a key added at robinhood.com/account/crypto for a public key you generate yourself, as the card explains; for Bitpanda Fusion, a key created on the **Fusion** tab of your API keys, which lasts a year at most; for Bitvavo, a key with **View** and **Trade digital assets** ticked, made in your Bitvavo account's API settings, whose secret is shown only once).
2. Give it permission to read, and to trade only if you want to place orders from DegenView.
3. **Do not give it permission to transfer or withdraw.** DegenView never moves funds, and a key that can is a risk you do not need. If you connect one anyway, DegenView warns you where the broker says what the key may do.
4. On Binance, Kraken, OKX, BingX, Bitget, Bitvavo and Pionex, also restrict the key to your computer's public IP address, so the broker refuses it anywhere else.
5. Paste what the card asks for (Coinbase: the key name and the private key; Binance: the API key and the secret key; Kraken: the API key and the private key; OKX: the API key, the secret key and the passphrase, and the region of your account; Alpaca: the key ID and the secret key; Robinhood: the API key and your private key, and under **Orders the key may place** the order action you enabled for it; Bitpanda Fusion: the API key; Bitvavo: the API key and the API secret), then click **Connect**.

![Settings ▸ Brokers](/images/trading/live-settings.png)

**Connect** first checks the key by reading your account. Nothing is placed or changed by the check. If the key works, it is saved to your system's secure storage (the Keychain on a Mac), the connection starts, and the fields are cleared: a pasted private key or secret is never left on the screen. A key that can only view is accepted too, and the page says so; you can watch balances and orders but not trade.

Your keys never leave your Mac. They are not synced between devices, are not in your layouts or backups, and no script, alert or other program can use them to trade. Each Mac you use connects on its own with its own key.

**Disconnect** removes the key from this Mac and stops the connection. It does **not** revoke the key at the broker (delete it in the broker's own settings for that), and orders you already placed stay live there.

The page also holds your choices for trading: whether limit orders and single cancels ask first, whether to be told when orders fill, and whether to show your orders on charts. Market orders, changing an order and **Cancel all** always ask, whatever you choose.

## View a BingX futures account

DegenView can show a BingX USDT-M perpetual futures account next to your charts. It only reads: it places, changes and cancels **no orders**, and it moves no funds. Trade at BingX as before.

It has not been tried with a real key yet, so both cards carry an **Experimental** chip.

### Connect

1. On bingx.com, open **Account > API management** and create a new API key. A new key can only read.
2. Leave trading, withdrawals and transfers off. If BingX then refuses to show the futures account, switch on perpetual futures trading for the key; DegenView still sends no order.
3. Restrict the key to your computer's public IP address.
4. In DegenView, open **Settings ▸ Brokers ▸ BingX Futures**, paste the API key and the secret key, and click **Connect**.

For **BingX Futures Demo**, the key needs reading and perpetual futures trading. BingX uses the same key for the demo and for real trading, so prefer a sub-account, restrict the key to your IP address and keep it private.

### What you see

![A BingX futures account: positions below a chart with entry and liquidation lines](/images/trading/bingx-futures.png)

Open the trading panel and pick **BingX Futures** in the pill at the top left.

* **Positions**: each open position with its size, entry price, mark price, liquidation price, leverage and margin. In hedge mode a long and a short of one market are listed separately. Above them: equity, available and used margin, and unrealized profit and loss.
* **Orders**, **History** and **Fills**: your working orders, the finished orders of the last twelve weeks, and the executions of the last seven days.
* On a chart of the same [BingX](/markets/data-sources#perpetual-futures) perpetual, such as `BINGX:BTCUSDT.P`: lines at the entry and liquidation price of each position, and at your working orders.

If the connection drops, the lines turn gray and say they are **out of date**. Check BingX before you act on them.

## The live panel

Open the trading panel as for paper trading. Once a broker is connected, a pill at the top left of the panel shows where orders go: **Paper trading** or the broker, with a dot for how the connection is doing. Click it to switch. The choice is per tab, and a tab always starts on paper. Real money is marked **LIVE** in amber.

![The live trading panel](/images/trading/live-panel.png)

* **Orders**: your working orders, the ones that just finished (dimmed), and any order that was sent and not yet confirmed. Tick rows to cancel several at once, or use **Cancel all**.
* **History**: finished orders, by status, loaded as you scroll. On Binance it lists the latest orders of the markets you have placed an order in or have an open order in since connecting; older ones are not available.
* **Fills**: your recent executions with price, size and fee. On Binance, a fee paid in BNB is shown as 0, not converted.
* **Balances**: what is available and what is held in open orders, per asset.

Everything here is what the broker last told DegenView, shared by every window. If the connection drops, a banner says what you are looking at may be out of date and new orders are paused until it is back. Your orders are the broker's to confirm: pressing cancel marks an order **Cancel requested** and it stays listed until the broker says it is cancelled. An order can still fill while a cancel is on its way, and the panel says so if it does.

## Place an order

Click **New order** (or **BUY** / **SELL** on a chart, or right-click a chart) to open the ticket. The ticket is for the market of the chart you are looking at, and only a chart whose data comes from the broker can be traded on it: a Coinbase chart for Coinbase, a Binance chart for Binance, a Kraken chart for Kraken, an OKX chart for OKX, a Bitvavo chart for Bitvavo, an Alpaca chart for Alpaca, a Robinhood chart for Robinhood, a Bitpanda chart for Bitpanda Fusion (a stock chart from another data source is not traded for you). DegenView never trades a similar market for you.

![The live order ticket](/images/trading/live-ticket.png)

1. Choose **Buy** or **Sell** and a type: **Market**, **Limit** or **Stop-limit** (a limit order that is placed once the price reaches the stop).
2. Enter the size, or what you want to spend for a market buy. The 10–100% buttons round **down** to the market's step.
3. Enter the prices the type needs. The line above a price field shows the last price, or the ask for a buy and the bid for a sell.
4. Check the broker's own figures under the form: the value, the fee, the total and any warning. If the broker would refuse the order, it says why and the order cannot be sent.
5. Click the **Buy** or **Sell** button at the bottom, read the confirmation, then **Place order**.

DegenView never rounds an order for you. If a price or size is not on the market's step, or is below the minimum, the field says so and tells you the nearest valid value; you decide.

The bid and ask in the ticket and on the chart's BUY and SELL buttons are the **broker's** prices, not the chart's last price: they are different feeds and only the broker's can be traded. If the price on screen is old, it is not shown.

If the connection fails while an order is being sent, DegenView does not guess. The order is listed as **Unconfirmed**, the broker is asked, and it either appears as a normal order or, once the broker has had time to show it, is dropped from the list and DegenView tells you it was not placed. **Check** on that row looks again, and only sends it again if the broker really does not have it.

## Trade on the chart

![Live orders on a chart](/images/trading/live-chart.png)

On a chart of the broker's own market:

* **SELL** and **BUY** in the chart header show the broker's bid and ask and open the ticket.
* Each working order is a line with a **LIVE** tag. Click its ✕ to ask to cancel it; the line stays, marked, until the broker confirms.
* **Drag** a line to propose a new price. When you let go, the **edit sheet** opens with the new price and the broker's preview, and nothing changes until you confirm it. Press **Esc** while dragging to drop the proposal. Click a line to open the same sheet without moving it.
* Right-click the chart for **Live · Buy / Sell …** entries at market, at a limit price, or as a stop-limit order at the price you clicked. They open the ticket, filled in; they do not place anything.

During a **replay**, live ordering is switched off (the buttons and menu entries are greyed, with the reason), because a replay's prices are history. On charts whose prices are constructed, such as Renko or Heikin Ashi, a click is not a market price, so the price entries are greyed there too. Live orders are never included in a shared snapshot of a chart.

## Change or cancel an order

The pencil on an order, or dragging its line, edits an **open limit or stop-limit order in place**, using the broker's own edit. It is previewed first, and you confirm it. It is not offered for anything the broker will not edit (Binance and Robinhood edit nothing in place, Kraken and OKX edit limit orders only, so there you cancel and place a new order), and the reason is the tooltip. DegenView never edits by cancelling and placing a new order, because that could leave you exposed between the two steps.

## Notifications

When an order is placed, partly filled, filled, cancelled, expired or rejected, DegenView tells you once, at the foot of the tab and as a system notification. You can turn this off in **Settings ▸ Brokers**. Orders that were already open when the connection started are not announced.

## Limits

* Only Coinbase, Binance, Kraken, OKX, BingX, Bitget, Bitvavo and Pionex spot markets, Robinhood and Bitpanda Fusion crypto and Alpaca's US stocks and ETFs are supported, with market, limit (good-til-cancelled or fill-or-kill, optionally post-only on the crypto exchanges) and stop-limit orders; Binance, Kraken, OKX, Bitvavo and Alpaca also offer immediate-or-cancel, and Alpaca adds day orders. Robinhood offers good-til-cancelled and day stop-limit orders; its limit orders offer a day order only where the account has fee tiers, and it has no post-only, fill-or-kill or immediate-or-cancel. Pionex offers only market and limit orders (good-til-cancelled or immediate-or-cancel). Brackets, TWAP, scaled orders and expiry dates are not offered.
* A BingX futures account is view only. No futures orders can be sent.
* DegenView has no way to move funds, and never will through this feature.
* You need to be online. Orders are not queued for later.
* The amounts shown use `.` for decimals and `,` for thousands whatever your system language.
* This feature has been tested against a simulated exchange built from the broker's published documentation. Some behaviour of the real service could not be checked in advance (the documentation lists them), so treat the first real orders with care.
