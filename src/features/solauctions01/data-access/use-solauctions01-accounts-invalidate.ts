import { useQueryClient } from '@tanstack/react-query'
import { useSolauctions01AccountsQueryKey } from './use-solauctions01-accounts-query-key'

export function useSolauctions01AccountsInvalidate() {
  const queryClient = useQueryClient()
  const queryKey = useSolauctions01AccountsQueryKey()

  return () => queryClient.invalidateQueries({ queryKey })
}
