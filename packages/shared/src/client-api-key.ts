/** Header the SPA sends on fetch requests. */
export const clientApiKeyHeader = "x-byoq-client-key";

/**
 * Previous header name. The Worker still accepts it so an already-deployed
 * demo that was built with the old client can keep talking until it is rebuilt.
 * New clients send `clientApiKeyHeader` only.
 */
export const legacyClientApiKeyHeader = "x-26-client-key";

/** Query parameter for WebSocket upgrades and media asset URLs. */
export const clientApiKeyQueryParam = "clientKey";
