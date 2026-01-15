import { Connection, PublicKey, clusterApiUrl } from '@solana/web3.js'
import bs58 from 'bs58'

// Pump.fun program ID
export const PUMP_PROGRAM_ID = new PublicKey(
  '6EF8rrecthR5Dkzon8Nwu78hRvfCKubJ14M5uBEwF6P'
)

// Get Solana connection
export function getConnection(): Connection {
  return new Connection(clusterApiUrl('mainnet-beta'), 'confirmed')
}

// Derive bonding curve address
export async function getBondingCurveAddress(
  mintAddress: PublicKey
): Promise<PublicKey> {
  const [bondingCurve] = await PublicKey.findProgramAddress(
    [Buffer.from('bonding-curve'), mintAddress.toBuffer()],
    PUMP_PROGRAM_ID
  )
  return bondingCurve
}

// Derive creator vault address
export async function getCreatorVaultAddress(
  creatorPubkey: PublicKey,
  bondingCurvePubkey: PublicKey
): Promise<PublicKey> {
  const [creatorVault] = await PublicKey.findProgramAddress(
    [
      Buffer.from('creator_vault'),
      creatorPubkey.toBuffer(),
      bondingCurvePubkey.toBuffer(),
    ],
    PUMP_PROGRAM_ID
  )
  return creatorVault
}

// Parse bonding curve data to get creator
export function parseBondingCurveCreator(data: Buffer): PublicKey | null {
  try {
    if (data.length < 32) return null
    return new PublicKey(data.slice(0, 32))
  } catch (error) {
    console.error('Error parsing bonding curve:', error)
    return null
  }
}

// Get fee recipient for a token
export async function getFeeRecipient(
  mintAddress: string
): Promise<string | null> {
  try {
    const connection = getConnection()
    const mint = new PublicKey(mintAddress)

    // Get bonding curve
    const bondingCurve = await getBondingCurveAddress(mint)
    const accountInfo = await connection.getAccountInfo(bondingCurve)

    if (!accountInfo) {
      return null
    }

    // Parse creator from bonding curve
    const creator = parseBondingCurveCreator(accountInfo.data)
    if (!creator) {
      return null
    }

    // The creator is the fee recipient for pump.fun tokens
    // In a more complete implementation, we'd check the creator vault owner
    return creator.toBase58()
  } catch (error) {
    console.error('Error getting fee recipient:', error)
    return null
  }
}

// Verify a wallet signature
export function verifyWalletSignature(
  message: string,
  signature: Uint8Array,
  publicKey: PublicKey
): boolean {
  try {
    const nacl = require('tweetnacl')
    const messageBytes = new TextEncoder().encode(message)
    return nacl.sign.detached.verify(messageBytes, signature, publicKey.toBytes())
  } catch (error) {
    console.error('Error verifying signature:', error)
    return false
  }
}

// Validate Solana address
export function isValidAddress(address: string): boolean {
  try {
    new PublicKey(address)
    return true
  } catch {
    return false
  }
}
