import nodemailer from 'nodemailer';

export async function sendMagicLink(email: string, token: string) {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER || 'thelaundromatfb@gmail.com',
      pass: process.env.EMAIL_PASSWORD
    }
  });

  const magicLinkUrl = `${process.env.BASE_URL || 'https://laundryiq.solutions'}/auth-verify?token=${token}`;

  const mailOptions = {
    from: '"LaundryIQ™" <thelaundromatfb@gmail.com>',
    to: email,
    subject: 'Your LaundryIQ™ Magic Login Link',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%); padding: 30px; text-align: center;">
          <h1 style="color: white; margin: 0; font-size: 28px;">LaundryIQ™</h1>
          <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0; font-size: 16px;">The Alpha and Omega of Laundry Software</p>
        </div>
        
        <div style="padding: 40px 30px; background: white;">
          <h2 style="color: #1f2937; margin-bottom: 20px;">Your secure login link is ready!</h2>
          
          <p style="color: #4b5563; font-size: 16px; line-height: 1.6; margin-bottom: 30px;">
            Click the button below to access your LaundryIQ™ dashboard. This link is secure and will expire in 24 hours.
          </p>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${magicLinkUrl}" style="background: #3b82f6; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px; display: inline-block;">
              Access LaundryIQ™ Dashboard
            </a>
          </div>
          
          <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 30px 0;">
            <h3 style="color: #1f2937; margin: 0 0 15px 0; font-size: 18px;">What's waiting for you:</h3>
            <ul style="color: #4b5563; margin: 0; padding-left: 20px;">
              <li style="margin-bottom: 8px;">🧠 AI-powered equipment diagnostics (92% accuracy)</li>
              <li style="margin-bottom: 8px;">📊 Complete business intelligence dashboard</li>
              <li style="margin-bottom: 8px;">💰 Revenue optimization tools</li>
              <li style="margin-bottom: 8px;">🔧 Automated parts ordering system</li>
              <li style="margin-bottom: 8px;">📈 Marketing automation suite</li>
            </ul>
          </div>
          
          <p style="color: #6b7280; font-size: 14px; margin-top: 30px;">
            If you didn't request this login link, you can safely ignore this email.
          </p>
          
          <p style="color: #6b7280; font-size: 12px; margin-top: 20px;">
            Link expires in 24 hours for your security.
          </p>
        </div>
        
        <div style="background: #f9fafb; padding: 20px; text-align: center; border-top: 1px solid #e5e7eb;">
          <p style="color: #6b7280; font-size: 12px; margin: 0;">
            © 2025 LaundryIQ™ - The Alpha and Omega of Laundry Software
          </p>
        </div>
      </div>
    `
  };

  await transporter.sendMail(mailOptions);
}