import { createTRPCRouter } from "~/server/api/trpc";
import { authRouter } from "./routers/auth";
import { bookRouter } from "./routers/book";

export const appRouter = createTRPCRouter({
  auth: authRouter,
  book: bookRouter,
});

export type AppRouter = typeof appRouter;
