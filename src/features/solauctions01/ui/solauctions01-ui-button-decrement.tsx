import { Solauctions01Account } from '@project/anchor'
import { UiWalletAccount } from '@wallet-ui/react'
import { Button } from '@/components/ui/button'

import { useSolauctions01DecrementMutation } from '../data-access/use-solauctions01-decrement-mutation'

export function Solauctions01UiButtonDecrement({ account, solauctions01 }: { account: UiWalletAccount; solauctions01: Solauctions01Account }) {
  const decrementMutation = useSolauctions01DecrementMutation({ account, solauctions01 })

  return (
    <Button variant="outline" onClick={() => decrementMutation.mutateAsync()} disabled={decrementMutation.isPending}>
      Decrement
    </Button>
  )
}
