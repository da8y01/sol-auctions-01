import { Solauctions01Account, getDecrementInstruction } from '@project/anchor'
import { useMutation } from '@tanstack/react-query'
import { UiWalletAccount, useWalletUiSigner } from '@wallet-ui/react'
import { useWalletUiSignAndSend } from '@wallet-ui/react-gill'
import { toastTx } from '@/components/toast-tx'
import { useSolauctions01AccountsInvalidate } from './use-solauctions01-accounts-invalidate'

export function useSolauctions01DecrementMutation({
  account,
  solauctions01,
}: {
  account: UiWalletAccount
  solauctions01: Solauctions01Account
}) {
  const invalidateAccounts = useSolauctions01AccountsInvalidate()
  const signer = useWalletUiSigner({ account })
  const signAndSend = useWalletUiSignAndSend()

  return useMutation({
    mutationFn: async () => await signAndSend(getDecrementInstruction({ solauctions01: solauctions01.address }), signer),
    onSuccess: async (tx) => {
      toastTx(tx)
      await invalidateAccounts()
    },
  })
}
