import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

async function testResend() {
  console.log("Sending test email to marketing.gurupunvaanii@gmail.com via Resend...");
  try {
    const { data, error } = await resend.emails.send({
      from: "Guru Punvaanii <no-reply@projects.gurupunvaanii.com>",
      to: "marketing.gurupunvaanii@gmail.com",
      subject: "Test Admin OTP Verification - Guru Punvaanii",
      html: "<p>Your test OTP is: <strong>554433</strong></p>",
    });

    console.log("Result:", { data, error });
  } catch (err) {
    console.error("Resend catch error:", err);
  }
}

testResend();
