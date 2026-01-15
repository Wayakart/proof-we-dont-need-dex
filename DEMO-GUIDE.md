# 🎬 Demo Guide: Running the Proof of Concept

## What You'll See

This POC demonstrates that **fee recipient verification** enables **free metadata updates**.

## Setup (2 minutes)

```bash
# 1. Navigate to POC directory
cd proof-of-concept

# 2. Install dependencies (if not done)
npm install

# 3. Start the server
npm run dev
```

Server runs at: **http://localhost:3001**

## Demo Flow

### Screen 1: Landing Page

You'll see:
- Clean, simple interface
- Explanation of the concept
- Input field for token mint address
- Warning that this is a POC

**What to do:**
- Paste any pump.fun token mint address
- Or use a test address to see the flow

### Screen 2: Token Verification

The app will:
1. Query the Solana blockchain
2. Find the bonding curve for that token
3. Extract the creator (fee recipient)
4. Display the fee recipient wallet address

**What you'll see:**
```
Fee Recipient: 7xKXt...abc123
```

**What to do:**
- Click "Connect Wallet"
- Choose Phantom or Solflare
- Approve the connection

### Screen 3: Ownership Check

The app checks:
```
Your wallet:     7xKXt...abc123
Fee recipient:   7xKXt...abc123
✅ Match!
```

Or:
```
Your wallet:     9zYPt...def456
Fee recipient:   7xKXt...abc123
❌ No match - You cannot edit this token
```

**What to do:**
- If you match: Click "Sign to Verify Ownership"
- If you don't match: Try a different token or wallet

### Screen 4: Metadata Editor

If verified, you'll see a form:

```
Token Name:     [Input field]
Symbol:         [Input field]
Logo URL:       [Input field]
Twitter URL:    [Input field]
Telegram URL:   [Input field]
Website URL:    [Input field]

[Save Metadata] button
```

**What to do:**
- Fill in whatever metadata you want
- Click "Save Metadata"

### Result

Success message:
```
✅ Metadata saved successfully!

Check the /data directory to see your saved data.
```

The data gets saved to:
```
proof-of-concept/data/<token-mint-address>.json
```

## Viewing the Saved Data

```bash
# From proof-of-concept directory
ls data/

# You'll see: <your-token-address>.json

# View the file
cat data/<your-token-address>.json
```

Example output:
```json
{
  "mintAddress": "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
  "walletAddress": "7xKXtMxPC4NzH5UaHJcJVGGhtFZUcVjuQNPyTGXUvKo9",
  "metadata": {
    "name": "My Awesome Token",
    "symbol": "AWESOME",
    "logoUrl": "https://example.com/logo.png",
    "twitterUrl": "https://twitter.com/mytoken",
    "telegramUrl": "https://t.me/mytoken",
    "websiteUrl": "https://mytoken.com"
  },
  "timestamp": "2026-01-15T21:30:00.000Z"
}
```

**This proves:**
- ✅ We verified ownership on-chain
- ✅ Only the fee recipient could save
- ✅ Metadata was updated successfully
- ✅ All for $0.00

## Testing Without Owning a Token

**Option 1: See the Flow**
- Use any pump.fun token address
- See it fetch the fee recipient
- Try connecting different wallets
- See the ownership check fail/succeed

**Option 2: Demo Mode**
- Just walk through the UI
- Show how it checks ownership
- Explain what would happen if you matched

## What to Show People

**Key Points:**
1. "This queries the Solana blockchain in real-time"
2. "Only the fee recipient can update the token"
3. "No fees, no middleman, completely free"
4. "Cryptographically secure - can't fake ownership"
5. "This is just a POC, but proves the concept works"

**Compare to Dexscreener:**
- Dexscreener: $2,000-5,000 per update
- Our POC: $0.00 per update
- Same end result: Updated metadata

## Recording a Demo

### Quick Version (30 seconds)
1. Show landing page - "Free metadata updates"
2. Paste token address - "Fetches fee recipient"
3. Connect wallet - "Verifies ownership"
4. Fill form - "Update metadata"
5. Save - "Done! Free!"

### Detailed Version (3 minutes)
1. Explain the problem (Dexscreener monopoly)
2. Show the POC interface
3. Walk through each step slowly
4. Show the saved JSON file
5. Explain what's next (production version)

### Technical Version (10 minutes)
1. Show the code (`lib/solana.ts`)
2. Explain bonding curve derivation
3. Walk through the verification logic
4. Show the API endpoints
5. Discuss production implementation

## Common Questions

**Q: Does this work with any pump.fun token?**
A: Yes! Any token on pump.fun.

**Q: Does it cost anything to verify?**
A: No, just querying the blockchain (free).

**Q: Where does the data go?**
A: Right now, local JSON file. In production: database + IPFS.

**Q: Can I fake ownership?**
A: No, it checks the blockchain and requires wallet signature.

**Q: What about real-time price data?**
A: Not in the POC (keeps it simple). Easy to add in production.

**Q: Can I deploy this?**
A: Yes! That's the point. Fork it and deploy.

## Next Steps After Demo

**If people are interested:**
1. Get feedback on features
2. Build production version
3. Deploy publicly
4. Market to the community

**If it's just for proof:**
1. Share the GitHub link
2. Let others fork and build
3. Mission accomplished

---

**Ready to run it?**

```bash
npm run dev
```

Visit **http://localhost:3001** and prove that free metadata updates are possible!
