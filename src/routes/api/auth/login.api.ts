import { prisma } from "@/lib/db";
import * as bcrypt from "bcryptjs";
import { signToken } from "@/lib/auth";
import { serialize } from "@/lib/cookies";

  export const POST = async ({ request }: { request: Request }) => {
    try {
      const body = await request.json();
      const { email, password } = body;

      if (!email || !password) {
        return new Response(JSON.stringify({ message: "Missing fields" }), { status: 400 });
      }

      // Check if user is blocked in Sanity
      const { isUserBlocked } = await import("@/lib/sanity");
      const blocked = await isUserBlocked(email);
      if (blocked) {
        return new Response(
          JSON.stringify({ message: "Your account has been restricted by administrator." }),
          { status: 403 }
        );
      }

      const user = await prisma.user.findUnique({ where: { email } });
      if (!user) {
        return new Response(JSON.stringify({ message: "Invalid credentials" }), { status: 400 });
      }

      const valid = await bcrypt.compare(password, user.passwordHash);
      if (!valid) {
        return new Response(JSON.stringify({ message: "Invalid credentials" }), { status: 400 });
      }

      if (!user.emailVerified) {
        return new Response(JSON.stringify({ requiresVerification: true, message: "Email not verified" }), { status: 403 });
      }

      const session = await prisma.session.create({
        data: {
          userId: user.id,
          ipAddress: request.headers.get("x-forwarded-for") || "",
          userAgent: request.headers.get("user-agent") || "",
        },
      });

      const token = signToken({ userId: user.id, sessionId: session.id });
      
      const serialized = serialize("auth_token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 3600, // 1 hour (3600 seconds)
        path: "/",
      });

      return new Response(JSON.stringify({ 
        user: { id: user.id, email: user.email, name: user.name },
        token,
        expiresIn: 3600
      }), {
        status: 200,
        headers: { "Set-Cookie": serialized },
      });
    } catch (err) {
      console.error(err);
      return new Response(JSON.stringify({ message: "Internal server error" }), { status: 500 });
    }
  };

