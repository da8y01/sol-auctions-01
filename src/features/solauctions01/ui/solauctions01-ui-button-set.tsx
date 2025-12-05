import { Solauctions01Account } from '@project/anchor'
import { UiWalletAccount } from '@wallet-ui/react'
import { Button } from '@/components/ui/button'

import { useSolauctions01SetMutation } from '@/features/solauctions01/data-access/use-solauctions01-set-mutation'

export function Solauctions01UiButtonSet({ account, solauctions01 }: { account: UiWalletAccount; solauctions01: Solauctions01Account }) {
  const setMutation = useSolauctions01SetMutation({ account, solauctions01 })

  return (
    <Button
      variant="outline"
      onClick={() => {
        const value = window.prompt('Set value to:', solauctions01.data.count.toString() ?? '0')
        if (!value || parseInt(value) === solauctions01.data.count || isNaN(parseInt(value))) {
          return
        }
        return setMutation.mutateAsync(parseInt(value))
      }}
      disabled={setMutation.isPending}
    >
      Set
    </Button>
  )
}
