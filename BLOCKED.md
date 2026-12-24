# BLOCKED — what I need from Evan

- [ ] 🟡 **Merge this repo's "live" PR, then enki#92 (the evanappel.me card).** https://github.com/EvanWAppel/enki/pull/92 is a draft only because the site wasn't live; it is now. Mark it ready for review and merge it after the power-mix PR that codifies the domain.
- [ ] 🟡 **Web Analytics (T-15b).** Open https://dash.cloudflare.com/?to=/:account/web-analytics → if `evanappel.me` already uses automatic setup, nothing to do (it covers every proxied subdomain); otherwise **Add a site** → `power-mix.evanappel.me` → automatic setup. The CSP in `site/_headers` already allows the beacon. Claude can confirm it's injected with curl afterwards.
