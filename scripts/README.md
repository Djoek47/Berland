`public/js/email-wallet.js` is built from `email-wallet.src.mjs` with Coinbase's `@coinbase/cdp-core` 0.0.137, so the site needs no bundler:

    npm install --no-save @coinbase/cdp-core@0.0.137 esbuild
    echo 'export default {}; export const useSyncExternalStore = 0, useCallback = 0, useDebugValue = 0' > /tmp/noreact.mjs
    npx esbuild scripts/email-wallet.src.mjs --bundle --minify --format=esm --platform=browser --target=es2022 --alias:react=/tmp/noreact.mjs --define:process.env.NODE_ENV='"production"' --legal-comments=none --outfile=public/js/email-wallet.js
