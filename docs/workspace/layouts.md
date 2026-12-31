# Layouts

A layout is a named, saved arrangement of charts. Save one for a setup you come back to, such as "Crypto majors", and reopen it in any tab.

## How to save a layout

1. Click the layout button in the toolbar. It shows the layout name, or **Unnamed** on a tab that has none.
2. Choose **Save layout**, or press ⌘S (Ctrl+S on Windows and Linux).
3. Type a name and click **Save**.

![The Save Layout sheet](/images/workspace/save-layout.png)

The name also becomes the tab's layout name. Once a layout is saved, ⌘S saves it again without asking.

## The layout menu

![The layout menu](/images/workspace/layout-menu.png)

- **Save layout** saves the current state.
- **Autosave** writes your changes to the layout shortly after you make them (about two seconds). It is off until the layout has a name. If a write fails, the menu says so, and you choose **Save layout** instead.
- **Make a copy** saves what you see now as a new layout.
- **Rename** changes the layout's name. Both are available once the tab has a saved layout.
- **Layouts** lists every saved layout. Click one to open it. The trash button on a row deletes it.

If you open another layout while this one has unsaved changes, a sheet asks **Save changes to “name”?** You can choose **Save**, **Cancel** or **Don’t Save**.

## What a layout stores

A layout keeps the timeframe, and for each chart the market, appearance, indicators, scripts, drawings and price scale mode. It also keeps the column arrangement, the chart sizes and the chart-linking switches.

The toolbar shows **(unsaved)** after the name when you change the timeframe, the charts on the tab, a chart's appearance or scale mode, the columns or chart sizes, or linking. Panning, zooming, replay and watchlist edits do not set it. **(unsaved)** does not show while Autosave is on, and an Autosave layout still saves drawing changes. [Synced drawings](/drawings/overview#sync-drawings-between-charts) are saved at once, with Autosave on or off, so they do not set it either.

Adding, changing or removing an indicator, a Pine script or a drawing that is not synced also shows **(unsaved)**, and DegenView asks before opening another layout. Resizing or folding an indicator pane does not.

## The empty tab page

A new tab shows **Start a new chart**: a search box and sections for **Suggestions**, **Favorites**, **Recent** and **Saved Layouts**. Click a card to add that market, or a saved layout to open it. **Favorites** and **Recent** show at most eight cards each.

The line across the top of the page moves. Click the pause button in the page's top right corner to stop it, and the play button to start it again. The app remembers your choice on this computer. Pausing uses much less CPU on a computer without graphics acceleration, such as many virtual machines.

## Pick a grid

**Chart grid** in the toolbar, right of the layout name, arranges the tab as 1 to 6 charts.

- The selected chart takes the first place. With 3 or 5 charts, the first column is wider.
- Missing charts are copies of the selected chart.
- If the tab has more charts than the grid holds, DegenView names the ones it would close and asks first. There is no Undo for a closed chart.

You can also copy or close single charts: right-click a plot and choose **Duplicate chart** or **Remove chart**, or point at a chart and click the ✕ in its top right corner. A copy keeps the drawings, indicators and scripts, but not the alerts.

## Arrange charts in columns

Charts sit in columns, two by default. Each new chart goes to the shorter column, and every column fills the full height.

1. Point at a chart and drag it by the grip in its top right corner.
2. Drop it between charts to reorder, or into another column to move it.
3. Drop it on the strip at the right edge to start a new column. The strip appears after a moment.

Columns have a minimum width, so a new column needs room.

To resize, drag the edge between two columns, or between two charts in a column. Double-click an edge to make the sizes even again.

See also [Linked charts](/charts/linked-charts) and [Chart settings and templates](/charts/settings-templates).
