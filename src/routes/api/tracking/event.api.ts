import { createAPIFileRoute } from "@tanstack/react-start/api";
import { prisma } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import { parse } from "@/lib/cookies";

export const POST = async ({ request }: { request: Request }) => {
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

    if (userId && sessionId) {
      try {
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
      } catch (dbErr) {
        // Silently continue if database tracking is disabled or unavailable
      }
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }
};

