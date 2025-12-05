import { Solauctions01Account } from '@project/anchor'
import { UiWalletAccount } from '@wallet-ui/react'
import { Button } from '@/components/ui/button'

import { useSolauctions01CloseMutation } from '@/features/solauctions01/data-access/use-solauctions01-close-mutation'

export function Solauctions01UiButtonClose({ account, solauctions01 }: { account: UiWalletAccount; solauctions01: Solauctions01Account }) {
  const closeMutation = useSolauctions01CloseMutation({ account, solauctions01 })

  return (
    <Button
      variant="destructive"
      onClick={() => {
        if (!window.confirm('Are you sure you want to close this account?')) {
          return
        }
        return closeMutation.mutateAsync()
      }}
      disabled={closeMutation.isPending}
    >
      Close
    </Button>
  )
}
