import { createAPIFileRoute } from "@tanstack/react-start/api";
import { prisma } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import cookie from "cookie";

export const APIRoute = createAPIFileRoute("/api/auth/me")({
  GET: async ({ request }) => {
    try {
      const cookies = cookie.parse(request.headers.get("cookie") || "");
      const token = cookies.auth_token;

      if (!token) {
        return new Response(JSON.stringify({ user: null }), { status: 401 });
      }

      const payload = verifyToken(token) as any;
      if (!payload || !payload.userId) {
        return new Response(JSON.stringify({ user: null }), { status: 401 });
      }

      const user = await prisma.user.findUnique({
        where: { id: payload.userId },
        select: { id: true, name: true, email: true, emailVerified: true },
      });

      if (!user) {
        return new Response(JSON.stringify({ user: null }), { status: 401 });
      }

      // Update session lastActivityAt
      if (payload.sessionId) {
        await prisma.session.update({
          where: { id: payload.sessionId },
          data: { lastActivityAt: new Date() },
        }).catch(() => {});
      }

      return new Response(JSON.stringify({ user }), { status: 200 });
    } catch (err) {
      return new Response(JSON.stringify({ user: null }), { status: 500 });
    }
  },
});
