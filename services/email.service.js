import nodemailer from 'nodemailer';
import config from 'config/config';
export const createTransporter = () => {
  return nodemailer.createTransport({
    host: config.email.smtp.host,     
    port: config.email.smtp.port,     
    secure: false,                    
    auth: {
      user: config.email.smtp.auth.user, 
      pass: config.email.smtp.auth.pass, 
    },
  });
};
// export const sendVerificationEmail = async (email, firstName, token) => {
//   const transporter = createTransporter();
//   const verifyUrl = `${process.env.CLIENT_URL}/verify-email?token=${token}`;

//   await transporter.sendMail({
//     from: `"AuthApp" <${process.env.EMAIL_FROM}>`,
//     to: email,
//     subject: 'Verify Your Email Address',
//     html: `
//       <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f9f9f9; padding: 30px; border-radius: 10px;">
        
//         <div style="background: #6366f1; padding: 20px; border-radius: 8px 8px 0 0; text-align: center;">
//           <h1 style="color: #ffffff; margin: 0; font-size: 24px;">AuthApp</h1>
//         </div>

//         <div style="background: #ffffff; padding: 30px; border-radius: 0 0 8px 8px;">
//           <h2 style="color: #1f2937;">Hello, ${firstName}! 👋</h2>
          
//           <p style="color: #6b7280; line-height: 1.6;">
//             Thank you for signing up. Please verify your email address to activate your account.
//           </p>

//           <div style="text-align: center; margin: 30px 0;">
//             <a 
//               href="${verifyUrl}" 
//               style="background: #6366f1; color: #ffffff; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 16px; display: inline-block;"
//             >
//               Verify Email
//             </a>
//           </div>

//           <p style="color: #9ca3af; font-size: 13px;">
//             This link will expire in 24 hours. If you did not create an account, you can safely ignore this email.
//           </p>
//         </div>

//       </div>
//     `,
//   });
// };
// export const sendPasswordResetEmail = async (email, firstName, token) => {
//   const transporter = createTransporter();
//   const resetUrl = `${process.env.CLIENT_URL}/reset-password?token=${token}`;

//   await transporter.sendMail({
//     from: `"AuthApp" <${process.env.EMAIL_FROM}>`,
//     to: email,
//     subject: 'Password Reset Request',
//     html: `
//       <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f9f9f9; padding: 30px; border-radius: 10px;">
        
//         <div style="background: #6366f1; padding: 20px; border-radius: 8px 8px 0 0; text-align: center;">
//           <h1 style="color: #ffffff; margin: 0; font-size: 24px;">AuthApp</h1>
//         </div>

//         <div style="background: #ffffff; padding: 30px; border-radius: 0 0 8px 8px;">
//           <h2 style="color: #1f2937;">Password Reset, ${firstName}</h2>
          
//           <p style="color: #6b7280; line-height: 1.6;">
//             We received a request to reset your password. Click the button below to create a new password.
//           </p>

//           <div style="text-align: center; margin: 30px 0;">
//             <a 
//               href="${resetUrl}" 
//               style="background: #ef4444; color: #ffffff; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 16px; display: inline-block;"
//             >
//               Reset Password
//             </a>
//           </div>

//           <p style="color: #9ca3af; font-size: 13px;">
//             This link will expire in 1 hour. If you did not request a password reset, you can ignore this email.
//           </p>
//         </div>

//       </div>
//     `,
//   });
// };
export const sendEmail = async (to, subject, text) => {
  const transporter = createTransporter();

  await transporter.sendMail({
    from: config.email.from,
    to,
    subject,
    text,
  });
  console.log(`Email sent to ${to} with subject "${subject}"`);
};
// export const sendOtpVerificationEmail = async (user, otp) => {
//   const subject = 'Email Verification';
//   const text = `Your OTP for email verification is: ${otp}`;
//   await sendEmail(user.email, subject, text);
// };
export const sendOtpVerificationEmail = async (user, otp) => {
  console.log("OTP:", otp);
};