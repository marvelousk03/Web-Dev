import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "~/server/api/trpc";
import { BookStatus } from "@prisma/client";

export const bookRouter = createTRPCRouter({
  // ➕ ADD BOOK
  add: protectedProcedure
    .input(
      z.object({
        title: z.string().min(1),
        author: z.string().min(1),
        status: z.nativeEnum(BookStatus).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.session!.user!.id;

      return ctx.prisma.book.create({
        data: {
          title: input.title,
          author: input.author,
          status: input.status ?? BookStatus.TO_READ,
          user: {
            connect: {
              id: userId,
            },
          },
        },
      });
    }),

  // 📚 LIST MY BOOKS
  myBooks: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.session!.user!.id;

    return ctx.prisma.book.findMany({
      where: {
        userId,
      },
      orderBy: { createdAt: "desc" },
    });
  }),

  // 🔄 UPDATE STATUS
  updateStatus: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        status: z.nativeEnum(BookStatus),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.session!.user!.id;

      return ctx.prisma.book.update({
        where: {
          id_userId: {
            id: input.id,
            userId,
          },
        },
        data: {
          status: input.status,
        },
      });

    }),

  // ❌ DELETE BOOK
    delete: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.session!.user!.id;

      return ctx.prisma.book.delete({
        where: {
          id_userId: {
            id: input.id,
            userId,
          },
        },
      });
    }),
});

