import { createAPIFileRoute } from "@tanstack/react-start/api";
import { prisma } from "@/lib/db";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const APIRoute = createAPIFileRoute("/api/auth/send-otp")({
  POST: async ({ request }) => {
    try {
      const { email } = await request.json();
      if (!email) return new Response(JSON.stringify({ message: "Email required" }), { status: 400 });

      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

      await prisma.verificationToken.create({
        data: {
          email,
          otp,
          expiresAt,
        },
      });

      // Send email
      if (process.env.RESEND_API_KEY) {
        await resend.emails.send({
          from: "Guru Punvaanii <noreply@gurupunvaanii.com>", // Update with verified domain
          to: email,
          subject: "Verify Your Email - Guru Punvaanii",
          html: `<p>Your verification code is: <strong>${otp}</strong></p><p>This code will expire in 10 minutes.</p>`,
        });
      } else {
        console.log("No RESEND_API_KEY, OTP is:", otp);
      }

      return new Response(JSON.stringify({ message: "OTP sent" }), { status: 200 });
    } catch (err) {
      console.error(err);
      return new Response(JSON.stringify({ message: "Error sending OTP" }), { status: 500 });
    }
  },
});
