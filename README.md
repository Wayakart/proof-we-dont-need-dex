# Proof of Concept: Free Token Metadata Updates

## The Concept

This proves that you can verify ownership of a pump.fun token by checking if a wallet is the fee recipient, and give them the ability to update metadata for free.

**The Problem Dexscreener Creates:**
- They charge thousands of dollars to update simple token info (logo, Twitter, Telegram)
- Happens thousands of times per day = millions wasted
- They have a monopoly because they control the aggregator data

**Our Solution:**
1. User pastes their pump.fun token mint address
2. We check on-chain who receives the fees for that token
3. User proves they control that wallet by signing a message
4. Once verified → they can update the token metadata
5. Save it in a simple JSON file (proof it works)

## How It Works

1. **Fee Recipient Verification**
   - Check the pump.fun bonding curve to find the creator
   - Derive the creator vault PDA
   - The owner of that vault is the fee recipient

2. **Ownership Proof**
   - User connects wallet (Phantom/Solflare)
   - User signs a simple message
   - We verify the signature matches the fee recipient

3. **Update Metadata**
   - Simple form: Logo URL, Twitter, Telegram, Website
   - Saves to a local JSON file
   - In production, this would be a database and IPFS

## What This Proves

- ✅ We can verify fee recipients on-chain
- ✅ We can authenticate wallets via signatures
- ✅ We can give control to the RIGHT people
- ✅ This can be done for FREE

## What's NOT Included (Intentionally)

- No real database (just saves to JSON)
- No IPFS image upload
- No real-time price data
- No fancy UI
- No Twitter OAuth
- No public API

This is a **proof of concept**, not a production app.

## Running It

```bash
# From the proof-of-concept directory
npm install
npm run dev
```

Visit http://localhost:3001 and paste a pump.fun token address.

## Next Steps (If This Works)

1. Show this to the community
2. Get feedback
3. Someone else can build the full product
4. Or, build it properly with a team

**The point: Breaking Dexscreener's monopoly is technically possible and straightforward.**
