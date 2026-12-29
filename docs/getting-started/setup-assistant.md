# Setup Assistant

The Setup Assistant is a short guide to the keys, accounts and permissions that unlock more of DegenView. For each one it says why it is asked for, what you get and whether it is free, and takes the key right there. Nothing is required: crypto and prediction markets work without it.

![The Setup Assistant's welcome page](/images/getting-started/setup-assistant-welcome.png)

## When it opens

- **First launch.** The assistant opens once, on a fresh install, with a welcome page listing every step.
- **When something new needs setting up.** If an update adds a step you have not set up, the assistant opens again with only the new steps: one new step appears on its own, marked **New in DegenView**, and several are introduced under **Something New to Set Up**. A step you already set up, or that your environment variables already cover, does not bring it back.
- **When you ask for it.** Open it any time (see [Opening it again](#opening-it-again)). It then lists every step, headed **Setup Assistant**.

Closing it any way (Esc, **Set Up Later**, **Not Now** or **Done**) is fine and it does not ask again for that step. Clicking beside the sheet does not close it.

## The steps

Each step is optional. A step shows what it gives you under **What you get**, then how to get the key, then the same form as in Settings.

| Step | What it unlocks | Cost |
| --- | --- | --- |
| **Alpaca** | US stocks and ETFs from an official feed with years of intraday history, company search by name, dividends and splits. Without it, stock charts use Yahoo Finance. | Free account |
| **Oanda** | Forex pairs, metals and index CFDs from Oanda. A practice account works. Oanda's API is only available with accounts from the US, Canada, the UK, Australia, Singapore and Japan, practice accounts included; Oanda's EU and Global Markets accounts don't have it, so use Tiingo there. | Free practice account |
| **FOREX.com** | Currency pairs and CFDs of your FOREX.com account. FOREX.com issues the AppKey on request. | Needs a FOREX.com account |
| **Tiingo** | Forex pairs, metals and index CFDs, live and with history. DegenView keeps the history it downloads on your computer, within the plan's limits. | Free plan |
| **dxFeed** | US stocks and indices. The public demo has a few US stocks, ETFs and indices; an account of your own has the markets it includes. | Free demo, optional |
| **CoinMarketCap** | The Fear and Greed and Altcoin Season charts. These work without a key; a key only raises the request limits. | Free Basic plan, optional |
| **MetaTrader 5** | Your broker's markets, read from the terminal on your computer. Shown on Windows when a running terminal is found. See [MetaTrader 5 prices](/markets/metatrader). | Free, no account |
| **SEC EDGAR** | Earnings dates on US stock charts and company filings in the Financials window. It asks for an email address, which goes to sec.gov and nowhere else. The SEC doesn't check it, so a made-up one works too. | Free, no account |
| **iCloud Sync** | Watchlists, layouts, drawings, templates, scripts, portfolios and paper-trading accounts, the same on every Mac. API keys are never synced. Shown only on Mac builds that include iCloud Sync. | Free with your Apple Account |
| **Import from TradingView** | Brings layouts, drawings, watchlists and scripts over from the TradingView app. Shown only when the TradingView app is on this computer. | Free, and you choose what to import first |

Each step has a longer page: see [Data sources & API keys](/markets/data-sources), [Forex](/markets/forex), [dxFeed](/markets/dxfeed), [US stock events & financials](/markets/us-stocks) and [iCloud Sync](/settings/icloud-sync).

![The Alpaca step: what the key gives you and how to get it](/images/getting-started/setup-assistant-alpaca.png)

## Going through it

**Get Started** opens the first step. Each step says what you get, then how to get the key, step by step with a link to the provider, and then the fields to paste it into. On each step you can:

- fill in the form: it saves as you type, the step turns green and **Continue** takes you on, or
- click **Skip** to leave it for later, or
- click **Back** to return to the page you just saw.

Steps that are already set up are skipped as you go forward, but they are still listed on the welcome page, in the progress bar at the top and in the summary. Click any of them to review it. The progress bar shows one mark per step: green once set up, gray when passed over.

**Import from TradingView** is always the last step, because it brings a whole account over and is best done once the rest is ready. Its button, **Choose What to Import**, closes the assistant and opens the import over your current chart tab. DegenView reads TradingView's data only after you choose to import: the assistant itself only checks that the app is there.

The last page, **You're All Set**, lists each step as **Set up**, **Skipped** or **Not now**. Click one that is not set up to go back to it.

![The summary page](/images/getting-started/setup-assistant-summary.png)

## Where your keys go

Keys you enter here are the same ones you see in Settings; the assistant and Settings share the forms, so a key typed in one is in the other. They are saved in your computer's secure storage and never written to DegenView's own files or synced:

- **macOS:** the Keychain.
- **Windows:** Windows Credential Manager.
- **Linux:** the system's secure storage (Secret Service). In the Flatpak, an app-private store.

See [Platforms](/reference/platforms) for details.

## Opening it again

- **macOS:** **Help ▸ Setup Assistant…**
- **All platforms:** **Settings ▸ About**, the **Setup Assistant** row, **Open…**

Anything you skipped can also be set up directly in Settings (the data services are cards under **Settings ▸ Market Data**), and **Import from TradingView…** stays available as before: in the **File** menu on macOS, on the toolbar and on a new tab.
