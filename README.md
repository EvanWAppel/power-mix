# power-mix

US power mix explorer: drag sources on a radar chart of 2025 US generation and see power, running cost, build cost and land use change

## Run it

The page is plain ES modules, so it needs a web server; opening `site/index.html` from disk
leaves it blank (browsers block module imports from `file://`).

```
npm run dev      # wrangler dev: site/ with Cloudflare's asset handling, http://localhost:8787
npm run check    # lint, typecheck, tests
```
