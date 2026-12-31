# Set up Doji

Doji needs an AI to answer it. Pick one of two: your Claude subscription, or an API key from a provider. You can switch at any time, and the choice applies to Doji everywhere, including the Pine Editor.

![The AI Assistant settings page](/images/settings/ai.png)

## Use your Claude subscription

If you have a personal Claude Pro or Max plan, Doji can answer through [Claude Code](https://code.claude.com/docs/en/setup), Anthropic's own program, on your computer. No API key is needed. This is available on macOS and Linux, but not on Windows or in the Flatpak.

1. Install Claude Code, or update it with `claude update`.
2. In a terminal, run `claude auth login` and sign in with your Claude account.
3. In DegenView, open **Settings ▸ AI Assistant** and turn on **Use my Claude subscription**.

**Check Claude Code** looks again and tells you what it found:

| It says | What to do |
| --- | --- |
| **Signed in** | Nothing. You are ready. |
| **Not installed** | Install Claude Code, then check again. |
| **Not signed in** | Run `claude auth login`, then check again. |
| **Needs an update** | Run `claude update`, then check again. |
| **Not your subscription** | Claude Code would not answer straight through a personal Pro or Max plan: it uses a cloud provider, a gateway, an API key, or a Team or Enterprise account. Remove that setup, run `claude auth login` with your personal Claude account, then check again. |

DegenView never sees or keeps your Claude sign-in. Anthropic decides what a subscription may be used for. If in doubt, use an API key instead.

## Use an API key

1. Open **Settings ▸ AI Assistant** and leave **Use my Claude subscription** off.
2. Choose a provider: **OpenAI**, **Anthropic**, **Google Gemini**, **DeepSeek**, **xAI Grok**, **Mistral**, **Groq**, **OpenRouter**, **OpenCode** or **OpenAI-compatible** (your own server, for example Ollama or LM Studio).
3. Paste your **API Key**. **Get API Key** opens the provider's page for making one. It is saved as you enter it.
4. Pick a **Model** from the list your key gives. You can also type a name.

For an **OpenAI-compatible** server, also enter its **Server Base URL**. It can start with `https://`, or with `http://` for a server on your own computer or local network: use its IP address (for example `http://192.168.1.6:8080/v1`) or a `.local` name. Over `http://`, your key and messages are not encrypted on that network. A key is optional there.

**OpenCode** is [OpenCode Go](https://opencode.ai/docs/go/), a subscription that gives you models from many makers with one key. Paste a key from your OpenCode workspace. The workspace's privacy settings can block some models. Doji then shows OpenCode's message, which says what to turn on.

On macOS the key goes to the Keychain, on Linux to the system's secret service, and on Windows to Windows Credential Manager. **Remove Key** deletes it.

Only OpenAI, Anthropic, Google Gemini and xAI Grok are sent chart pictures. With the others, Doji works from the numbers.

## Switch from the chat

The line under Doji's title shows who is answering. Click it to choose **API key** or **Claude Code**, and with Claude Code, the model: **Default model**, **Sonnet**, **Opus** or **Haiku**. With an API key, **Change model in Settings…** takes you to the settings page.

![The menu under Doji's title, with the source and the Claude model](/images/doji/engine-menu.png)

## Privacy and cost

- Your messages, and what Doji reads to answer them (prices, drawings, scripts and chart pictures), are sent to the provider you chose, or to Anthropic through Claude Code. DegenView runs no server in between.
- With an API key you pay the provider for every request, or, with OpenCode Go, use up your plan's allowance. One question can take several calls to the model, so long chats cost more.
- With a subscription, questions count toward your plan's limits.
