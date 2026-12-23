# Portable backup

Use a portable backup to move your workspace and settings between desktop installations of DegenView. The backup is a single encrypted `.dgvbackup` file. Restoring it replaces the destination’s portable settings and content, including collections that are empty in the backup.

![The Portable backup window with Export backup and Restore backup buttons](/images/settings/portable-backup.png)

## Export a backup

1. Open **Settings** → **Storage** → **Open backup tools…**.
2. Select **Export backup…**. Enter a unique passphrase of at least 16 characters, then enter it again. Keep it somewhere safe. DegenView cannot recover it for you.
3. Choose where to save the encrypted file. Transfer it to the other installation.

The backup includes watchlists and favorites, saved layouts, open tabs, unsaved layout edits, drawings and images, chart and drawing templates, Pine scripts with drafts and revisions, custom editor themes, and portable preferences such as language and chart time zone. Script text and drafts can contain private information.

## Restore a backup

1. On the destination, finish any pending iCloud uploads, then turn off **iCloud Sync** if it is enabled.
2. Open **Settings** → **Storage** → **Open backup tools…**. Select **Restore backup…**, choose the file, and enter its passphrase.
3. Select **Review backup**. Compare the backup’s creation time and collection counts with what is on this device. The review also lists market providers that are missing credentials. Those markets will stay in their tabs and watchlists.
4. Select **Replace and restart** to open DegenView with the restored workspace.

DegenView saves an encrypted copy of the destination’s current portable settings before replacing them. The review shows where that file will be saved. To undo the restore, open that file through **Restore backup…** and use the same passphrase.

Credentials, broker connections, webhook endpoints, permissions, proxy settings, iCloud Sync state, portfolios, paper accounts, orders, alerts, window positions, and caches remain on their own installations. A restore stops if it would make an existing Pine alert follow a different chart or script, or a portfolio card use a different ledger.
