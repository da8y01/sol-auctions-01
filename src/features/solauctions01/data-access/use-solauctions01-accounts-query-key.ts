import { useSolana } from '@/components/solana/use-solana'

export function useSolauctions01AccountsQueryKey() {
  const { cluster } = useSolana()

  return ['solauctions01', 'accounts', { cluster }]
}
