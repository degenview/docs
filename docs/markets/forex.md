# Forex, metals & index CFDs

DegenView charts forex from two sources that need your own token or account. Newer builds also have [biquote](/markets/data-sources#biquote), which needs neither. **Tiingo** has a free plan that serves every country. **Oanda** needs an Oanda account, and its API is only available with accounts from some countries (see [Oanda](#oanda)). They are separate markets: the same pair from each is two different charts.

## Set up Tiingo

1. Create a free Tiingo account and copy your API token from [tiingo.com/account/api/token](https://www.tiingo.com/account/api/token). The **Get API Key** button on the card opens that page.
2. Open **Settings ▸ Market Data ▸ Tiingo** and paste the token into **API Key**. It is saved as you type, and the badge changes to **API key configured**.
3. Click **Test Connection** to check it. A test counts as one of your plan's requests.

**Remove Key** deletes it. The token is kept in your system's secret storage, such as the macOS Keychain (see [Platforms](/reference/platforms)).

![The Tiingo card in Settings](/images/settings/tiingo.png)

You can also set the environment variable `DEGENVIEW_TIINGO_API_KEY` before starting DegenView. It is used only when no token is saved, and the badge in Settings still reads **Not configured**.

## Add a forex chart

Open the search (**⌘K**, Windows and Linux: **Ctrl+K**), choose the **Forex** tab and type a pair such as `eurusd`, `gbpjpy` or `xauusd`. With neither Tiingo nor Oanda set up, the tab offers **Open Settings** instead of results.

To pick Tiingo over Oanda directly, type `TIINGO:EURUSD`. The same form works when you [import a watchlist](/markets/watchlists#import-format).

## What Tiingo offers

| Kind | Instruments |
| --- | --- |
| **Currency pairs** | More than 100: the majors, their crosses and pairs with currencies such as TRY, ZAR, MXN or CNH |
| **Metals** | Gold (`XAUUSD`), silver (`XAGUSD`), platinum (`XPTUSD`), palladium (`XPDUSD`) and copper (`COPPERUSD`) |
| **Oil CFDs** | WTI (`USOILUSD`) and Brent (`UKOILUSD`) |
| **Index CFDs** | US 500, US Tech 100, US Wall Street 30, US Small Cap 2000, Germany 40, UK 100, Japan 225, Hong Kong 50 and China A50 |

**Timeframes:** 30 minutes and longer. Within a day, the length must be a whole number of half hours (30m, 1h, 90m, 2h, 4h). Days, weeks and months work too. There are no 1m, 5m or 15m charts.

**History** goes back to January 2020.

**No volume.** Tiingo sends quotes, not trades, so there are no volume bars, and **Volume Candles** and VWAP have nothing to work with.

## The forex day

A forex day on Tiingo runs from **17:00 New York** to 17:00 New York, as TradingView cuts `OANDA:EURUSD`.

- Daily, weekly and monthly candles roll over at 17:00 New York. Sunday evening belongs to Monday's candle, so a daily chart has **no Sunday candle**.
- 4h candles open at 17:00, 21:00, 01:00, 05:00, 09:00 and 13:00 New York time.
- The week trades from Sunday 17:00 to Friday 17:00.
- A month that begins on a weekend opens with its first trading day.
- Bank holidays are not treated specially.

Oanda charts are not cut this way: they keep days that start at midnight UTC.

## Prices

Forex prices are written with the places the market is quoted in, on the price axis, in the chart header, in watchlists and on tabs:

| Market | Decimal places |
| --- | --- |
| Most currency pairs, silver, copper | 5 (`1.08372`) |
| Yen priced in dollars (`JPYUSD`) | 7 |
| Mexican peso priced in dollars (`MXNUSD`) | 6 |
| Yen and forint pairs, gold, platinum, palladium, oil | 3 |
| Index CFDs | 1 |

A fixed **Decimal places** setting on a chart still wins: see [Price scale](/charts/price-scale#price-formatting). The same applies to Oanda.

Tiingo's price is the middle between bid and ask. It comes from a different feed than TradingView or Oanda, so values differ slightly.

## History kept on your computer

Tiingo's free plan allows **50 requests an hour, 1,000 a day and 1 GB a month**. To stay inside that, DegenView does not ask Tiingo for every chart. It downloads each pair's 30-minute candles once, keeps them in a file on your computer (`candle-archive.sqlite`) and builds every timeframe from them. Live prices then arrive over Tiingo's socket and are added to the saved candles. **Settings ▸ Market Data ▸ Tiingo** shows where the file is.

What gets downloaded:

- **A new pair** takes one or two requests for its most recent history.
- **Coming back later**, a chart asks for the days it missed, at most once every 30 minutes per pair. A watchlist, which only needs a price, waits until 2 hours of trading are missing, or 5 minutes while the market is closed, so that the price shown over the weekend is the close. No chart of the pair needs to be open.
- **Scrolling back** downloads older history, about 200 days per request, back to January 2020. A script that needs a long daily history does the same.

What the limits mean for you:

- DegenView stops itself at **45 requests an hour and 950 a day**, counted over the last hour and day. The app and the macOS background agent share this count, and restarting does not reset it.
- Opening many pairs you never opened before can use up the hour. A chart with saved history still draws it, without a warning, so check the time of its last candle. A chart with nothing saved shows an error. Wait, and requests free up again.
- If the token, the network or the request limit fails a download, all Tiingo downloads pause for 5 minutes. A successful **Test Connection** ends the pause early.
- Failed downloads are written to `market.log`, in the same folder as the history file. The token is not in it.

Without a token, Tiingo charts show a setup message, even for pairs whose history is saved.

## Download history in the background

**Settings ▸ Market Data ▸ Tiingo ▸ Download history in the background** is **off by default**. When on, DegenView fills the history of 30 main pairs back to January 2020 while the app is running: the 7 major pairs, the 21 crosses between them, gold and silver.

- It takes about **170 MB on disk**, and more than that to download.
- It works a part at a time and leaves requests free for the charts you open, so filling everything takes many hours.
- It stops for the month before it would use up most of the 1 GB, and continues the next month.

You do not need it: charts download what they show either way.

## History size and deleting it

Under **Price history**, **Settings ▸ Market Data ▸ Tiingo** shows how much space the saved history takes. **Delete History…** removes the saved candles after you confirm. Charts then download what they show again, and so does the background download if it is on, which spends requests. Deleting does not reset the request count.

**Settings ▸ Storage ▸ Clear Cache…** does not delete this history, and [iCloud Sync](/settings/icloud-sync) does not sync it.

## Stale and Market closed

A Tiingo price may come from the saved history, so [watchlists](/markets/watchlists) judge it by the time of the price itself. Its age counts only the time the market was open:

| Status | Meaning |
| --- | --- |
| **Stale** | While the market is open, the price is more than 5 minutes old. Over the weekend, the market traded for more than 5 minutes after the price, so it is not the close. |
| **Market closed** | It is the weekend (Friday 17:00 to Sunday 17:00 New York) and the price is the close: no more than 5 minutes of trading older than it. |

Price alerts and [paper trading](/trading/paper-trading) do not act on a Stale Tiingo price. While the live socket is not connected, a price alert on a Tiingo pair is therefore only checked shortly after a download.

## Oanda

Oanda serves the same kinds of markets and needs your own Oanda account.

Oanda's API is only available with accounts from the US, Canada, the UK, Australia, Singapore and Japan, practice accounts included. Oanda's EU and Global Markets accounts don't have it: use Tiingo instead.

1. In Oanda's Account Management, open **Personal Access Tokens** and generate a token.
2. Open **Settings ▸ Market Data ▸ Oanda**, choose the **Environment** (**Live** or **Practice**; a token works only where it was made), then enter **Account ID** and **Access Token**.
3. Click **Test Connection**.

Oanda writes a pair with an underscore, for example `OANDA:EUR_USD`. The environment variables `DEGENVIEW_OANDA_ACCOUNT_ID`, `DEGENVIEW_OANDA_ACCESS_TOKEN` and `DEGENVIEW_OANDA_ENVIRONMENT` (`live` or `practice`) are used when nothing is saved.

## FOREX.com

DegenView charts the currency pairs and CFDs of your own FOREX.com account. It needs an **AppKey**, which FOREX.com issues on request.

1. Open a FOREX.com account. A demo account needs a live one beside it.
2. Ask FOREX.com customer service for API access. You sign StoneX's API terms and get an AppKey by email. It can take a few working days.
3. Open **Settings ▸ Market Data ▸ FOREX.com** and enter **Username**, **Password** and **AppKey**.
4. Click **Test Connection**.

Sign-ins that ask for a second code are not supported.

A FOREX.com market is written with an underscore, for example `FOREXCOM:EUR_USD`. Candles are the middle between bid and ask, with no volume, and prices are refreshed rather than streamed.

## Next steps

- [Watchlists](/markets/watchlists)
- [Data sources](/markets/data-sources)
