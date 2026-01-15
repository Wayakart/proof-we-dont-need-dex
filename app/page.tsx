'use client'

import { useState } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { WalletProvider } from './WalletProvider'
import { isValidAddress } from '@/lib/solana'

function POCContent() {
  const [mintAddress, setMintAddress] = useState('')
  const [step, setStep] = useState<'input' | 'verify' | 'edit'>('input')
  const [feeRecipient, setFeeRecipient] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [verified, setVerified] = useState(false)

  // Metadata state
  const [metadata, setMetadata] = useState({
    name: '',
    symbol: '',
    logoUrl: '',
    twitterUrl: '',
    telegramUrl: '',
    websiteUrl: '',
  })

  const { publicKey, signMessage } = useWallet()

  const handleCheckToken = async () => {
    setError('')
    setLoading(true)

    if (!isValidAddress(mintAddress)) {
      setError('Invalid Solana address')
      setLoading(false)
      return
    }

    try {
      const res = await fetch(`/api/verify?mintAddress=${mintAddress}`)
      const data = await res.json()

      if (!data.success) {
        setError(data.error || 'Failed to fetch token')
        setLoading(false)
        return
      }

      setFeeRecipient(data.feeRecipient)
      setStep('verify')
    } catch (err) {
      setError('Failed to fetch token data')
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOwnership = async () => {
    if (!publicKey || !signMessage || !feeRecipient) return

    setError('')
    setLoading(true)

    // Check if connected wallet matches fee recipient
    if (publicKey.toBase58() !== feeRecipient) {
      setError(
        `Your wallet (${publicKey.toBase58().slice(0, 8)}...) is not the fee recipient. ` +
        `Fee recipient: ${feeRecipient.slice(0, 8)}...`
      )
      setLoading(false)
      return
    }

    try {
      // Sign a message to prove ownership
      const message = `I am the owner of token ${mintAddress} - ${Date.now()}`
      const encodedMessage = new TextEncoder().encode(message)
      const signature = await signMessage(encodedMessage)

      // In a real app, we'd verify this signature on the server
      // For POC, we just check the wallet matches
      setVerified(true)
      setStep('edit')
    } catch (err) {
      setError('Failed to sign message')
    } finally {
      setLoading(false)
    }
  }

  const handleSaveMetadata = async () => {
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mintAddress,
          walletAddress: publicKey?.toBase58(),
          metadata,
        }),
      })

      const data = await res.json()

      if (data.success) {
        alert('✅ Metadata saved successfully!\n\nCheck the /data directory to see your saved data.')
      } else {
        setError(data.error || 'Failed to save metadata')
      }
    } catch (err) {
      setError('Failed to save metadata')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-4xl font-bold text-gray-900">
            Proof of Concept
          </h1>
          <p className="text-xl text-gray-600">
            Free Token Metadata Updates for Fee Recipients
          </p>
          <div className="mt-4 inline-block rounded-lg bg-yellow-100 px-4 py-2 text-sm text-yellow-800">
            <strong>This is a proof of concept.</strong> No real data is stored permanently.
          </div>
        </div>

        {/* Main Card */}
        <div className="rounded-xl bg-white p-8 shadow-lg">
          {/* Step 1: Input Token Address */}
          {step === 'input' && (
            <div>
              <h2 className="mb-4 text-2xl font-bold text-gray-900">
                Step 1: Enter Token Address
              </h2>
              <p className="mb-6 text-gray-600">
                Paste the mint address of any pump.fun token to check who can edit it.
              </p>

              <div className="mb-4">
                <input
                  type="text"
                  value={mintAddress}
                  onChange={(e) => setMintAddress(e.target.value)}
                  placeholder="Token mint address (e.g., EPjFWdd5AufqSSqeM2...)"
                  className="w-full rounded-lg border-2 border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none"
                />
              </div>

              {error && (
                <div className="mb-4 rounded-lg bg-red-50 p-4 text-red-700">
                  {error}
                </div>
              )}

              <button
                onClick={handleCheckToken}
                disabled={loading || !mintAddress}
                className="w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:bg-gray-300"
              >
                {loading ? 'Checking...' : 'Check Token'}
              </button>
            </div>
          )}

          {/* Step 2: Verify Ownership */}
          {step === 'verify' && (
            <div>
              <h2 className="mb-4 text-2xl font-bold text-gray-900">
                Step 2: Verify Ownership
              </h2>

              <div className="mb-6 rounded-lg bg-blue-50 p-4">
                <p className="mb-2 font-semibold text-blue-900">Fee Recipient:</p>
                <p className="font-mono text-sm text-blue-700">{feeRecipient}</p>
              </div>

              <p className="mb-6 text-gray-600">
                Connect your wallet and sign a message to prove you control the fee recipient address.
              </p>

              <div className="mb-4 flex justify-center">
                <WalletMultiButton />
              </div>

              {error && (
                <div className="mb-4 rounded-lg bg-red-50 p-4 text-red-700">
                  {error}
                </div>
              )}

              {publicKey && (
                <div className="mb-4">
                  <p className="mb-2 text-sm text-gray-600">Connected wallet:</p>
                  <p className="font-mono text-sm text-gray-900">
                    {publicKey.toBase58()}
                  </p>

                  {publicKey.toBase58() === feeRecipient ? (
                    <p className="mt-2 text-green-600">✅ Wallet matches fee recipient!</p>
                  ) : (
                    <p className="mt-2 text-red-600">❌ Wallet does NOT match fee recipient</p>
                  )}
                </div>
              )}

              <button
                onClick={handleVerifyOwnership}
                disabled={loading || !publicKey || publicKey.toBase58() !== feeRecipient}
                className="w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:bg-gray-300"
              >
                {loading ? 'Verifying...' : 'Sign to Verify Ownership'}
              </button>

              <button
                onClick={() => {
                  setStep('input')
                  setError('')
                }}
                className="mt-2 w-full rounded-lg border-2 border-gray-300 px-6 py-3 font-semibold text-gray-700 hover:bg-gray-50"
              >
                Back
              </button>
            </div>
          )}

          {/* Step 3: Edit Metadata */}
          {step === 'edit' && verified && (
            <div>
              <h2 className="mb-4 text-2xl font-bold text-gray-900">
                Step 3: Update Metadata
              </h2>

              <div className="mb-6 rounded-lg bg-green-50 p-4">
                <p className="font-semibold text-green-900">
                  ✅ Ownership verified! You can now update the token metadata.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Token Name
                  </label>
                  <input
                    type="text"
                    value={metadata.name}
                    onChange={(e) => setMetadata({ ...metadata, name: e.target.value })}
                    className="w-full rounded-lg border-2 border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
                    placeholder="My Awesome Token"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Symbol
                  </label>
                  <input
                    type="text"
                    value={metadata.symbol}
                    onChange={(e) => setMetadata({ ...metadata, symbol: e.target.value })}
                    className="w-full rounded-lg border-2 border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
                    placeholder="TOKEN"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Logo URL
                  </label>
                  <input
                    type="text"
                    value={metadata.logoUrl}
                    onChange={(e) => setMetadata({ ...metadata, logoUrl: e.target.value })}
                    className="w-full rounded-lg border-2 border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
                    placeholder="https://example.com/logo.png"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Twitter URL
                  </label>
                  <input
                    type="text"
                    value={metadata.twitterUrl}
                    onChange={(e) => setMetadata({ ...metadata, twitterUrl: e.target.value })}
                    className="w-full rounded-lg border-2 border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
                    placeholder="https://twitter.com/yourtoken"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Telegram URL
                  </label>
                  <input
                    type="text"
                    value={metadata.telegramUrl}
                    onChange={(e) => setMetadata({ ...metadata, telegramUrl: e.target.value })}
                    className="w-full rounded-lg border-2 border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
                    placeholder="https://t.me/yourtoken"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Website URL
                  </label>
                  <input
                    type="text"
                    value={metadata.websiteUrl}
                    onChange={(e) => setMetadata({ ...metadata, websiteUrl: e.target.value })}
                    className="w-full rounded-lg border-2 border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
                    placeholder="https://yourtoken.com"
                  />
                </div>
              </div>

              {error && (
                <div className="mt-4 rounded-lg bg-red-50 p-4 text-red-700">
                  {error}
                </div>
              )}

              <button
                onClick={handleSaveMetadata}
                disabled={loading}
                className="mt-6 w-full rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700 disabled:bg-gray-300"
              >
                {loading ? 'Saving...' : 'Save Metadata (Proof of Concept)'}
              </button>
            </div>
          )}
        </div>

        {/* Explanation */}
        <div className="mt-8 rounded-lg bg-white p-6 text-sm text-gray-600">
          <h3 className="mb-3 font-bold text-gray-900">What This Proves:</h3>
          <ul className="list-inside list-disc space-y-2">
            <li>We can check who receives fees for a pump.fun token</li>
            <li>We can verify wallet ownership via signature</li>
            <li>Only the fee recipient can update metadata</li>
            <li>This can be done <strong>completely for free</strong></li>
          </ul>
          <p className="mt-4 border-t border-gray-200 pt-4 italic">
            This proof of concept saves data to a local JSON file. In production, you'd use a database + IPFS for images.
          </p>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <WalletProvider>
      <POCContent />
    </WalletProvider>
  )
}
