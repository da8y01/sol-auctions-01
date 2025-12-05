import { Button } from '@/components/ui/button'
import { UiWalletAccount } from '@wallet-ui/react'

import { useSolauctions01InitializeMutation } from '@/features/solauctions01/data-access/use-solauctions01-initialize-mutation'

export function Solauctions01UiButtonInitialize({ account }: { account: UiWalletAccount }) {
  const mutationInitialize = useSolauctions01InitializeMutation({ account })

  return (
    <Button onClick={() => mutationInitialize.mutateAsync()} disabled={mutationInitialize.isPending}>
      Initialize Solauctions01 {mutationInitialize.isPending && '...'}
    </Button>
  )
}
