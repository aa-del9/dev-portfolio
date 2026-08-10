import type { REMOTE_CONFIG_CLIENT_DEFAULT_STATE } from "./remote-config.client.defaults"
import type { REMOTE_CONFIG_SERVER_DEFAULT_STATE } from "./remote-config.server.defaults"

// camelCase state key -> snake_case Firebase Remote Config parameter name.
export const REMOTE_CONFIG_KEY_MAP: Record<
  | keyof typeof REMOTE_CONFIG_CLIENT_DEFAULT_STATE
  | keyof typeof REMOTE_CONFIG_SERVER_DEFAULT_STATE,
  string
> = {
  heroSection: "hero_section",
  stack: "stack",
  projects: "projects",
  log: "log",
  links: "links",
  isAppDown: "is_app_down",
} as const
