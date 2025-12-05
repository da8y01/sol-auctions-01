import { useSolana } from '@/components/solana/use-solana'
import { WalletDropdown } from '@/components/wallet-dropdown'
import { AppHero } from '@/components/app-hero'
import { Solauctions01UiButtonInitialize } from './ui/solauctions01-ui-button-initialize'
import { Solauctions01UiList } from './ui/solauctions01-ui-list'
import { Solauctions01UiProgramExplorerLink } from './ui/solauctions01-ui-program-explorer-link'
import { Solauctions01UiProgramGuard } from './ui/solauctions01-ui-program-guard'

export default function Solauctions01Feature() {
  const { account } = useSolana()

  return (
    <Solauctions01UiProgramGuard>
      <AppHero
        title="Solauctions01"
        subtitle={
          account
            ? "Initialize a new solauctions01 onchain by clicking the button. Use the program's methods (increment, decrement, set, and close) to change the state of the account."
            : 'Select a wallet to run the program.'
        }
      >
        <p className="mb-6">
          <Solauctions01UiProgramExplorerLink />
        </p>
        {account ? (
          <Solauctions01UiButtonInitialize account={account} />
        ) : (
          <div style={{ display: 'inline-block' }}>
            <WalletDropdown />
          </div>
        )}
      </AppHero>
      {account ? <Solauctions01UiList account={account} /> : null}
    </Solauctions01UiProgramGuard>
  )
}
