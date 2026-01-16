import { auth } from "~/server/auth";
import { redirect } from "next/navigation";

export default async function BooksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  // 🔐 Protect /books route
  if (!session) {
    redirect("/api/auth/signin");
  }

  return (
    <section className="min-h-screen bg-gray-100">
      {children}
    </section>
  );
}
