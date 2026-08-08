import type { NextRequest } from "next/server"
import { revalidatePath, revalidateTag } from "next/cache"

import { SEARCH_PARAM_KEYS } from "@/lib/constants/search-param-keys"
import { serverEnv } from "@/lib/env/server"

interface RevalidateRequestBody {
  tag?: string
  path?: string
  revalidateAll?: boolean
}

export const POST = async (request: NextRequest) => {
  let revalidated = false
  const secret = request.nextUrl.searchParams.get(
    SEARCH_PARAM_KEYS.SECRET_TOKEN,
  )

  if (secret !== serverEnv.REVALIDATE_SECRET_TOKEN) {
    return Response.json(
      { message: "Invalid secret on url query param" },
      {
        status: 401,
      },
    )
  }

  const { tag, path, revalidateAll }: RevalidateRequestBody =
    await request.json()

  if (tag) {
    revalidateTag(tag, { expire: 0 })
    revalidated = true
  }

  if (path) {
    revalidatePath(path)
    revalidated = true
  }

  if (revalidateAll) {
    revalidatePath("/", "layout")
    revalidated = true
  }

  return Response.json({ revalidated, now: Date.now() })
}
