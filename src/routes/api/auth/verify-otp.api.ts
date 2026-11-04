import { prisma } from "@/lib/db";
import { signToken } from "@/lib/auth";
import { serialize } from "@/lib/cookies";

  export const POST = async ({ request }: { request: Request }) => {
    try {
      const { email, otp } = await request.json();
      if (!email || !otp) return new Response(JSON.stringify({ message: "Missing fields" }), { status: 400 });

      const normalizedEmail = email.trim().toLowerCase();
      if (!normalizedEmail.endsWith("@gurupunvaanii.com")) {
        return new Response(
          JSON.stringify({ message: "Access restricted. Only @gurupunvaanii.com email addresses are authorized." }),
          { status: 400 }
        );
      }

      // Check if user is blocked in Sanity
      const { isUserBlocked } = await import("@/lib/sanity");
      const blocked = await isUserBlocked(normalizedEmail);
      if (blocked) {
        return new Response(
          JSON.stringify({ message: "Your account has been restricted by administrator." }),
          { status: 403 }
        );
      }

      const token = await prisma.verificationToken.findFirst({
        where: { email: normalizedEmail, otp: otp.trim() },
        orderBy: { createdAt: "desc" },
      });

      if (!token || token.expiresAt < new Date()) {
        return new Response(JSON.stringify({ message: "Invalid or expired OTP" }), { status: 400 });
      }

      let user = await prisma.user.findUnique({ where: { email: normalizedEmail } });
      if (!user) {
        // Auto-create user since registration form has been replaced by OTP-only flow
        const usernamePrefix = normalizedEmail.split("@")[0] || "User";
        const formattedName = usernamePrefix
          .replace(/[._-]/g, " ")
          .replace(/\b\w/g, (c: string) => c.toUpperCase());

        user = await prisma.user.create({
          data: {
            email: normalizedEmail,
            name: formattedName || "Guru Punvaanii Member",
            passwordHash: "otp_auth_no_password",
            emailVerified: true,
          },
        });
      } else {
        await prisma.user.update({
          where: { email: normalizedEmail },
          data: { emailVerified: true },
        });
      }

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
      
      const serialized = serialize("auth_token", authToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 3600, // 1 hour (3600 seconds)
        path: "/",
      });

      return new Response(JSON.stringify({ 
        success: true,
        user: { id: user.id, email: user.email, name: user.name },
        token: authToken,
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

