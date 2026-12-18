/// <reference types="astro/client" />
interface Window { pageReady?: Promise<void>; showLoader?: () => () => Promise<void> }
interface ImportMetaEnv { readonly SANITY_PROJECT_ID?: string; readonly SANITY_DATASET?: string }
