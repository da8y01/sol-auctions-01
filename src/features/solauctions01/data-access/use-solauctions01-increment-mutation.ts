import { Solauctions01Account, getIncrementInstruction } from '@project/anchor'
import { UiWalletAccount, useWalletUiSigner } from '@wallet-ui/react'
import { useWalletUiSignAndSend } from '@wallet-ui/react-gill'
import { useMutation } from '@tanstack/react-query'
import { toastTx } from '@/components/toast-tx'
import { useSolauctions01AccountsInvalidate } from './use-solauctions01-accounts-invalidate'

export function useSolauctions01IncrementMutation({
  account,
  solauctions01,
}: {
  account: UiWalletAccount
  solauctions01: Solauctions01Account
}) {
  const invalidateAccounts = useSolauctions01AccountsInvalidate()
  const signAndSend = useWalletUiSignAndSend()
  const signer = useWalletUiSigner({ account })

  return useMutation({
    mutationFn: async () => await signAndSend(getIncrementInstruction({ solauctions01: solauctions01.address }), signer),
    onSuccess: async (tx) => {
      toastTx(tx)
      await invalidateAccounts()
    },
  })
}
