# Complete Stripe Setup Guide for LaundryIQ

## 1. Stripe Payment Links Configuration

Go to your Stripe Dashboard → Payment Links and update each of your 3 payment links:

### Starter Plan ($49/month)
**URL**: `https://buy.stripe.com/7sY3cu5PXgcwe2D1bF7ss00`

**Required Settings**:
- ✅ **Product**: LaundryIQ Starter - $49/month
- ✅ **Trial Period**: 10 days
- ✅ **Collect Payment Method**: YES (require card upfront)
- ✅ **Customer Information**: Email + Phone required
- ✅ **Allow Promotion Codes**: YES
- ✅ **After Payment**: Redirect to `https://laundryiq.solutions/subscription-success`

### Professional Plan ($149/month)  
**URL**: `https://buy.stripe.com/7sY3cua6d0dyaQrg6z7ss01`

**Required Settings**:
- ✅ **Product**: LaundryIQ Professional - $149/month
- ✅ **Trial Period**: 10 days
- ✅ **Collect Payment Method**: YES (require card upfront)
- ✅ **Customer Information**: Email + Phone required
- ✅ **Allow Promotion Codes**: YES
- ✅ **After Payment**: Redirect to `https://laundryiq.solutions/subscription-success`

### Enterprise Plan ($299/month)
**URL**: `https://buy.stripe.com/9B600ia6d5xS3nZ5rV7ss02`

**Required Settings**:
- ✅ **Product**: LaundryIQ Enterprise - $299/month
- ✅ **Trial Period**: 10 days
- ✅ **Collect Payment Method**: YES (require card upfront)
- ✅ **Customer Information**: Email + Phone required
- ✅ **Allow Promotion Codes**: YES
- ✅ **After Payment**: Redirect to `https://laundryiq.solutions/subscription-success`

## 2. Stripe Webhooks Setup

### Step 1: Add Webhook Endpoint
1. Go to Stripe Dashboard → Developers → Webhooks
2. Click "Add endpoint"
3. **Endpoint URL**: `https://laundryiq.solutions/api/stripe/webhook`
4. **Description**: "LaundryIQ Subscription Events"

### Step 2: Select Events to Listen For
Select these specific events:
- ✅ `customer.subscription.created` - New subscription started
- ✅ `customer.subscription.updated` - Subscription changed
- ✅ `customer.subscription.deleted` - Subscription canceled
- ✅ `invoice.upcoming` - Trial ending reminders
- ✅ `invoice.payment_failed` - Payment issues
- ✅ `invoice.payment_succeeded` - Successful payments

### Step 3: Get Webhook Secret
1. After creating the webhook, click on it
2. Copy the "Signing secret" (starts with `whsec_`)
3. Add to Replit Secrets as `STRIPE_WEBHOOK_SECRET`

## 3. Required Environment Variables

Add these to your Replit Secrets:

```
STRIPE_SECRET_KEY=sk_live_... (or sk_test_... for testing)
VITE_STRIPE_PUBLIC_KEY=pk_live_... (or pk_test_... for testing)  
STRIPE_WEBHOOK_SECRET=whsec_...
```

## 4. Email Service Setup (Choose One)

### Option A: SendGrid (Recommended)
1. Create account at sendgrid.com
2. Get API key from Settings → API Keys
3. Add to Replit Secrets: `SENDGRID_API_KEY=SG.xxx`

### Option B: Mailgun
1. Create account at mailgun.com
2. Get API key and domain from Dashboard
3. Add to Replit Secrets: `MAILGUN_API_KEY=xxx` and `MAILGUN_DOMAIN=xxx`

## 5. Trust-Building Features Implemented

### Automated Email Sequence
1. **Welcome Email** - Sent immediately after subscription with cancellation instructions
2. **Trial Reminder (Day 7)** - "3 days left in your free trial"
3. **Final Warning (Day 9)** - "Tomorrow your trial ends"
4. **Trial Ended** - Confirmation when billing starts
5. **Cancellation Confirmed** - With win-back offer
6. **Payment Failed** - With easy fix instructions

### Easy Cancellation
- One-click cancellation at `/subscription`
- Clear instructions in every email
- No phone calls or forms required
- Immediate confirmation

### Transparency Features
- Clear trial end dates everywhere
- No hidden fees or surprises
- Usage reports showing value delivered
- Honest communication about billing

## 6. Testing Your Setup

### Test Mode Setup
1. Use test API keys (sk_test_ and pk_test_)
2. Use test webhook endpoint first
3. Use Stripe CLI to test webhooks locally:
   ```bash
   stripe listen --forward-to localhost:5000/api/stripe/webhook
   ```

### Test Scenarios
1. **Complete Trial Flow**: Sign up → receive emails → trial ends → billing starts
2. **Cancellation Flow**: Cancel subscription → receive confirmation → access ends
3. **Payment Failure**: Use test card `4000000000000002` → receive failure email
4. **Reactivation**: Cancel → reactivate → confirm billing resumes

## 7. Go-Live Checklist

- [ ] Payment links updated with correct settings
- [ ] Webhook endpoint configured and tested
- [ ] All environment variables set
- [ ] Email service connected and tested
- [ ] Test transactions completed successfully
- [ ] Cancellation flow tested
- [ ] Customer support email set up (support@laundryiq.solutions)
- [ ] Terms of Service and Privacy Policy links added
- [ ] Success and cancellation page URLs working

## 8. Monitoring Dashboard

Once live, monitor these metrics:
- Trial conversion rate (target: 15-25%)
- Churn rate (target: <5% monthly)
- Customer lifetime value
- Email open rates (welcome emails should be >50%)
- Support ticket volume

## 9. Common Issues & Solutions

**Webhook Not Receiving Events**:
- Check endpoint URL is publicly accessible
- Verify webhook secret in environment variables
- Check Stripe logs for delivery attempts

**Emails Not Sending**:
- Verify email service API keys
- Check spam folders for test emails
- Ensure from email is verified with your service

**Trial Not Working**:
- Confirm trial period set in Stripe product
- Check payment link configuration
- Verify webhook handling subscription events

## Support

For setup assistance:
- Email: support@laundryiq.solutions
- Phone: (479) 883-4314
- Documentation: This guide + Stripe documentation

Remember: Start with test mode, verify everything works, then switch to live mode with real API keys.