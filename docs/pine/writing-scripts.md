# Writing scripts

You write scripts in the [Pine Editor](/pine/overview#open-the-pine-editor), a panel beside your charts. It has a script picker, a code editor that checks your script as you type, and a console for problems and logs.

Every script needs a `//@version=6` line, normally the first. See [What Pine supports](/pine/language).

## Create and manage scripts

1. Press ⌘N (Ctrl+N on Windows and Linux) while you type in the editor, choose **New Script…** in the script's menu, or open the script picker and click **New Script**.
2. Type a name. It cannot be empty, start with a period, contain `/`, `\` or `:`, or match another script.
3. Write code in the editor, then press ⌘S (Ctrl+S on Windows and Linux) or click **Save**.

## The script picker

Click the script's name at the top of the editor and choose **Open Script…**, or press ⌃⌘S (Ctrl+B), to open the picker. It is the same one charts use for [indicators](/charts/indicators), and it marks the script in the editor with **In editor**. It starts on **My scripts**, then reopens on the sidebar entry you chose last.

![The script picker](/images/pine/script-picker.png)

- The sidebar has **Favorites**, **Recents**, **My scripts**, **Indicators**, **Strategies** and **Libraries**, then **Overlays** and **Separate pane** for the bundled indicators, **Discover**, **All scripts** and the families.
- Search looks through names and code.
- Click a script and then **Open**, double-click it, or press Return.
- The [bundled indicators](/charts/indicators#the-built-in-indicators) are listed too. They are read only, so **Edit a copy** saves a copy among your scripts and opens it. While you have not changed that copy, the button reads **Open your copy**.
- The star adds a script to **Favorites**; press F to do the same.

Right-click a script of yours for **Favorite**, **Rename**, **Duplicate**, **Show in Finder**, **Export…**, **Add to Chart**, **Create Alert** and **Delete**. Delete asks first, then moves the file to the Trash (on Windows and Linux, a Trash folder inside DegenView's data folder). **Export…** works on macOS only. **Add to Chart** and **Create Alert** are not offered for libraries. See [Script alerts](/alerts/script-alerts) to monitor signals from the saved script or the code in the editor.

## The editor

The status line under the code shows how many lines changed since the last save (+N −N). A dot on the console button says the script has problems. **Save** is at the top of the panel. Click a coloured mark in the gutter to see, compare or restore a change. Closing the panel keeps what you typed. If you close the chart tab or quit with unsaved edits, DegenView asks first.

| Action | macOS | Windows and Linux |
| --- | --- | --- |
| Find, next, previous | ⌘F, ⌘G, ⇧⌘G | Ctrl+F, F3, Shift+F3 |
| Comment or uncomment | ⌘/ | Ctrl+/ |
| Move line | ⌥↑ / ⌥↓ | Alt+↑ / Alt+↓ |
| Duplicate line | ⌥⇧↑ / ⌥⇧↓ | Shift+Alt+↑ / ↓ |
| Completion list | ⌃Space or ⌥Esc | Ctrl+Space |
| Go to definition | ⌃⌘J or F12 | F12 |
| Rename a name everywhere | ⌃⌘E or F2 | F2 |
| Select next occurrence | ⌘D | Ctrl+D |
| Select all occurrences | ⌥F3 | Alt+F3 |
| Add cursor above / below | ⌃⇧↑ / ⌃⇧↓ | Ctrl+Alt+↑ / ↓ |

Click a name with ⌘ (Ctrl) held to jump to where it is declared. Option-click (Alt-click) adds a cursor. Find has no replace. Open the [script picker](#the-script-picker) with ⌃⌘S (Ctrl+B). The editor's commands are also under **… ▸ Edit**. These shortcuts work while you type in the editor.

The editor shows a colour swatch next to fixed colours such as `color.red` or `#FF8800`. Click it to open a picker that rewrites the code.

## Try it on a chart

Click **Add to chart** to save the script and run it on the focused chart, with that chart's market and timeframe. Change them on the chart as usual. After more edits, **Update on chart** saves and the chart runs the new version. Set the script's inputs in its [settings on the chart](/pine/using-scripts#inputs-and-style). A strategy also gets a [Strategy Report](/pine/strategy-reports) under the chart.

## The console

Click the console button at the bottom left of the editor. Drag the console's top edge to resize it.

| Tab | What it shows |
| --- | --- |
| **Problems** | Errors and warnings. Click one to jump to its line. |
| **Logs** | Output of `log.info()`, `log.warning()` and `log.error()` from the script on the focused chart, with search and filters. |
| **Profile** | Where the script spends its time. The tab is there while the [profiler](/pine/debugger-profiler#profile-a-script) is on. |

## If a file changes outside DegenView

You can edit `.pine` files in another editor. DegenView picks up changes within a couple of seconds. If you have unsaved edits too, a banner offers **Reload from disk** or **Keep my version**. A coding agent can do the same: see [Vibe-code with your own agent](/pine/overview#vibe-code-with-your-own-agent).

## Editor appearance

Choose a theme and font in **Settings ▸ Pine Editor**: Automatic, Dark, Light, Dracula or your own. **… ▸ Theme** in the editor switches themes, and **… ▸ Editor Settings…** opens the page. See [Settings](/settings/reference).

![The editor theme page in Settings](/images/settings/pinestudio.png)

The theme editor lets you change every syntax colour and the editor surfaces.

![Editing a custom editor theme](/images/pine/themes.png)
