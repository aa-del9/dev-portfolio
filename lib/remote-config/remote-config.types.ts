export interface HeroSectionConfig {
  title: string
  taglines: string[]
  description: string
}

export type StackConfig = Record<string, string[]>

export interface LogEntryConfig {
  date: string
  text: string
}

export interface LinkConfig {
  label: string
  href: string
}

export interface RemoteConfigClientState {
  heroSection: HeroSectionConfig
  stack: StackConfig
  log: LogEntryConfig[]
  links: LinkConfig[]
}

export interface RemoteConfigServerState {
  isAppDown: boolean
}

export interface RemoteConfigState {
  client: RemoteConfigClientState
  server: RemoteConfigServerState
}
