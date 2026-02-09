// // auth.ts
// import type { AuthOptions, Session } from "next-auth";
// import GitHubProvider from "next-auth/providers/github";
// import CredentialsProvider from "next-auth/providers/credentials";
// import { PrismaAdapter } from "@next-auth/prisma-adapter"
// import prisma from "@/lib/prisma";
// import type { JWT } from "next-auth/jwt";
// import bcrypt from "bcryptjs";

// export const authOptions: AuthOptions = {
// 	adapter: PrismaAdapter(prisma),
// 	providers: [
// 		CredentialsProvider({
// 			credentials: {
// 				email: {
// 					label: "Email",
// 					type: "text",
// 					placeholder: "email",
// 				},
// 				password: { 
// 					label: "Password", 
// 					type: "password",
// 					placeholder: "password"
// 				},
// 			},
// 			async authorize(credentials) {
// 				if (!credentials?.email || !credentials?.password) {
// 					throw new Error("Email and password are required");
// 				}

// 				const user = await prisma.user.findUnique({
// 					where: { email: credentials.email },
// 				});

// 				if (!user || !user.password) {
// 					throw new Error("Invalid email or password");
// 				}

// 				const isPasswordValid = await bcrypt.compare(
// 					credentials.password,
// 					user.password
// 				);

// 				if (!isPasswordValid) {
// 					throw new Error("Invalid email or password");
// 				}

// 				return {
// 					id: user.id.toString(),
// 					email: user.email,
// 					name: user.name,
// 					image: user.image,
// 				};
// 			},
// 		}),
//         GitHubProvider({
//             clientId: process.env.GITHUB_CLIENT_ID as string,
//             clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
// 			allowDangerousEmailAccountLinking: true,
// 			authorization: {
// 				params: {
// 					scope: "read:user user:email",
// 				},
// 			},
//         }),
// 	],
// 	callbacks: {
// 		async session({ session, token }): Promise<Session> {
// 			if (session.user) {
// 				(session.user as any).id = token.sub;
// 			}
// 			return session;
// 		},
// 	},

// };

import type { NextAuthOptions } from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),

  pages: {
    signIn: "/login",
    error: "/login",
  },

  providers: [
    CredentialsProvider({
      name: "Credentials",

      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials, req) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Нет email или пароля");
        }

        const user = await prisma.user.findUnique({
          where: { email: credentials.email },
        });

        // ❗ пользователь не найден
        if (!user) {
          throw new Error("Пользователь не найден");
        }

        // ❗ пользователь зарегистрирован через OAuth
        if (!user.password) {
          throw new Error("Используйте вход через GitHub");
        }

        const isValid = await bcrypt.compare(
          credentials.password,
          user.password
        );

        if (!isValid) {
          throw new Error("Неверный пароль");
        }

        return {
          id: user.id.toString(),
          email: user.email,
          name: user.name,
          image: user.image,
        };
      },
    }),

    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
      allowDangerousEmailAccountLinking: true,
    }),
  ],

  session: {
    strategy: "jwt",
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.sub = user.id;
      }
      return token;
    },

    async session({ session, token }) {
      if (session.user && token.sub) {
        (session.user as any).id = token.sub;
      }
      return session;
    },
  },
};
