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

export interface ProjectConfig {
  name: string
  link: string
  org: string
  techs: string[]
  description: string
}

export interface RemoteConfigClientState {
  heroSection: HeroSectionConfig
  stack: StackConfig
  projects: ProjectConfig[]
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
