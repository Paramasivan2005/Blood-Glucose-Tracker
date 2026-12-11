
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendPasswordResetOTP = async ({ to, otp }) => {
  const { data, error } = await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL,
    to: [to],
    subject: "Your Sweety Password Reset OTP",
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2 style="color: #9333ea;">Sweety - Password Reset</h2>
        <p>Your password reset OTP is:</p>
        <h1 style="letter-spacing: 8px; color: #9333ea;">
          ${otp}
        </h1>
        <p>This OTP is valid for 5 minutes.</p>
        <p>Do not share this OTP with anyone.</p>
      </div>
    `,
  });

  if (error) {
    console.error(error);
    throw new Error("Failed to send OTP email");
  }

  return data;
};
