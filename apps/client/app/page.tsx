import { prisma } from "@repo/database";

export default async function Home() {
  const users = await prisma.user.findMany();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <main className="max-w-3xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-black dark:text-white mb-2">
            Users
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400">
            Total users: {users.length}
          </p>
        </div>

        {users.length === 0 ? (
          <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 text-center">
            <p className="text-zinc-600 dark:text-zinc-400">
              No users found. Create one to get started!
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {users.map((user) => (
              <div
                key={user.id}
                className="bg-white dark:bg-zinc-900 rounded-lg p-6 border border-zinc-200 dark:border-zinc-800"
              >
                <h2 className="text-xl font-semibold text-black dark:text-white mb-2">
                  {user.name || "Unnamed User"}
                </h2>
                <p className="text-zinc-600 dark:text-zinc-400 mb-2">
                  {user.email || "No email"}
                </p>
                <p className="text-sm text-zinc-500 dark:text-zinc-500">
                  ID: {user.id}
                </p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
