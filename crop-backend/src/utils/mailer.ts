import nodemailer from "nodemailer";

export const sendOtpEmail = async (email: string, otp: string) => {
  try {
  const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  tls: {
    rejectUnauthorized: false,
  },
});


    const mailOptions = {
      from: `"Cropsol" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your OTP Verification Code",
      html: `
        <h2>Your OTP Code</h2>
        <p style="font-size:18px;">Your verification code is: <b>${otp}</b></p>
        <p>This OTP will expire in 5 minutes.</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log("OTP email sent:", email);

  } catch (error) {
    console.log("Email sending failed:", error);
    throw new Error("Failed to send OTP email");
  }
};
