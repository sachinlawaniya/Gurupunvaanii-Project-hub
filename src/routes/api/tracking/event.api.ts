import { createAPIFileRoute } from "@tanstack/react-start/api";
import { prisma } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import { parse } from "@/lib/cookies";

export const APIRoute = createAPIFileRoute("/api/tracking/event")({
  POST: async ({ request }) => {
    try {
      const cookies = parse(request.headers.get("cookie") || "");
      const token = cookies.auth_token;
      let userId: string | undefined;
      let sessionId: string | undefined;

      if (token) {
        const payload = verifyToken(token) as any;
        if (payload) {
          userId = payload.userId;
          sessionId = payload.sessionId;
        }
      }

      // We only track authenticated users as per requirements 
      // (or at least we need a session. We'll skip if no session for now)
      if (!userId || !sessionId) {
        return new Response(JSON.stringify({ success: false, message: "Unauthenticated" }), { status: 401 });
      }

      const body = await request.json();
      const { eventType, page, projectId, tab, metadata } = body;

      await prisma.activity.create({
        data: {
          userId,
          sessionId,
          eventType: eventType || "unknown",
          page,
          projectId,
          tab,
          metadata,
          ipAddress: request.headers.get("x-forwarded-for") || "",
        },
      });

      return new Response(JSON.stringify({ success: true }), { status: 200 });
    } catch (err) {
      console.error(err);
      return new Response(JSON.stringify({ success: false }), { status: 500 });
    }
  },
});

