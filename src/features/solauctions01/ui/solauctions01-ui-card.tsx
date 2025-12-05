import { Solauctions01Account } from '@project/anchor'
import { ellipsify, UiWalletAccount } from '@wallet-ui/react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AppExplorerLink } from '@/components/app-explorer-link'
import { Solauctions01UiButtonClose } from './solauctions01-ui-button-close'
import { Solauctions01UiButtonDecrement } from './solauctions01-ui-button-decrement'
import { Solauctions01UiButtonIncrement } from './solauctions01-ui-button-increment'
import { Solauctions01UiButtonSet } from './solauctions01-ui-button-set'

export function Solauctions01UiCard({ account, solauctions01 }: { account: UiWalletAccount; solauctions01: Solauctions01Account }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Solauctions01: {solauctions01.data.count}</CardTitle>
        <CardDescription>
          Account: <AppExplorerLink address={solauctions01.address} label={ellipsify(solauctions01.address)} />
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex gap-4 justify-evenly">
          <Solauctions01UiButtonIncrement account={account} solauctions01={solauctions01} />
          <Solauctions01UiButtonSet account={account} solauctions01={solauctions01} />
          <Solauctions01UiButtonDecrement account={account} solauctions01={solauctions01} />
          <Solauctions01UiButtonClose account={account} solauctions01={solauctions01} />
        </div>
      </CardContent>
    </Card>
  )
}
