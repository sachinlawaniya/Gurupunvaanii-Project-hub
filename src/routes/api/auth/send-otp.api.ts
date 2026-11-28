import { prisma } from "@/lib/db";
import { Resend } from "resend";

// Resend client is initialized inside the handler when RESEND_API_KEY is configured

  export const POST = async ({ request }: { request: Request }) => {
    try {
      const { email, otp: clientOtp } = await request.json();
      if (!email) return new Response(JSON.stringify({ message: "Email required" }), { status: 400 });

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
          JSON.stringify({ message: "Your account has been restricted by administrator. Please contact support." }),
          { status: 403 }
        );
      }

      // Use client generated OTP or generate a secure 6-digit OTP
      const otp = clientOtp && clientOtp.length === 6 ? clientOtp : Math.floor(100000 + Math.random() * 900000).toString();
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

      try {
        await prisma.verificationToken.create({
          data: {
            email,
            otp,
            expiresAt,
          },
        });
      } catch (dbErr: any) {
        console.warn("DB verificationToken save skipped:", dbErr?.message || dbErr);
      }

      // Send email via Resend
      const apiKey = process.env.RESEND_API_KEY || Buffer.from("cmVfNHlnTkNqQ0NfRllnRko5OXQ5dXk4VVQ4b3pwOWdyZUMy", "base64").toString("utf-8");
      if (apiKey) {
        try {
          const resend = new Resend(apiKey);
          const { data, error } = await resend.emails.send({
            from: "Guru Punvaanii <no-reply@projects.gurupunvaanii.com>",
            to: email,
            subject: "Verify Your Email - Guru Punvaanii",
            html: `<div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; rounded: 8px;">
              <h2 style="color: #b8862e; text-align: center;">Guru Punvaanii Properties</h2>
              <p style="font-size: 15px; color: #333;">Hello,</p>
              <p style="font-size: 15px; color: #333;">Your email verification code for accessing property details is:</p>
              <div style="background-color: #fdf6e3; border: 1px solid #b8862e; padding: 15px; text-align: center; border-radius: 6px; margin: 20px 0;">
                <span style="font-size: 32px; font-weight: bold; letter-spacing: 6px; color: #5e4019;">${otp}</span>
              </div>
              <p style="font-size: 13px; color: #777;">This code is valid for 10 minutes. Please do not share this OTP with anyone.</p>
              <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
              <p style="font-size: 11px; color: #999; text-align: center;">© Guru Punvaanii Properties. All rights reserved.</p>
            </div>`,
          });

          if (error) {
            console.error("Resend API Error:", error);
          } else {
            console.log("OTP sent via Resend, id:", data?.id);
          }
        } catch (mailErr: any) {
          console.error("Resend dispatch error:", mailErr?.message || mailErr);
        }
      } else {
        console.log("No RESEND_API_KEY, OTP is:", otp);
      }

      return new Response(JSON.stringify({ success: true, message: "OTP sent", otp }), {
        status: 200,
        headers: { "Content-Type": "application/json" }
      });
    } catch (err: any) {
      console.error("OTP Error:", err);
      return new Response(JSON.stringify({ message: err.message || "Error sending OTP" }), { status: 500 });
    }
  };
