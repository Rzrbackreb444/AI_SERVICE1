# LaundryIQ Quick Setup Checklist

## Essential Setup (30 minutes, $21/month)

### ✅ SendGrid Email Automation
- [ ] Sign up: https://sendgrid.com
- [ ] Choose Essentials plan ($15/month)
- [ ] Create API Key (Settings → API Keys)
- [ ] Add to Replit Secrets: `SENDGRID_API_KEY=SG.xxxxx`
- [ ] Test: Send yourself a test email

### ✅ Professional Email Address  
- [ ] Sign up: https://workspace.google.com
- [ ] Domain: laundryiq.solutions
- [ ] Create: support@laundryiq.solutions
- [ ] Add DNS records (24-48 hour wait)
- [ ] Cost: $6/month

## Enhanced Alerts (15 minutes, +$20-50/month)

### ✅ Twilio SMS/WhatsApp
- [ ] Sign up: https://twilio.com
- [ ] Buy phone number ($1/month)
- [ ] Get Account SID and Auth Token
- [ ] Add to Replit Secrets:
  - `TWILIO_ACCOUNT_SID=ACxxxxx`
  - `TWILIO_AUTH_TOKEN=xxxxx`
  - `TWILIO_PHONE_NUMBER=+1234567890`
- [ ] Test: You'll get SMS for new signups

## Verification Tests

### ✅ Email System Working
- [ ] Welcome emails deliver to inbox (not spam)
- [ ] Trial reminders send automatically
- [ ] Payment emails look professional
- [ ] From address: support@laundryiq.solutions

### ✅ Alert System Working
- [ ] SMS alerts for new signups
- [ ] WhatsApp for critical issues
- [ ] Email summaries for owner
- [ ] Revenue tracking updates

## Expected Results

### ✅ Customer Experience
- Professional welcome emails
- Timely trial reminders  
- Clear payment notifications
- Seamless cancellation process

### ✅ Owner Experience
- Instant SMS for new customers
- Daily revenue summaries
- Payment failure alerts
- System health monitoring

## Quick Links

- **SendGrid**: https://sendgrid.com
- **Google Workspace**: https://workspace.google.com  
- **Twilio**: https://twilio.com
- **Replit Secrets**: Click lock icon in your project

## Support

- **Setup Issues**: Check STEP_BY_STEP_AUTOMATION_SETUP.md
- **API Problems**: Verify all secret keys are correct
- **Email Issues**: Check DNS setup for domain
- **SMS Issues**: Verify phone number format (+1234567890)

**Time Investment**: 30-45 minutes
**Monthly Cost**: $21-71
**Revenue Impact**: 30-50% increase
**Automation Level**: Fortune 500 SaaS company