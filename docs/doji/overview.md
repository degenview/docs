# Doji, the AI assistant

Doji is an AI assistant built into DegenView. Ask it about your charts, and it can read any chart you have open (in any tab), draw on it, write Pine scripts and add them to a chart, set alerts and edit watchlists. It can also read the [economic calendar](/charts/economic-events). For US stocks from Yahoo Finance or Alpaca, it can read pre-market, post-market and overnight prices. It uses [your Claude subscription or your own API key](/doji/setup), and it does nothing until you ask.

![Doji over a chart, after drawing support and resistance on it](/images/doji/chart.png)

## Open it

Click the Doji button in the toolbar, choose **View ▸ Doji**, or press ⌘J (Ctrl+J on Windows and Linux). Do the same again to close it.

The first time, Doji tells you what a question sends, and to whom. Read it and click **Got it**.

## Where it sits

Doji starts as a floating window over your chart. Drag it by its title, and resize it from any edge or corner. The **−** button shrinks it to a round button that you can drag out of the way; click that to open the window again.

The window button next to **−** moves Doji to another place. The chat stays the same.

| Choice | What you get |
| --- | --- |
| **Floating window** | A window over your chart tabs. |
| **Sidebar** | A column at the right of the app, beside your chart. |
| **Separate window** | A window of its own, for example on a second screen. |

In [Pine Studio](/pine/ai-assistant), ⌘J opens Doji's panel under the editor, which works on the open script.

## Ask for something

Type in the box and press Enter. Shift+Enter adds a line. A new chat also shows a few suggestions you can click. **Stop** ends an answer at any time, and after 40 steps Doji pauses until you send another message.

For example:

- "Which of my charts is closest to its 50-day average?"
- "Where is NVDA trading before the open?"
- "What important releases are due this week for the markets I have open?"
- "Draw support and resistance on this chart."
- "Write an indicator that marks RSI divergences and add it to this chart."
- "Alert me when this market closes above its 50-bar average."

What Doji draws is yours to edit, delete and undo like any other drawing.

## Test a strategy of yours

Describe it in your own words, or click **Turn my trading strategy into a backtest** on a new chat (in Act mode).

1. Doji asks for what you left out, such as the market and timeframe, the exit, the stop, the position size, commission and slippage.
2. It lists the rules back. Nothing is written until you confirm them, or change them.
3. It writes a [strategy](/pine/overview), adds it to a chart and reports the result: the dates covered, the number of trades, net profit, the largest drawdown.

A backtest shows what the rules would have done, not what they will do. A few trades prove little, and changing rules until the past looks good fits them to the past.

## Ask and Act

The switch under the chat decides what Doji may do:

| Mode | What Doji does |
| --- | --- |
| **Ask** | Looks at your markets and answers. Nothing is changed. |
| **Act** | Also draws, edits scripts and changes your charts, alerts and watchlists. This is the default. |

## Doji asks before it deletes

In **Act**, Doji stops and asks before it deletes charts, drawings, alerts or watchlists, takes markets or sections out of a watchlist, removes a script from a chart, or saves over a script. Choose **Allow Once** or **Deny**. If you do neither, the question expires after two minutes and nothing is changed.

![Doji asking before it deletes drawings, with Deny and Allow Once](/images/doji/approval.png)

You can turn **Ask before changing things** off under **Settings ▸ AI Assistant ▸ Permissions**. Then Doji acts without asking. A script, a web page or a news item it reads could steer it, so keep the setting on unless you trust what it reads.

## Give it a file

Doji cannot open files on its own. To give it one, click the paperclip or drop the file on its window, for example a CSV of your trades to draw on a chart. It reads text files of up to 200 KB, five per message and 500 KB together. The contents are sent to the AI with your message.

## Chats

The **+** button starts a new chat, and the clock button lists earlier ones, where you can delete one or all of them. DegenView keeps your last 30 chats on this computer. They are never synced.

## What Doji cannot do

- Trade with real money, or place paper orders.
- Control [historical replay](/trading/replay).
- Read your portfolio, or [your own data](/markets/your-own-data).
- Open files you have not given it.

Doji can be wrong. Check what it tells you before you rely on it. It is not a financial advisor.
