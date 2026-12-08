import { adminSessionSchema, clientApiKeyHeader } from "@byoq/shared";
import { presentBinding } from "../auth/bindings.ts";
import { authFailure } from "../auth/http.ts";
import { administratorForRequest } from "../auth/routes.ts";
import { validLocalAdminProof } from "./local-auth-proof.ts";
import {
  readCredentialCookie,
  sameOriginRejection,
  sameOriginReadRejection,
} from "../credentials/cookies.ts";
import { demoLockedMessage, isPublicLiveDemo } from "./limits.ts";

/**
 * Local development asks the existing session route, which Node answers
 * because PGlite cannot open inside the Worker. Staging and production use
 * the in-Worker session check and do not loop back to themselves.
 * A guest cannot grant this by setting a header.
 */
export async function rejectUnlessRoomCreator(
  request: Request,
  env: Env,
): Promise<Response | undefined> {
  if (
    request.method === "GET"
      ? sameOriginReadRejection(request)
      : sameOriginRejection(request)
  ) {
    return authFailure("forbidden", 403);
  }
  if (isPublicLiveDemo(env.APP_ENV)) {
    return rejectUnlessDemoHost(request);
  }
  if (env.APP_ENV === "local") {
    if (env.LOCAL_ADMIN_PROOF_KEY)
      return validLocalAdminProof(env.LOCAL_ADMIN_PROOF_KEY, request, Date.now())
        ? undefined
        : authFailure("unauthenticated", 401);
    return localAdministrator(request, env);
  }
  const admin = await administratorForRequest(env, request);
  if (admin instanceof Response) {
    return admin;
  }
  return undefined;
}

/**
 * Public demo: the person who created a room (control cookie) can run that
 * room. Catalogue, sample rooms, developer tools and the all-rooms list stay
 * closed so the workers.dev deployment cannot be used as an editor.
 */
export function demoHostPathAllowed(pathname: string): boolean {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/api/admin/rooms/current") return true;
  if (path === "/api/admin/rooms") return false;
  if (/^\/api\/admin\/rooms\/[^/]+\/resume$/i.test(path)) return false;
  if (/^\/api\/admin\/rooms\/[^/]+\/(developer|rehearsal)/i.test(path)) return false;
  return /^\/api\/admin\/rooms\/[^/]+/i.test(path);
}

function rejectUnlessDemoHost(request: Request): Response | undefined {
  const pathname = new URL(request.url).pathname;
  if (!demoHostPathAllowed(pathname)) {
    return Response.json(
      { error: "forbidden", message: demoLockedMessage },
      { status: 403, headers: { "cache-control": "no-store" } },
    );
  }
  if (!readCredentialCookie(request.headers.get("cookie") ?? undefined, "control")) {
    return authFailure("unauthenticated", 401);
  }
  return undefined;
}

async function localAdministrator(
  request: Request,
  env: Env,
): Promise<Response | undefined> {
  const headers = new Headers({ cookie: request.headers.get("cookie") ?? "" });
  const clientApiKey = presentBinding(env.CLIENT_API_KEY);
  if (clientApiKey) {
    headers.set(clientApiKeyHeader, clientApiKey);
  }
  let response: Response;
  try {
    response = await fetch(new URL("/api/admin/session", request.url), {
      headers,
    });
  } catch {
    return authFailure("unauthenticated", 401);
  }
  if (response.status === 503) {
    return authFailure("misconfigured", 503);
  }
  if (!response.ok) {
    return authFailure("unauthenticated", 401);
  }
  let body: unknown;
  try {
    body = await response.json();
  } catch {
    return authFailure("unauthenticated", 401);
  }
  const session = adminSessionSchema.safeParse(body);
  if (!session.success || !session.data.signedIn) {
    return authFailure("unauthenticated", 401);
  }
  return undefined;
}
