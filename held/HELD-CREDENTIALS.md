# The ten entries that need a credential or a service

These are not in the live index. Each is built, version-bumped (all 1.0.2), and signed into `index-held10.json`, and each pack is in `held-packs/`. The card text carries the requirement in three places, because that is where a person meets it:

- `summary` and `summary_ar`: the line the add-on row shows before installing. "… Needs a Brave Search API key (BRAVE_API_KEY). It does not start without one."
- `description` and `description_ar`: the same sentence at the end of the longer text.
- `needs_ar`: the field the catalogue schema defines for it, kept for a build that renders it as its own line.

## The ten

| id | what the card now says it needs |
|---|---|
| brave-search | a Brave Search API key (BRAVE_API_KEY) |
| docker-mcp | a running Docker daemon |
| gmail | a Google OAuth client and a one-time sign-in |
| google-calendar | gcp-oauth.keys.json and a one-time sign-in |
| google-drive | a Google OAuth sign-in, run once with `auth` |
| sentry | `sentry auth login` first |
| sheets | Google service credentials |
| slack | SLACK_BOT_TOKEN and SLACK_TEAM_ID |
| whatsapp | a paired WhatsApp session |
| telegram-mtproto | TELEGRAM_API_ID, TELEGRAM_API_HASH and a saved session; a bot token does not work with it |

## How one comes back

1. Prove it on the shipped binary the way every live entry was proved: fresh config, install from a local signed index, every permission granted, one real turn, and the tool list the model received.
2. Merge its entry into the live index, re-sign, publish `addons/index.json` and `addons/index.json.sig`, upload its pack to `addons/dl/`.
3. Check the served bytes: sha256, signature, entry count, and one install from the live index.

`index-held10.json` sha256 `258d98ce561dea5924184ddcc91691e9fa51290a740702c84aad9eadb592ba8d`; it verifies against the same public key as the live index.
