import { os } from "@orpc/server";
import type { RequestHeadersPluginContext } from "@orpc/server/plugins";

export interface ORPCContext extends RequestHeadersPluginContext {}

export const o = os.$context<ORPCContext>();

export const publicProcedure = o;

export const authedProcedure = o.use(({ next, context }) => {
  const deviceId = context.reqHeaders?.get("x-device-id");

  console.log({ deviceId });

  // if (!deviceId)
  //   throw new ORPCError("BAD_REQUEST", {
  //     message: "Missing device id",
  //   });

  return next({
    context: {
      ...context,
      deviceId,
    },
  });
});
