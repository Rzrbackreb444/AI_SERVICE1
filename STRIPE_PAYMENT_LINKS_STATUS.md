# Stripe Payment Links Status

## Current Payment Links

### Starter Plan ($49/month)
- **URL**: https://buy.stripe.com/7sY3cu5PXgcwe2D1bF7ss00
- **Status**: ✅ Active
- **Configuration**: 10-day trial, card required

### Professional Plan ($149/month) - DEACTIVATED
- **URL**: https://buy.stripe.com/7sY3cua6d0dyaQrg6z7ss01
- **Status**: ❌ **DEACTIVATED - NEEDS IMMEDIATE FIX**
- **Action Required**: Reactivate in Stripe Dashboard

### Enterprise Plan ($299/month)
- **URL**: https://buy.stripe.com/9B600ia6d5xS3nZ5rV7ss02
- **Status**: ✅ Active (assumed)
- **Configuration**: 10-day trial, card required

## Fix Steps for Professional Plan

1. **Go to Stripe Dashboard** → Payment Links
2. **Find Professional plan link** (ends in 7ss01)
3. **Click "Activate"** or recreate if needed
4. **Verify settings**:
   - 10-day trial period
   - Card collection enabled
   - Success URL: https://laundryiq.solutions/subscription-success

## If You Need to Recreate Professional Link

**New Link Settings**:
- Product: LaundryIQ Professional - $149/month
- Trial: 10 days
- Collect payment method: YES
- Customer info: Email + Phone
- Success URL: https://laundryiq.solutions/subscription-success

**Update Code After Recreation**:
Replace the professional link in:
- `server/routes.ts` line 104
- `STRIPE_SETUP_GUIDE.md`

## Test After Fix

1. Visit `/value-pricing`
2. Click "Professional" tier button  
3. Complete checkout flow
4. Verify redirect to success page

**Priority**: HIGH - Professional tier is your main conversion target