import { DeviceStore } from "@/lib/storage/device.store";
import type { AppRouterClient } from "@cracker_news/api";
import { env } from "@cracker_news/env/native";
import { createORPCClient } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import { createTanstackQueryUtils } from "@orpc/tanstack-query";

export const link = new RPCLink({
  url: `${env.EXPO_PUBLIC_SERVER_URL}/rpc`,
  fetch: async (request, init) => {
    const headers = new Headers(request.headers);

    const deviceId = await DeviceStore.getId();

    headers.set("x-device-id", deviceId);

    return fetch(new Request(request, { ...init, headers }));
  },
});

export const client: AppRouterClient = createORPCClient(link);

export const orpc = createTanstackQueryUtils(client);
