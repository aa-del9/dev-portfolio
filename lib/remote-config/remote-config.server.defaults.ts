import type { RemoteConfigServerState } from "./remote-config.types"

import "server-only"

export const REMOTE_CONFIG_SERVER_DEFAULT_STATE: RemoteConfigServerState = {
  isAppDown: false,
}
