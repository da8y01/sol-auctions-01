import { Solauctions01Account } from '@project/anchor'
import { UiWalletAccount } from '@wallet-ui/react'
import { Button } from '@/components/ui/button'
import { useSolauctions01IncrementMutation } from '../data-access/use-solauctions01-increment-mutation'

export function Solauctions01UiButtonIncrement({ account, solauctions01 }: { account: UiWalletAccount; solauctions01: Solauctions01Account }) {
  const incrementMutation = useSolauctions01IncrementMutation({ account, solauctions01 })

  return (
    <Button variant="outline" onClick={() => incrementMutation.mutateAsync()} disabled={incrementMutation.isPending}>
      Increment
    </Button>
  )
}
