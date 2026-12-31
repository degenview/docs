# Pine Editor

The Pine Editor is where you write, test and manage Pine Script indicators and strategies. It is a panel beside your charts, so you work on a script while you watch it on the chart. Scripts run on your own computer, and you can put them on any chart that takes scripts.

Pine Script is TradingView's scripting language. DegenView runs Pine Script v6 with its own engine and is not affiliated with TradingView.

![A strategy on a chart, with the Strategy Report under it and the Pine Editor beside it](/images/pine/studio.png)

## What stays on your computer

Scripts are evaluated locally. Your code is not uploaded anywhere. The one exception is [Doji](/pine/ai-assistant), the AI assistant: if you use it, the open script and your message are sent to the AI provider you chose. If you never send it a message, nothing is sent.

You need no account to use the Pine Editor.

## Open the Pine Editor

Use any of these:

- Click **Pine Editor** in the toolbar of a chart tab. Click it again to close the panel.
- On macOS, choose **View ▸ Pine Editor** in the menu bar.
- Point at a script in the chart's [legend](/charts/indicators#the-legend) and click **Source code**. The editor opens on that script.
- Right-click a script's own pane on a chart and choose **Open Pine Editor**.
- Click **Indicators** in the toolbar, then **Open Pine Editor** in the picker's sidebar.
- In **Chart settings ▸ Scripts**, click **Pine Editor** (**Open Pine Editor** when you have no scripts yet).

![The Pine Editor beside a chart, with the script it runs](/images/pine/editor-beside-chart.png)

The panel belongs to its chart tab. Drag its left edge to make it wider or narrower. It shows the script you had open last. The first time, it starts a new one called **Untitled script**.

## What is in the panel

At the top:

- The script's name opens a menu: **New Script…**, **Open Script…**, **Save**, and what you can do with the open script, such as **Rename…**, **Duplicate** and **Delete…**.
- **Add to chart** saves the script and puts it on the focused chart. For a script already on that chart, the button reads **Update on chart**.
- **Save**, or ⌘S (Ctrl+S on Windows and Linux) while you type, saves the script. Charts that run it switch to the new version.
- **…** has **Edit**, **Theme**, **Strategy Report** and **Editor Settings…**.
- **×** closes the panel.

Below the code, the console button at the bottom left opens the [console](/pine/writing-scripts#the-console), with the script's problems and logs. A script with errors or warnings puts a dot on that button; click it to list them.

The buttons down the right edge open [Doji](/pine/ai-assistant), the [profiler and the debugger](/pine/debugger-profiler), and create a [script alert](/alerts/script-alerts). Doji, the profiler and the debugger run your script on the candles of the chart you have selected.

For a strategy, the [Strategy Report](/pine/strategy-reports) opens under the chart.

## The bundled examples

The first time you open the Pine Editor, it adds nine example scripts so you have something to try:

| Type | Examples |
| --- | --- |
| Indicators | Bollinger Squeeze, EMA Cross, Higher Timeframe Trend, MACD Histogram, Pivot Levels, RSI Zones, Stats Table, Volume Spike Alert |
| Strategy | EMA Cross Strategy |

Edit them freely. If you delete one, it stays deleted; **Add Example Scripts** in the script's menu brings back the missing ones. If you already had scripts, the examples are not added.

## Where your scripts live

Each script is a plain text file ending in `.pine`, in a **Scripts** folder inside DegenView's data folder. Right-click a script and choose **Show in Finder** (**Show in Explorer** on Windows, **Show in File Manager** on Linux) to find it.

| System | Data folder |
| --- | --- |
| macOS | `~/Library/Application Support/es.nico.degenview` |
| Windows | `%APPDATA%\es.nico.degenview` |
| Linux | `~/.local/share/es.nico.degenview` |

You can back these files up or edit them in another editor. DegenView notices changes made outside the app. See [Writing scripts](/pine/writing-scripts).

### Vibe-code with your own agent

Because scripts are plain files, you can also vibe-code them with a coding agent such as Claude Code, Codex or Cursor. Point the agent at the **Scripts** folder (make it the agent's working folder), then describe the script you want.

- New and changed `.pine` files show up in the Pine Editor's [script picker](/pine/writing-scripts#the-script-picker) within a couple of seconds. Open one and click **Add to chart** to see it on your chart. For a script already on a chart, press ⌘S (Ctrl+S) in the editor to update it there.
- Errors appear in the **Problems** tab. Paste them back to the agent, or connect it through the [MCP server](/mcp/setup) so it can compile a script and read the diagnostics itself.
- Start every file with `//@version=6`, and tell the agent which features are not supported. See [What Pine supports](/pine/language).
- Let the agent edit only the `.pine` files. Leave the **ScriptMetadata** folder next to **Scripts** alone, because it holds each script's saved revisions and settings.
- If the same script is open with unsaved edits, DegenView asks whether to **Reload from disk** or **Keep my version**.

## Where to go next

- [Writing scripts](/pine/writing-scripts): the script picker, the editor and the console.
- [Using scripts on charts](/pine/using-scripts): add a script to a chart and change its settings.
- [Debugger and profiler](/pine/debugger-profiler): find bugs and slow lines.
- [Doji](/pine/ai-assistant): ask the AI assistant to explain or change a script.
- [What Pine supports](/pine/language): what works, and what does not.
