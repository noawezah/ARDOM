# ARDOM · WordPress

The root Vercel configuration serves the WordPress export in `wordpress/vercel/public`. No application build is needed. Use `node wordpress/preview.cjs` to preview on http://127.0.0.1:3086.

See the [WordPress guide](wordpress/README.md) for installing the editable theme and refreshing the static export. The dashboard runs on the WordPress host. The original Next.js source is preserved in `migration/` for rebuilding the initial theme content.
