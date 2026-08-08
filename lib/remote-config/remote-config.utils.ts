import type { ServiceAccount } from "firebase-admin"

import type {
  ExplicitParameterValue,
  ParameterValueType,
  RemoteConfigTemplate,
} from "firebase-admin/remote-config"
import type {
  RemoteConfigClientState,
  RemoteConfigServerState,
} from "./remote-config.types"
import { cert, getApp, getApps, initializeApp } from "firebase-admin/app"
import { getRemoteConfig } from "firebase-admin/remote-config"

import { serverEnv } from "@/lib/env/server"
import { typedObjectEntries } from "@/lib/object"
import { REMOTE_CONFIG_CLIENT_DEFAULT_STATE } from "./remote-config.client.defaults"
import { MAIN_REMOTE_CONFIG_APP_NAME } from "./remote-config.constants"
import { REMOTE_CONFIG_KEY_MAP } from "./remote-config.keys"
import { REMOTE_CONFIG_SERVER_DEFAULT_STATE } from "./remote-config.server.defaults"
import "server-only"

type RemoteConfigStateKey =
  | keyof RemoteConfigClientState
  | keyof RemoteConfigServerState

/**
 * Returns an existing named Firebase Admin app, or initializes one if it
 * doesn't exist yet. `firebase-admin` keeps initialized apps in a process-wide
 * registry, so re-calling `initializeApp` with the same name throws.
 */
const getOrInitApp = (name: string, credential: ServiceAccount) => {
  if (getApps().some((app) => app?.name === name)) {
    return getApp(name)
  }
  return initializeApp({ credential: cert(credential) }, name)
}

const parseValue = <T>(
  value: string,
  defaultValue: T,
  parameterType?: ParameterValueType,
) => {
  try {
    switch (parameterType) {
      case "BOOLEAN":
        return value === "true"
      case "NUMBER":
        return Number(value)
      case "JSON":
        return JSON.parse(value)
      case "STRING":
      default:
        return value
    }
  } catch {
    return defaultValue
  }
}

const getValuesFromTemplate = (template: RemoteConfigTemplate) => {
  const parseValueWithTemplate = <T>(
    stateKey: RemoteConfigStateKey,
    defaultValue: T,
  ) => {
    const parameterKey = REMOTE_CONFIG_KEY_MAP[stateKey]
    const parameter = template.parameters[parameterKey]

    const parameterType = parameter?.valueType
    const parameterValue = (
      parameter?.defaultValue as ExplicitParameterValue | undefined
    )?.value

    if (parameterValue)
      return parseValue(parameterValue, defaultValue, parameterType) as T

    return defaultValue
  }

  const buildState = <
    S extends RemoteConfigClientState | RemoteConfigServerState,
  >(
    defaults: S,
  ) => {
    const state = structuredClone(defaults)
    for (const [key, value] of typedObjectEntries(state)) {
      state[key] = parseValueWithTemplate(key as RemoteConfigStateKey, value)
    }
    return state
  }

  return {
    client: buildState(REMOTE_CONFIG_CLIENT_DEFAULT_STATE),
    server: buildState(REMOTE_CONFIG_SERVER_DEFAULT_STATE),
  }
}

export const fetchRemoteConfigState = async () => {
  const adminConfig: ServiceAccount = {
    projectId: serverEnv.FIREBASE_PROJECT_ID,
    clientEmail: serverEnv.FIREBASE_CLIENT_EMAIL,
    privateKey: serverEnv.FIREBASE_ADMIN_PRIVATE_KEY,
  }

  try {
    const mainApp = getOrInitApp(MAIN_REMOTE_CONFIG_APP_NAME, adminConfig)

    const template = await getRemoteConfig(mainApp).getTemplate()

    return getValuesFromTemplate(template)
  } catch {
    return {
      client: REMOTE_CONFIG_CLIENT_DEFAULT_STATE,
      server: REMOTE_CONFIG_SERVER_DEFAULT_STATE,
    }
  }
}
