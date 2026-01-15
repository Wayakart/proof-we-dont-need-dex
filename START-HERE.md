# 🚀 Quick Start Guide

## What This Proves

This proof of concept demonstrates that **anyone can build a free alternative to Dexscreener** for updating pump.fun token metadata.

The key insight: We can verify who receives fees from a token by querying the blockchain, then only allow THAT wallet to update metadata.

## How to Run

### 1. Install Dependencies (if not already done)

```bash
npm install
```

### 2. Start the Development Server

```bash
npm run dev
```

The app will start on **http://localhost:3001**

### 3. Test It Out

**Option A: Use a Real Token (if you own one)**

1. Get your pump.fun token's mint address
2. Make sure you have the wallet that receives fees
3. Paste the mint address into the app
4. Connect your wallet (Phantom or Solflare)
5. Sign the message to verify ownership
6. Update the metadata!

**Option B: Just See the Flow (without a real token)**

1. Paste any Solana address to see it fetch the fee recipient
2. Connect any wallet to see the ownership check
3. The UI shows whether your wallet matches the fee recipient

## What Happens When You Save?

The metadata gets saved to a JSON file in the `/data` directory:

```
proof-of-concept/
  data/
    <your-token-mint-address>.json
```

Open this file to see your saved metadata!

## The Three-Step Proof

### Step 1: Enter Token Address
- App queries the Solana blockchain
- Finds the bonding curve for that token
- Extracts who the fee recipient is

### Step 2: Verify Ownership
- You connect your Solana wallet
- App checks: Does your wallet match the fee recipient?
- You sign a message to prove you control that wallet

### Step 3: Update Metadata
- Simple form to update: Name, Symbol, Logo, Twitter, Telegram, Website
- Data saves to a local JSON file (proof it works!)

## Why This Matters

**Dexscreener's Monopoly:**
- Charges thousands of dollars per update
- Thousands of tokens update daily
- = Millions of dollars wasted on a simple CRUD operation

**Our Solution:**
- Verifiable on-chain ownership
- Updates for FREE
- Open source, anyone can run it

## What's Not Included (This is POC Only)

- ❌ No real database (just saves to JSON)
- ❌ No IPFS for images (just URLs)
- ❌ No real-time price data
- ❌ No fancy UI/UX
- ❌ No public API
- ❌ No production hosting

**This proves the CONCEPT works. Building the full product is straightforward.**

## Technical Details

**Blockchain Verification:**
- Queries pump.fun program (6EF8rrecthR5Dkzon8Nwu78hRvfCKubJ14M5uBEwF6P)
- Derives bonding curve PDA from mint address
- Reads creator from bonding curve data
- Creator = fee recipient (for pump.fun tokens)

**Wallet Verification:**
- Uses Solana wallet adapters (Phantom, Solflare)
- Message signing for proof of ownership
- Client checks: wallet === fee recipient

**Data Storage:**
- Simple JSON files in `/data` directory
- In production: Use PostgreSQL + IPFS

## Next Steps

1. **Show this to the community** → Prove it's possible
2. **Get feedback** → What features matter most?
3. **Build it properly** → Database, IPFS, API, hosting
4. **Break the monopoly** → Free metadata updates for all

---

**Questions? Issues?**

This is a proof of concept. The code is intentionally simple to prove the idea works.

**The point: Building a free Dexscreener alternative is technically trivial. The hard part is just doing it.**
