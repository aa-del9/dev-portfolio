import type { RemoteConfigState } from "./remote-config.types"

import { unstable_cache as cache } from "next/cache"

import { REVALIDATE_TAGS } from "@/lib/constants/revalidate-tags"
import { ONE_HOUR_IN_SECONDS } from "@/lib/constants/time"
import { fetchRemoteConfigState } from "./remote-config.utils"
import "server-only"

/**
 * Fetches and caches the Firebase Remote Config template.
 * @returns RemoteConfigState - Transformed remote config template.
 */
export const getRemoteConfigState: () => Promise<RemoteConfigState> = cache(
  fetchRemoteConfigState,
  ["remote-config-state"],
  {
    tags: [REVALIDATE_TAGS.REMOTE_CONFIG],
    revalidate: ONE_HOUR_IN_SECONDS,
  },
)
