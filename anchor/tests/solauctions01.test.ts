import {
  Blockhash,
  createSolanaClient,
  createTransaction,
  generateKeyPairSigner,
  Instruction,
  isSolanaError,
  KeyPairSigner,
  signTransactionMessageWithSigners,
} from 'gill'
import {
  fetchSolauctions01,
  getCloseInstruction,
  getDecrementInstruction,
  getIncrementInstruction,
  getInitializeInstruction,
  getSetInstruction,
} from '../src'
// @ts-ignore error TS2307 suggest setting `moduleResolution` but this is already configured
import { loadKeypairSignerFromFile } from 'gill/node'

const { rpc, sendAndConfirmTransaction } = createSolanaClient({ urlOrMoniker: process.env.ANCHOR_PROVIDER_URL! })

describe('solauctions01', () => {
  let payer: KeyPairSigner
  let solauctions01: KeyPairSigner

  beforeAll(async () => {
    solauctions01 = await generateKeyPairSigner()
    payer = await loadKeypairSignerFromFile(process.env.ANCHOR_WALLET!)
  })

  it('Initialize Solauctions01', async () => {
    // ARRANGE
    expect.assertions(1)
    const ix = getInitializeInstruction({ payer: payer, solauctions01: solauctions01 })

    // ACT
    await sendAndConfirm({ ix, payer })

    // ASSER
    const currentSolauctions01 = await fetchSolauctions01(rpc, solauctions01.address)
    expect(currentSolauctions01.data.count).toEqual(0)
  })

  it('Increment Solauctions01', async () => {
    // ARRANGE
    expect.assertions(1)
    const ix = getIncrementInstruction({
      solauctions01: solauctions01.address,
    })

    // ACT
    await sendAndConfirm({ ix, payer })

    // ASSERT
    const currentCount = await fetchSolauctions01(rpc, solauctions01.address)
    expect(currentCount.data.count).toEqual(1)
  })

  it('Increment Solauctions01 Again', async () => {
    // ARRANGE
    expect.assertions(1)
    const ix = getIncrementInstruction({ solauctions01: solauctions01.address })

    // ACT
    await sendAndConfirm({ ix, payer })

    // ASSERT
    const currentCount = await fetchSolauctions01(rpc, solauctions01.address)
    expect(currentCount.data.count).toEqual(2)
  })

  it('Decrement Solauctions01', async () => {
    // ARRANGE
    expect.assertions(1)
    const ix = getDecrementInstruction({
      solauctions01: solauctions01.address,
    })

    // ACT
    await sendAndConfirm({ ix, payer })

    // ASSERT
    const currentCount = await fetchSolauctions01(rpc, solauctions01.address)
    expect(currentCount.data.count).toEqual(1)
  })

  it('Set solauctions01 value', async () => {
    // ARRANGE
    expect.assertions(1)
    const ix = getSetInstruction({ solauctions01: solauctions01.address, value: 42 })

    // ACT
    await sendAndConfirm({ ix, payer })

    // ASSERT
    const currentCount = await fetchSolauctions01(rpc, solauctions01.address)
    expect(currentCount.data.count).toEqual(42)
  })

  it('Set close the solauctions01 account', async () => {
    // ARRANGE
    expect.assertions(1)
    const ix = getCloseInstruction({
      payer: payer,
      solauctions01: solauctions01.address,
    })

    // ACT
    await sendAndConfirm({ ix, payer })

    // ASSERT
    try {
      await fetchSolauctions01(rpc, solauctions01.address)
    } catch (e) {
      if (!isSolanaError(e)) {
        throw new Error(`Unexpected error: ${e}`)
      }
      expect(e.message).toEqual(`Account not found at address: ${solauctions01.address}`)
    }
  })
})

// Helper function to keep the tests DRY
let latestBlockhash: Awaited<ReturnType<typeof getLatestBlockhash>> | undefined
async function getLatestBlockhash(): Promise<Readonly<{ blockhash: Blockhash; lastValidBlockHeight: bigint }>> {
  if (latestBlockhash) {
    return latestBlockhash
  }
  return await rpc
    .getLatestBlockhash()
    .send()
    .then(({ value }) => value)
}
async function sendAndConfirm({ ix, payer }: { ix: Instruction; payer: KeyPairSigner }) {
  const tx = createTransaction({
    feePayer: payer,
    instructions: [ix],
    version: 'legacy',
    latestBlockhash: await getLatestBlockhash(),
  })
  const signedTransaction = await signTransactionMessageWithSigners(tx)
  return await sendAndConfirmTransaction(signedTransaction)
}
