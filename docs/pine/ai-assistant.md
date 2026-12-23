# Doji in Pine Studio

[Doji](/doji/overview), the AI assistant, has a panel in Pine Studio. Describe what you want in plain words, and it reads your script, tests its changes and proposes edits. It uses the same Claude subscription or API key as the rest of Doji, so [set that up](/doji/setup) first.

## Use it

Click the Doji button at the top right of Pine Studio, or press ⌘J (Ctrl+J on Windows and Linux). A panel opens under the editor. Each script has its own conversation, kept on this computer and never synced. Press Enter to send, or Shift+Enter for a new line.

![Doji's panel with a question, an answer and the Ask, Plan and Edit switch](/images/pine/ai-chat.png)

The assistant writes in your script's [Pine version](/pine/language#versions). To move a script to version 6, use [Convert to v6](/pine/writing-scripts#convert-a-version-5-script-to-version-6) or ask for it.

Choose a mode before you send:

| Mode | What it does |
| --- | --- |
| **Ask** | Answers questions. It can read, compile and profile your script, but never edits it. |
| **Plan** | Looks at the script and proposes a plan of up to 12 steps. Nothing changes yet. **Approve and implement** switches to Edit and makes a proposal you review. Or choose **Revise** or **Discard**. |
| **Edit** | Proposes changes to the script. |

![A plan with Approve and implement, Revise and Discard](/images/pine/ai-plan.png)

## Review changes

Doji works on a private copy of your script, not on the editor. In **Edit** mode it ends with a card that lists what changed and whether the result compiles. Click **Review changes** to see a diff and tick the changes you want. Then click **Apply all** (**Apply anyway** if the result has compile errors). Applying is one undo step, and it is refused if you changed the editor in the meantime. **Discard** throws the proposal away.

![A change proposal with Review changes, Apply all and Discard](/images/pine/ai-proposal.png)

The **Manual** / **Auto** button next to the mode applies only to **Edit**. **Manual** is the default and waits for you. **Auto** applies a clean result at once: it finished, it compiles, and you did not touch the editor. The setting stays on this computer.

## What is sent

- When you send a message, the open script and your message go to your provider, or to Anthropic through Claude Code. DegenView runs no server in between.
- Doji can compile and profile your script as it works, and it reads what those tools report back.
- One request can take up to 12 calls to the model, so long conversations cost more.

Use the trash button in the panel header to start a conversation over, or **Clear saved conversations** in **Settings ▸ AI Assistant** to clear all of them.
