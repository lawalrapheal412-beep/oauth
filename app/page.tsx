"use client";

import { signIn, signOut, useSession } from "next-auth/react";

export default function Home() {
  const { data: session } = useSession();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6">
      <h1 className="text-4xl font-bold">
        Google OIDC Authentication
      </h1>

      {session ? (
        <div className="flex flex-col items-center gap-4">
          <p>
            Welcome {session.user?.name}
          </p>

          <p>
            {session.user?.email}
          </p>

          <button
            onClick={() => signOut()}
            className="rounded bg-red-500 px-4 py-2 text-white"
          >
            Logout
          </button>
        </div>
      ) : (
        <button
          onClick={() => signIn("google")}
          className="rounded bg-blue-500 px-4 py-2 text-white"
        >
          Login with Google
        </button>
      )}
    </main>
  );
}
