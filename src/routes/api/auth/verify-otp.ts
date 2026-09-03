import { createAPIFileRoute } from "@tanstack/react-start/api";
import { prisma } from "@/lib/db";
import { signToken } from "@/lib/auth";
import cookie from "cookie";

export const APIRoute = createAPIFileRoute("/api/auth/verify-otp")({
  POST: async ({ request }) => {
    try {
      const { email, otp } = await request.json();
      if (!email || !otp) return new Response(JSON.stringify({ message: "Missing fields" }), { status: 400 });

      const token = await prisma.verificationToken.findFirst({
        where: { email, otp },
        orderBy: { createdAt: "desc" },
      });

      if (!token || token.expiresAt < new Date()) {
        return new Response(JSON.stringify({ message: "Invalid or expired OTP" }), { status: 400 });
      }

      const user = await prisma.user.findUnique({ where: { email } });
      if (!user) return new Response(JSON.stringify({ message: "User not found" }), { status: 404 });

      await prisma.user.update({
        where: { email },
        data: { emailVerified: true },
      });

      // Delete used OTP
      await prisma.verificationToken.delete({ where: { id: token.id } });

      const session = await prisma.session.create({
        data: {
          userId: user.id,
          ipAddress: request.headers.get("x-forwarded-for") || "",
          userAgent: request.headers.get("user-agent") || "",
        },
      });

      const authToken = signToken({ userId: user.id, sessionId: session.id });
      
      const serialized = cookie.serialize("auth_token", authToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 60 * 24 * 30,
        path: "/",
      });

      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { "Set-Cookie": serialized },
      });
    } catch (err) {
      console.error(err);
      return new Response(JSON.stringify({ message: "Internal server error" }), { status: 500 });
    }
  },
});
