# Organizing drawings

The **Object tree** lists everything on a chart: its symbol, compared markets, indicators, scripts and drawings, topmost first. Use it to name drawings, put them in groups and change many at once.

::: info Newer builds
Groups, selecting several drawings, names, the toolbar button and the shortcut are not in the last release.
:::

![Drawings in nested groups in the Object tree](/images/charts/object-tree.png)

## Open it

- Click the layers button at the right end of the toolbar, or press ⌥O (Alt+O on Windows and Linux).
- Or right-click an empty part of the chart and choose **Object tree**.

The tree shows the chart you are working on and follows you to another one.

## Read a row

The icon says which tool drew it, so the row says what sets it apart: the name you gave it, else its text, else its prices. A vertical line shows its date and time (UTC, as on its axis). The filter field also finds drawings by tool name, such as "ray".

The buttons at the end of a row show or hide, lock and delete. A lock or a struck-out eye stays visible.

## Select several

| To | Do |
|---|---|
| Select one drawing | Click it |
| Add or remove one | ⌘-click (Ctrl-click) |
| Select a range | Click the first, then Shift-click the last |
| Select a whole group | Click the group |

A group moves or copies as a group only when you picked the group itself, by its row or by a Shift range over all of it. Drawings picked one by one are just drawings, even if they are everything in a group: dragging them away takes them out of it.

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

When you delete a group, several drawings, or all drawings (**Remove N drawings** in the chart's menu), and some are locked, DegenView asks whether to remove those too:

- **Yes, remove them** deletes everything.
- **No, keep them** deletes only the unlocked drawings.
- Closing the question deletes nothing.

**Don't show again** remembers your answer, and DegenView stops asking. A locked drawing you select on its own is never deleted: unlock it first. ⌘Z (Ctrl+Z) brings deleted drawings back.

## Name a drawing

Right-click it and choose **Rename**. Clearing the name goes back to its text or prices.

## From TradingView

**Import from TradingView** (in the layout menu and on a new tab) brings over the groups in TradingView's Object tree, nested as they were, and the names you gave drawings. TradingView must have shown the layout on this computer recently.

## On other computers

With [iCloud Sync](/settings/icloud-sync), a drawing changed on two computers keeps both changes when they touched different things: say, moved on one and renamed on the other. Where both changed the same thing, the later change wins.

A computer running an older version keeps named or grouped drawings but does not draw them until it is updated.
