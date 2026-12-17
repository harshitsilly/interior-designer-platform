import { isStaging } from "./stage-mode";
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

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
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
          (user.id.startsWith("qa-stage-") && !isStaging()) ||
          (credentials.role && credentials.role !== user.role)
        ) {
          return null;
        }

        if (
          user.role === "CONTRACTOR" &&
          (
            await prisma.$queryRaw<
              { blocked: boolean }[]
            >`SELECT EXISTS(SELECT 1 FROM interior_ops.workspaces WHERE owner_id=${user.id} AND status='suspended') AS blocked`
          )[0]?.blocked
        )
          return null;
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
    async jwt({ token, user }) {
      if (typeof token.id === "string" && token.id.startsWith("qa-stage-") && !isStaging()) return {};
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      if (
        !user &&
        token.role === "CONTRACTOR" &&
        typeof token.id === "string"
      ) {
        const [row] = await prisma.$queryRaw<
          { blocked: boolean }[]
        >`SELECT EXISTS(SELECT 1 FROM interior_ops.workspaces WHERE owner_id=${token.id} AND status='suspended') AS blocked`;
        if (row.blocked) return {};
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
