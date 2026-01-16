import { initTRPC } from "@trpc/server";
import { auth } from "~/server/auth";
import { prisma } from "~/server/db";

export const createTRPCContext = async (_opts: { headers: Headers }) => {
  const session = await auth();

  return {
    session,
    prisma,
  };
};

type Context = Awaited<ReturnType<typeof createTRPCContext>>;

const t = initTRPC.context<Context>().create();

export const createTRPCRouter = t.router;
export const publicProcedure = t.procedure;

export const protectedProcedure = t.procedure.use(({ ctx, next }) => {
  if (!ctx.session?.user) {
    throw new Error("UNAUTHORIZED");
  }

  return next({
    ctx,
  });
});
