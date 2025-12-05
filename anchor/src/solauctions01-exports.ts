// Here we export some useful types and functions for interacting with the Anchor program.
import { Account, getBase58Decoder, SolanaClient } from 'gill'
import { getProgramAccountsDecoded } from './helpers/get-program-accounts-decoded'
import { Solauctions01, SOLAUCTIONS01_DISCRIMINATOR, SOLAUCTIONS01_PROGRAM_ADDRESS, getSolauctions01Decoder } from './client/js'
import Solauctions01IDL from '../target/idl/solauctions01.json'

export type Solauctions01Account = Account<Solauctions01, string>

// Re-export the generated IDL and type
export { Solauctions01IDL }

export * from './client/js'

export function getSolauctions01ProgramAccounts(rpc: SolanaClient['rpc']) {
  return getProgramAccountsDecoded(rpc, {
    decoder: getSolauctions01Decoder(),
    filter: getBase58Decoder().decode(SOLAUCTIONS01_DISCRIMINATOR),
    programAddress: SOLAUCTIONS01_PROGRAM_ADDRESS,
  })
}
