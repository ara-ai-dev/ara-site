# Held add-ons: the ten that need someone's own account

These are finished add-ons that are deliberately **not** in the live index. Each one
needs a credential the person must supply - an API key, an OAuth client, a bot token or
a saved session - and none of them has been proved against a real account yet. The
store's rule is that a row goes up only when it has been run: installed in a fresh
config, every permission granted, one real turn, and the tool list the model received.
These ten have not had that, so they stay here.

Nothing in this directory is served. `index-held10.json` is a catalogue file shaped
exactly like the live one, signed with the same key, and it exists so that the ten can
be checked together (`ARA_ADDONS_INDEX=<url> ara addons list`). The `artifacts` URLs in
it point at `addons/dl/` on the site, where the packs will go **only if and when** the
entry is published; today they answer 404, and that is correct.

- `index-held10.json` - the ten entries, versions 1.0.2, signed by `index-held10.json.sig`
- `packs/` - one tarball per entry, each holding `addon.json` and `plugin.json`
- `HELD-CREDENTIALS.md` - what each one needs, and what was and was not proved

Telegram appears here as `telegram-mtproto` (the MTProto tool that signs in as you). The
live catalogue's `telegram` is a different thing: the Bot API service. Two things do not
share an id.
