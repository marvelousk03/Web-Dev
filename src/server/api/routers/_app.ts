import { createTRPCRouter } from "../trpc";
import { bookRouter } from "./book";
import { authRouter } from "./auth";

// Combine all individual routers (auth, book) into a single app router
export const appRouter = createTRPCRouter({
  auth: authRouter,   // Routes for authentication (register, login, etc.)
  book: bookRouter,   // Routes for book CRUD operations
});

export type AppRouter = typeof appRouter;

// ✅ Summary: This file consolidates all API routers into one main app router. It allows the frontend to call both auth and book APIs via tRPC.
