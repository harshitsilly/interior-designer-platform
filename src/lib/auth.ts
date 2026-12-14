import { compare } from "bcryptjs";
import { type NextAuthOptions, getServerSession } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

import { prisma } from "@/lib/prisma";

export const APP_ROLES = ["CONTRACTOR", "LABOR", "USER"] as const;
export type AppUserRole = (typeof APP_ROLES)[number];

type BootstrapSessionUser = {
  id: string;
  name?: string | null;
  email?: string | null;
  role: AppUserRole;
};

export type SessionDiagnostics = {
  authenticated: boolean;
  source: "nextauth" | "mock" | "none";
  user: BootstrapSessionUser | null;
  allowMockSession: boolean;
  bootstrapEnv: {
    MOCK_USER_ID: string | null;
    MOCK_USER_NAME: string | null;
    MOCK_USER_EMAIL: string | null;
    MOCK_USER_ROLE: string | null;
  };
};

function parseBootstrapRole(value: string | null | undefined): AppUserRole {
  if (!value) return "CONTRACTOR";

  const normalized = value.toUpperCase();
  if (normalized === "CONTRACTOR") return "CONTRACTOR";
  if (normalized === "LABOR") return "LABOR";
  if (normalized === "USER") return "USER";

  return "CONTRACTOR";
}

export function stagingEnabled() {
  return process.env.VERCEL === "1" &&
    process.env.VERCEL_GIT_COMMIT_REF === "staging/one-click-roles";
}

const stagingAccounts = [
  { role: "CONTRACTOR", id: "bootstrap-contractor", email: "contractor@local.dev" },
  { role: "LABOR", id: "bootstrap-labor", email: "labor@local.dev" },
  { role: "USER", id: "bootstrap-user", email: "user@local.dev" },
] as const;

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    ...(stagingEnabled() ? [CredentialsProvider({
      id: "staging",
      name: "Staging workspace",
      credentials: { role: { label: "Test role", type: "text" } },
      async authorize(credentials) {
        const test = stagingAccounts.find(item => item.role === credentials?.role);
        if (!stagingEnabled() || !test) return null;
        const user = await prisma.user.findUnique({
          where: { id: test.id },
          select: { id: true, name: true, role: true, email: true },
        });
        if (!user || user.role !== test.role || user.email !== test.email) return null;
        return user;
      },
    })] : []),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
        role: { label: "Account type", type: "text" },
      },
      async authorize(credentials) {
        const email = credentials?.email?.trim().toLowerCase();
        const password = credentials?.password;

        if (!email || !password) {
          return null;
        }

        const user = await prisma.user.findUnique({
          where: { email },
        });

        if (
          !user ||
          !user.passwordHash ||
          (credentials.role && credentials.role !== user.role)
        ) {
          return null;
        }

        const validPassword = await compare(password, user.passwordHash);

        if (!validPassword) {
          return null;
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, account }) {
      if (account?.provider === "staging") token.staging = true;
      if (token.staging && !stagingEnabled()) return {};
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = (token.id as string) ?? "";
        session.user.role = (token.role as AppUserRole) ?? "CONTRACTOR";
      }
      return session;
    },
  },
};

export async function getAuthSession() {
  const session = await getServerSession(authOptions);

  if (session?.user?.id && session.user.role) {
    return session;
  }

  if (process.env.ALLOW_MOCK_SESSION === "true") {
    const fallbackUser: BootstrapSessionUser = {
      id: process.env.MOCK_USER_ID ?? "bootstrap-contractor",
      name: process.env.MOCK_USER_NAME ?? "Bootstrap User",
      email: process.env.MOCK_USER_EMAIL ?? "bootstrap@local.dev",
      role: parseBootstrapRole(process.env.MOCK_USER_ROLE),
    };

    return {
      user: fallbackUser,
      expires: new Date(Date.now() + 1000 * 60 * 60).toISOString(),
    };
  }

  return null;
}

export async function getSessionDiagnostics(): Promise<SessionDiagnostics> {
  const session = await getServerSession(authOptions);
  const allowMockSession = process.env.ALLOW_MOCK_SESSION === "true";

  if (session?.user?.id && session.user.role) {
    return {
      authenticated: true,
      source: "nextauth",
      user: {
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
        role: session.user.role,
      },
      allowMockSession,
      bootstrapEnv: {
        MOCK_USER_ID: process.env.MOCK_USER_ID ?? null,
        MOCK_USER_NAME: process.env.MOCK_USER_NAME ?? null,
        MOCK_USER_EMAIL: process.env.MOCK_USER_EMAIL ?? null,
        MOCK_USER_ROLE: process.env.MOCK_USER_ROLE ?? null,
      },
    };
  }

  if (allowMockSession) {
    return {
      authenticated: true,
      source: "mock",
      user: {
        id: process.env.MOCK_USER_ID ?? "bootstrap-contractor",
        name: process.env.MOCK_USER_NAME ?? "Bootstrap User",
        email: process.env.MOCK_USER_EMAIL ?? "bootstrap@local.dev",
        role: parseBootstrapRole(process.env.MOCK_USER_ROLE),
      },
      allowMockSession,
      bootstrapEnv: {
        MOCK_USER_ID: process.env.MOCK_USER_ID ?? null,
        MOCK_USER_NAME: process.env.MOCK_USER_NAME ?? null,
        MOCK_USER_EMAIL: process.env.MOCK_USER_EMAIL ?? null,
        MOCK_USER_ROLE: process.env.MOCK_USER_ROLE ?? null,
      },
    };
  }

  return {
    authenticated: false,
    source: "none",
    user: null,
    allowMockSession,
    bootstrapEnv: {
      MOCK_USER_ID: process.env.MOCK_USER_ID ?? null,
      MOCK_USER_NAME: process.env.MOCK_USER_NAME ?? null,
      MOCK_USER_EMAIL: process.env.MOCK_USER_EMAIL ?? null,
      MOCK_USER_ROLE: process.env.MOCK_USER_ROLE ?? null,
    },
  };
}
