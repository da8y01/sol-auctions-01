import { SOLAUCTIONS01_PROGRAM_ADDRESS } from '@project/anchor'
import { AppExplorerLink } from '@/components/app-explorer-link'
import { ellipsify } from '@wallet-ui/react'

export function Solauctions01UiProgramExplorerLink() {
  return <AppExplorerLink address={SOLAUCTIONS01_PROGRAM_ADDRESS} label={ellipsify(SOLAUCTIONS01_PROGRAM_ADDRESS)} />
}
