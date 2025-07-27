import nodemailer from 'nodemailer';

// Email configuration for magic links
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'thelaundromatfb@gmail.com',
    pass: process.env.EMAIL_PASSWORD // App-specific password
  }
});

export async function sendMagicLink(email: string, token: string, baseUrl: string) {
  const magicLink = `${baseUrl}/auth/verify?token=${token}`;
  
  const mailOptions = {
    from: '"TLFG Platform" <thelaundromatfb@gmail.com>',
    to: email,
    subject: 'Your TLFG Login Link',
    html: `
      <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;">
        <div style="background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%); padding: 20px; text-align: center;">
          <h1 style="color: white; margin: 0;">The Laundromat Financial Group</h1>
        </div>
        
        <div style="padding: 30px; background: #f8fafc;">
          <h2 style="color: #1e293b;">Access Your TLFG Platform</h2>
          <p style="color: #475569; line-height: 1.6;">Click the button below to securely log into your TLFG account and access Service Guy AI, Location Analysis, and all premium tools.</p>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${magicLink}" style="background: #3b82f6; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">
              Access TLFG Platform
            </a>
          </div>
          
          <p style="color: #64748b; font-size: 14px;">This link expires in 15 minutes for security. If you didn't request this login, please ignore this email.</p>
          
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;">
          <p style="color: #64748b; font-size: 12px; text-align: center;">
            The Laundromat Financial Group<br>
            Professional Funding Solutions for Commercial Laundry
          </p>
        </div>
      </div>
    `
  };

  try {
    // Check if we have valid email credentials (app password should be 16 chars)
    if (!process.env.EMAIL_PASSWORD || process.env.EMAIL_PASSWORD.length < 16) {
      console.log('🔗 DEMO MODE: Magic link generated for:', email);
      console.log('🔗 MAGIC LINK URL:', magicLink);
      
      // Return success in demo mode - the link will be logged for manual testing
      return;
    }
    
    await transporter.sendMail(mailOptions);
    console.log(`Magic link sent to ${email}`);
  } catch (error) {
    console.error('Email sending failed:', error);
    
    // In case of email failure, provide the magic link in console for testing
    console.log('🔗 FALLBACK: Use this magic link for testing:', magicLink);
    throw new Error('Failed to send magic link');
  }
}