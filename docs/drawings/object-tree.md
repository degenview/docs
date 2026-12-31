# Organizing drawings

The **Object tree** lists everything on a chart: its symbol, compared markets, indicators, scripts and drawings, topmost first. Use it to name drawings, put them in groups and change many at once.

![Drawings in nested groups in the Object tree](/images/charts/object-tree.png)

## Open it

- Click the layers button at the right end of the toolbar, or press ⌥O (Alt+O on Windows and Linux).
- Or right-click an empty part of the chart and choose **Object tree**.

The tree shows the chart you are working on and follows you to another one.

## Read a row

The icon says which tool drew it, so the row says what sets it apart: the name you gave it, else its text, else its prices. A vertical line shows its date and time (UTC, as on its axis). The filter field also finds drawings by tool name, such as "ray".

Point at a row for its buttons: **Settings**, **Hide** or **Show**, **Lock** (drawings and groups) and **Delete**. A lock or a struck-out eye stays visible.

**Settings**, or a double-click, opens what you set up for that row: a drawing's own settings, a script's inputs and style, the built-in indicators, or a compared market. Groups and the chart's symbol have none, and a locked drawing has to be unlocked first.

## Select several

| To | Do |
|---|---|
| Select one drawing | Click it |
| Add or remove one | ⌘-click (Ctrl-click) |
| Select a range | Click the first, then Shift-click the last |
| Select a whole group | Click the group |

Right-click the selection for **Create a group of drawings**, **Duplicate**, **Copy**, **Lock**, **Hide** and **Delete**. Delete and Backspace work too. If some of the drawings are locked, DegenView asks about them (see [Deleting locked drawings](#deleting-locked-drawings)).

![The menu for several selected drawings](/images/drawings/object-tree-menu.png){width=320}

## Group drawings

1. Select the drawings, or groups, that belong together.
2. Click the folder button at the top of the tree.
3. Double-click the new group to give it a name.

Groups can hold other groups. They are listed folded: click the arrow beside a group to open it. A group you just made is already open.

![A selected group, highlighted on the chart](/images/drawings/object-tree-groups.png)

| To | Do |
|---|---|
| Put something in a group | Drag it onto the group's name |
| Take it out | Drag it between rows outside the group |
| Move several together | Drag one of the selected rows |
| Fold or unfold | Click the arrow beside the group |
| Hide or lock everything in it | Use the group's eye or lock |
| Rename | Double-click it |
| Delete it with its drawings | Use its trash button |

A group with nothing left in it disappears. ⌘Z (Ctrl+Z) undoes any of these changes.

## Deleting locked drawings

When you delete a group, or several drawings, and some are locked, DegenView asks whether to remove those too:

- **Yes, remove them** deletes everything.
- **No, keep them** deletes only the unlocked drawings.
- Closing the question deletes nothing.

**Don't show again** remembers your answer, and DegenView stops asking. A single locked drawing is never deleted on its own: unlock it first. ⌘Z (Ctrl+Z) brings deleted drawings back.

## Name a drawing

Right-click it and choose **Rename**. Clearing the name goes back to its text or prices.

## From TradingView

**Import from TradingView** (in the layout menu and on a new tab, and as the last step of the [Setup Assistant](/getting-started/setup-assistant)) brings over the groups in TradingView's Object tree, nested as they were, and the names you gave drawings. TradingView must have shown the layout on this computer recently.

## On other computers
