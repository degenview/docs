# Send data from your programs

A script or bot on the same computer can send values to DegenView, which charts them as `CUSTOM:NAME` symbols like [any other data of yours](/markets/your-own-data).

For MetaTrader 5 you need no program of your own: see [MetaTrader 5 prices](/markets/metatrader).

## Set it up

1. **Settings ▸ Custom Sources ▸ Add a source ▸ Add a push source…**
2. Name it and choose what it may do. Adding symbols is on; removing symbols and history is off.
3. Copy the token. DegenView keeps no copy: if you lose it, use **More ▸ New token…**.

![Setting up a push source](/images/markets/own-data-push.png)

DegenView listens on `http://127.0.0.1:8766` while the app is open and a push source is enabled. Other computers cannot reach it. Keep the token out of your code and out of version control.

## Send a value

Create a symbol once, then send it values:

```bash
curl -X PUT http://127.0.0.1:8766/v1/symbols/BTC_SENTIMENT \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"kind":"values","fields":["value"],"name":"Bitcoin sentiment"}'
```

```bash
curl -X POST http://127.0.0.1:8766/v1/observations \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"symbol":"BTC_SENTIMENT","time":"2026-03-01T12:00:00Z","value":0.82}'
```

`CUSTOM:BTC_SENTIMENT` is now in symbol search, and a chart of it updates as values arrive.

![A chart of a pushed price, marked Stale because nothing new has arrived](/images/markets/own-data-chart.png)

The **Stale** mark appears on a symbol that says how often new values are due (`stale_after_secs`) and has none.

## From Python

Standard library only:

```python
import json, os, time, urllib.error, urllib.request

URL = "http://127.0.0.1:8766"
TOKEN = os.environ["DEGENVIEW_TOKEN"]


def call(method, path, body=None):
    request = urllib.request.Request(
        URL + path,
        data=None if body is None else json.dumps(body).encode(),
        method=method,
        headers={"Authorization": f"Bearer {TOKEN}", "Content-Type": "application/json"},
    )
    while True:
        try:
            with urllib.request.urlopen(request, timeout=30) as answer:
                return json.load(answer)
        except urllib.error.HTTPError as error:
            if error.code != 429:
                raise RuntimeError(error.read().decode()) from None
            time.sleep(int(error.headers.get("Retry-After", 1)))


call("PUT", "/v1/symbols/BTC_SENTIMENT", {"kind": "values", "fields": ["value"]})
call("POST", "/v1/observations", {
    "symbol": "BTC_SENTIMENT",
    "time": int(time.time() * 1000),
    "value": 0.82,
})
```

## Show a trading bot's work

The bot reports its equity and its fills, which you chart beside the market it trades. DegenView never trades on them. Uses `call` from above:

```python
call("PUT", "/v1/symbols/BOT_EQUITY", {
    "kind": "values", "fields": ["equity"], "currency": "USD", "stale_after_secs": 300,
})
call("PUT", "/v1/symbols/BOT_FILLS", {"kind": "trades", "currency": "USD"})


def on_fill(fill):
    # The exchange's trade id as the key: sending the same fill twice stores it once.
    call("POST", "/v1/observations", {
        "symbol": "BOT_FILLS", "time": fill.time_ms, "key": fill.id,
        "price": fill.price, "size": fill.quantity,
    })


def every_minute(account):
    call("POST", "/v1/observations", {
        "symbol": "BOT_EQUITY", "time": int(time.time() * 1000), "value": account.equity,
    })
```

If DegenView is closed the connection is refused. A bot that must not lose data keeps what it could not send and sends it again later: repeats change nothing.

## What to send

A new symbol needs a `kind`. Candles also need `resolution` (`1m`, `1h`, `1D`, …) and values need `fields`.

| `kind` | Each observation |
| --- | --- |
| `candles` | `open`, `high`, `low`, `close`, optional `volume` |
| `trades` | `price`, optional `size` |
| `ticks` | `price` |
| `quotes` | `bid` and/or `ask`, optional `bid_size`, `ask_size` |
| `values` | `value` (one field) or `values: {"FIELD": 1.5}` |

- `time` is Unix **milliseconds** or ISO 8601 text.
- Send up to 10,000 observations under `observations` in one request. A request is taken whole or not at all.
- Sending the same time (and `key`) again corrects the value.

## All requests

| Request | Does |
| --- | --- |
| `GET /v1/health` | Is DegenView listening? |
| `GET /v1/schema` | JSON Schemas of the request bodies |
| `GET /v1/symbols`, `GET /v1/symbols/{code}` | Your symbols and their descriptions |
| `PUT /v1/symbols/{code}` | Adds a symbol or changes its description (keeping data for fewer days needs the remove permission) |
| `DELETE /v1/symbols/{code}` | Removes it and its data (needs the remove permission) |
| `GET /v1/symbols/{code}/availability` | How much it holds, first and last time |
| `POST /v1/observations` | Adds and corrects observations |
| `PUT` or `DELETE /v1/symbols/{code}/history?from=&until=` | Replaces or removes a stretch of history (needs the remove permission) |
| `GET /v1/status`, `GET /v1/diagnostics` | Counts and the last refused requests |

## Errors and limits

An error answers with a stable `code` and a readable `message`:

```json
{ "error": { "code": "invalid_observation", "message": "…",
             "details": [ { "index": 1, "message": "close is missing" } ] } }
```

Limits for each source: 100 requests a second (bursts of 200), 4 MiB or 10,000 observations a request, 500 symbols. On `429` wait the `Retry-After` seconds.
