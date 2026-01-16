import { auth } from "~/server/auth";
import Link from "next/link";

export default async function Home() {
  const session = await auth();

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2 text-center">
          📚 Book Tracker
        </h1>

        <p className="text-center text-gray-600 mb-6">
          Track what you read, what you’re reading, and what’s next.
        </p>

        {session ? (
          <div className="space-y-4 text-center">
            <p className="text-gray-700">
              Welcome back,
              <span className="font-semibold block">
                {session.user?.email}
              </span>
            </p>

            <Link
              href="/books"
              className="block w-full rounded-lg bg-blue-600 px-4 py-2 text-white font-medium hover:bg-blue-700 transition"
            >
              View My Books
            </Link>

            <Link
              href="/api/auth/signout"
              className="block text-sm text-gray-500 underline hover:text-gray-700"
            >
              Sign out
            </Link>
          </div>
        ) : (
          <div className="space-y-4 text-center">
            <p className="text-gray-700">
              Sign in to start tracking your reading journey.
            </p>

            <Link
              href="/api/auth/signin"
              className="block w-full rounded-lg bg-blue-600 px-4 py-2 text-white font-medium hover:bg-blue-700 transition"
            >
              Sign in
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
