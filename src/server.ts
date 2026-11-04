import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

import { POST as registerPost } from "./routes/api/auth/register.api";
import { POST as loginPost } from "./routes/api/auth/login.api";
import { POST as logoutPost } from "./routes/api/auth/logout.api";
import { POST as sendOtpPost } from "./routes/api/auth/send-otp.api";
import { POST as verifyOtpPost } from "./routes/api/auth/verify-otp.api";
import { GET as meGet } from "./routes/api/auth/me.api";

const apiRoutes: Record<string, any> = {
  "/api/auth/register": { POST: registerPost },
  "/api/auth/login": { POST: loginPost },
  "/api/auth/logout": { POST: logoutPost },
  "/api/auth/send-otp": { POST: sendOtpPost },
  "/api/auth/verify-otp": { POST: verifyOtpPost },
  "/api/auth/me": { GET: meGet },
};

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const url = new URL(request.url);
      if (url.pathname.startsWith('/api/')) {
         const route = apiRoutes[url.pathname];
         if (route && route[request.method]) {
            return await route[request.method]({ request });
         }
         return new Response(JSON.stringify({ message: "API Route Not Found" }), { status: 404 });
      }

      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};

