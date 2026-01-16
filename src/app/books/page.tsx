"use client";

import { useState } from "react";
import { api } from "~/trpc/react";
import { signOut } from "next-auth/react";
import { BookStatus } from "@prisma/client";

export default function BooksPage() {
  const utils = api.useUtils(); // tRPC utilities for cache invalidation

  const { data: books, isLoading } = api.book.myBooks.useQuery(); // Fetch user's books

  // Add a new book
  const addBook = api.book.add.useMutation({
    onSuccess: async () => {
      setTitle("");
      setAuthor("");               // Clear form fields
      await utils.book.myBooks.invalidate(); // Refresh book list
    },
  });

  // Update the status of a book
  const updateStatus = api.book.updateStatus.useMutation({
    onSuccess: async () => {
      await utils.book.myBooks.invalidate(); // Refresh book list
    },
  });

  // Delete a book
  const deleteBook = api.book.delete.useMutation({
    onSuccess: async () => {
      await utils.book.myBooks.invalidate(); // Refresh book list
    },
  });

  const [title, setTitle] = useState("");   // Book title input state
  const [author, setAuthor] = useState(""); // Book author input state

  return (
    <main className="mx-auto max-w-4xl p-6">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">
            📚 My Book Tracker
          </h1>
          <p className="text-gray-500">
            Track what you’re reading or finished
          </p>
        </div>

        <button
          onClick={() => signOut({ callbackUrl: "/login" })} // Sign out user
          className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* Add Book Form */}
      <div className="mb-10 rounded-2xl bg-white p-6 shadow">
        <h2 className="mb-4 text-lg font-semibold">➕ Add a new book</h2>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            addBook.mutate({ title, author }); // Trigger addBook mutation
          }}
          className="grid gap-4 sm:grid-cols-2"
        >
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Book title"
            className="rounded border px-3 py-2"
            required
          />

          <input
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Author"
            className="rounded border px-3 py-2"
            required
          />

          <button
            type="submit"
            disabled={addBook.isPending}
            className="col-span-full rounded bg-blue-600 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {addBook.isPending ? "Adding..." : "Add Book"}
          </button>
        </form>
      </div>

      {/* Book List */}
      <section>
        <h2 className="mb-4 text-2xl font-bold">📖 My Books</h2>

        {isLoading && <p>Loading...</p>} {/* Show loading state */}

        {!isLoading && books?.length === 0 && (
          <p className="italic text-gray-500">No books yet</p>
        )}

        <ul className="grid gap-4 sm:grid-cols-2">
          {books?.map((book) => (
            <li
              key={book.id}
              className="rounded-xl border bg-white p-5 shadow-sm"
            >
              <h3 className="text-lg font-semibold">{book.title}</h3>
              <p className="text-sm text-gray-600">by {book.author}</p>

              {/* Status dropdown */}
              <select
                value={book.status}
                onChange={(e) =>
                  updateStatus.mutate({
                    id: book.id,
                    status: e.target.value as BookStatus,
                  })
                }
                className="mt-3 rounded border px-2 py-1 text-sm"
              >
                <option value={BookStatus.TO_READ}>TO READ</option>
                <option value={BookStatus.READING}>READING</option>
                <option value={BookStatus.COMPLETED}>COMPLETED</option>
              </select>

              {/* Delete button */}
              <button
                onClick={() => deleteBook.mutate({ id: book.id })}
                className="mt-3 block text-sm text-red-600 hover:underline"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
