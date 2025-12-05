import { Solauctions01UiCard } from './solauctions01-ui-card'
import { useSolauctions01AccountsQuery } from '@/features/solauctions01/data-access/use-solauctions01-accounts-query'
import { UiWalletAccount } from '@wallet-ui/react'

export function Solauctions01UiList({ account }: { account: UiWalletAccount }) {
  const solauctions01AccountsQuery = useSolauctions01AccountsQuery()

  if (solauctions01AccountsQuery.isLoading) {
    return <span className="loading loading-spinner loading-lg"></span>
  }

  if (!solauctions01AccountsQuery.data?.length) {
    return (
      <div className="text-center">
        <h2 className={'text-2xl'}>No accounts</h2>
        No accounts found. Initialize one to get started.
      </div>
    )
  }

  return (
    <div className="grid lg:grid-cols-2 gap-4">
      {solauctions01AccountsQuery.data?.map((solauctions01) => (
        <Solauctions01UiCard account={account} key={solauctions01.address} solauctions01={solauctions01} />
      ))}
    </div>
  )
}
