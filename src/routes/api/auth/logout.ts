import { createAPIFileRoute } from "@tanstack/react-start/api";
import cookie from "cookie";
import { verifyToken } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const APIRoute = createAPIFileRoute("/api/auth/logout")({
  POST: async ({ request }) => {
    try {
      const cookies = cookie.parse(request.headers.get("cookie") || "");
      const token = cookies.auth_token;

      if (token) {
        const payload = verifyToken(token) as any;
        if (payload && payload.sessionId) {
          await prisma.session.update({
            where: { id: payload.sessionId },
            data: { endedAt: new Date() },
          }).catch(() => {});
        }
      }

      const serialized = cookie.serialize("auth_token", "", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        expires: new Date(0),
        path: "/",
      });

      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { "Set-Cookie": serialized },
      });
    } catch (err) {
      return new Response(JSON.stringify({ success: false }), { status: 500 });
    }
  },
});
