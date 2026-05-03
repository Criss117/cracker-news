import { ORPCError, os, type Route } from "@orpc/server";
import type { RequestHeadersPluginContext } from "@orpc/server/plugins";

export interface ORPCContext extends RequestHeadersPluginContext {}

export const o = os.$context<ORPCContext>();

export function publicProcedure(route: Route) {
  return o.route(route);
}

export function authedProcedure(route: Route) {
  return publicProcedure(route).use(({ next, context }) => {
    const deviceId = context.reqHeaders?.get("x-device-id");

    // if (!deviceId)
    //   throw new ORPCError("BAD_REQUEST", {
    //     message: "Missing device id",
    //   });

    return next({
      context: {
        ...context,
        auth: {
          deviceId,
        },
      },
    });
  });
}
