import { initTRPC, TRPCError } from "@trpc/server";
import SuperJSON from "superjson";
import { auth } from "~/server/auth";
import { prisma } from "~/server/db";

export const createTRPCContext = async () => {
  const session = await auth();

  return {
    session,
    prisma,
  };
};

type Context = Awaited<ReturnType<typeof createTRPCContext>>;

const t = initTRPC.context<Context>().create({
  transformer: SuperJSON,
});

export const createTRPCRouter = t.router;
export const publicProcedure = t.procedure;

export const protectedProcedure = t.procedure.use(({ ctx, next }) => {
  if (!ctx.session?.user?.id) {
    throw new TRPCError({ code: "UNAUTHORIZED" });
  }

  return next({
    ctx,
  });
});
