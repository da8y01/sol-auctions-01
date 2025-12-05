import { useSolana } from '@/components/solana/use-solana'
import { useQuery } from '@tanstack/react-query'
import { getSolauctions01ProgramAccounts } from '@project/anchor'
import { useSolauctions01AccountsQueryKey } from './use-solauctions01-accounts-query-key'

export function useSolauctions01AccountsQuery() {
  const { client } = useSolana()

  return useQuery({
    queryKey: useSolauctions01AccountsQueryKey(),
    queryFn: async () => await getSolauctions01ProgramAccounts(client.rpc),
  })
}
