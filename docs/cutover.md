# Moving the sites to sabha.co

The app already runs on sabha.co, and the code names `sabha.co` as the sites' host. These steps put the sites there. Until they're done, `/` on sabha.co goes to sign-in, and `/docs`, `/terms`, `/privacy` and the other marketing pages are not found. The blog already serves both hosts, and its admin passkeys are bound to sabha.co, so it needs no passkey step.

## The switch

1. In the zone's URL Rewrite Rules, change the landing rule's host from `next.sabha.co` to `sabha.co`. It clears the query string on bare `/` so the marketing Worker gets `/?utm_source=…`, which no route can match.
2. Deploy `marketing`, `docs` and `blog` from the Deploy workflow. Each one smoke-checks its paths on sabha.co.
3. Check by hand:
   - signed out, `https://sabha.co/` shows the landing page; signed in, it opens your workspace;
   - the Terms and Privacy Policy links on `https://sabha.co/registration/new` open;
   - the blog admin at `https://sabha.co/_emdash/admin` takes your passkey.

## After the switch

1. Redirect `next.sabha.co/*` to `https://sabha.co/${1}` at the zone (Single Redirect, 301, query string kept), once nothing needs `next.sabha.co` any more.
2. Remove the `next.sabha.co` routes left on the zone (Workers Routes in the dashboard; a deploy adds routes but doesn't delete old ones), and drop `EMDASH_ALLOWED_ORIGINS` from the blog.

## Rolling back

Point the routes back by redeploying the previous commit from the Deploy workflow, and restore the rewrite rule's host. Each Worker also keeps its earlier versions: `wrangler rollback` from the app's directory.
