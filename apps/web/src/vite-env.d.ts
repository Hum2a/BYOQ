/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CLIENT_API_KEY?: string;
  readonly VITE_CLIENT_API_KEY_STAGING?: string;
  readonly VITE_CLIENT_API_KEY_PRODUCTION?: string;
  /** Worker APP_ENV this client was built for (`local`, `staging`, `production`, `demo`). */
  readonly VITE_APP_ENV?: string;
  /** Short commit id baked in at build time, so a report can be tied to a deploy. */
  readonly VITE_BUILD_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
