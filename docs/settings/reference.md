# Settings reference

Settings has one page per topic, listed down the left. This page is a quick tour of each.

![The Settings window with its list of pages](/images/settings/appearance.png)

## How to open Settings

Press ⌘, (Ctrl+, on Windows and Linux). On macOS you can also use **Settings…** in the app menu. On Windows and Linux there is a settings button in the tab strip, left of the window buttons. DegenView reopens the page you used last.

## The pages

| Page | What it does |
|---|---|
| **Appearance** | Theme (**System**, the built-in themes and your own), what tabs show, the interface language, the chart time zone and the daily change of crypto and forex markets. See [Appearance and themes](/workspace/appearance) and [Language](/workspace/language). |
| **Pine Studio** | The look of the code editor: editor themes, font, size and line height. See [Writing scripts](/pine/writing-scripts). |
| **Market Data** | The outside services DegenView reads market data and company filings from, one card each. See [Market Data](#market-data). |
| **MetaTrader 5** | Windows only: read prices from the terminal on this computer. See [MetaTrader 5 prices](/markets/metatrader). |
| **Brokers** | Connect a broker to trade with. See [Live trading](/trading/live-trading). |
| **Custom Sources** | Your own series from files, web APIs, streams, databases and programs. See [Your own data](/markets/your-own-data). |
| **AI Assistant** | Who answers [Doji](/doji/overview): your Claude subscription, or a provider, model and API key of your own. Also whether it asks before changing things. See [Set up Doji](/doji/setup). |
| **Notifications** | Price alert delivery, alert sounds and in-app banners. On macOS and Windows, this page also controls desktop notifications, and on macOS the background agent. See [Delivery](/alerts/delivery). |
| **Webhooks** | Web addresses that alerts can post to. See [Delivery](/alerts/delivery). |
| **Snapshots** | The host for shared chart pictures, an optional access token, whether pictures include orders and positions, and the resolution. See [Snapshots](/charts/snapshots). |
| **MCP Server** | Lets AI assistants inspect and control DegenView. See [MCP server setup](/mcp/setup). |
| **iCloud Sync** | Keeps data the same across your Macs. Only in some macOS builds. See [iCloud Sync](/settings/icloud-sync). |
| **Network** | Whether DegenView uses a proxy: **System**, **Manual** (HTTP or SOCKS5) or **Off**, and hosts that skip it. Also **DNS over HTTPS**. See [Network, proxy and DNS](/settings/network). |
| **Graphics** | VSync, frame buffering and the graphics API. Change it if drawing feels slow or the picture tears. |
| **Storage** | Shows the logos and lookups DegenView saved on this computer, with **Clear Cache…** to delete them. Your charts, watchlists, portfolios, alerts and scripts are not touched, and neither is the saved [Tiingo history](/markets/forex#history-kept-on-your-computer). |
| **About** | Version, update check and channel, license, **Build Info** with **Copy** for bug reports, and links. See [Updates](/settings/updates). |

## Market Data

Click a card to unfold it. Each card shows its form, saved as you type, and a badge says how the service is doing. A **Free** chip marks a service you can use without paying.

![The Market Data page with its cards](/images/settings/market-data.png)

| Card | What it holds |
|---|---|
| **Alpaca** | **Connect with Alpaca** to sign in, or your **API Key ID** and **Secret Key**, for US stocks and ETFs. Optional: these also come from Yahoo Finance without keys. See [Data sources](/markets/data-sources#set-up-alpaca-for-stocks-optional). |
| **Interactive Brokers** | The **Computer** and **Port** of your Trader Workstation or IB Gateway, and **Test Connection**. See [Interactive Brokers](/markets/interactive-brokers). |
| **Twelve Data** | Your API key. See [Twelve Data](/markets/twelve-data). |
| **dxFeed** | **Use dxFeed**, then the public demo, your account or your tastytrade account. See [dxFeed](/markets/dxfeed). |
| **Oanda** | Environment, **Account ID** and **Access Token** for Oanda forex. See [Forex](/markets/forex#oanda). |
| **FOREX.com** | **Username**, **Password** and **AppKey**. See [Forex](/markets/forex#forex-com). |
| **Tiingo** | Your token, the background history download, and the size of the saved history with **Delete History…**. See [Forex](/markets/forex). |
| **Bitpanda** | Your Bitpanda Fusion API key for market data, and **Test Connection**. See [Data sources](/markets/data-sources#bitpanda). |
| **CoinMarketCap** | An optional key for higher rate limits. Without one, DegenView uses the public API. |
| **SEC EDGAR** | Your contact email, needed for company earnings, statements and filings. See [US stocks](/markets/us-stocks). |

## Where keys are kept

On macOS, keys and secrets go to the Keychain. On Linux they go to the system's Secret Service, or an app-private store inside a Flatpak. On Windows they go to Windows Credential Manager. See [Platforms](/reference/platforms).

## Good to know

- Your data stays on your computer, except where you choose otherwise: iCloud Sync, snapshot hosting, webhooks, remote MCP connections, and [Doji](/doji/overview), which sends your messages and what it reads to the AI provider you pick.
- **Clear Cache…** only removes things DegenView can download again.
