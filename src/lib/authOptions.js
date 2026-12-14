import { LoginUser } from "@/actions/server/Auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { collections, dbConnect } from "./dbConnect";

export const authOptions = {
  session: {
    strategy: "jwt",
  },

  // Configure one or more authentication providers
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        // username: { label: "Username", type: "text", placeholder: "jsmith" },
        // password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        const user = await LoginUser(credentials);
        return user;
      },
    }),

    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],

  callbacks: {
    async signIn({ user, account }) {
      const userCollection = await dbConnect(collections.USERS);

      const isExistUser = await userCollection.findOne({
        email: user.email,
        provider: account.provider,
      });

      if (isExistUser) {
        return (
          isExistUser.isActive !== false && isExistUser.isSuspended !== true
        );
      }

      const currentDate = new Date();

      const newUser = {
        provider: account.provider,
        name: user.name,
        email: user.email,
        image: user.image,
        role: "user",
        isActive: true,
        isSuspended: false,
        createdAt: currentDate,
        updatedAt: currentDate,
      };

      const result = await userCollection.insertOne(newUser);

      return result.acknowledged;
    },

    async session({ session, user, token }) {
      if (token) {
        session.role = token?.role;
        session.email = token?.email;
        session.provider = token?.provider;
        session.id = token.id;

        session.user.role = token?.role;
        session.user.id = token?.id;
        session.user.image = token?.image || "";

        session.isActive = token?.isActive;
        session.isSuspended = token?.isSuspended;
      }

      return session;
    },

    async jwt({ token, user, account, profile, isNewUser }) {
      if (user) {
        if (account?.provider === "google") {
          const userCollection = await dbConnect(collections.USERS);

          const dbuser = await userCollection.findOne({
            email: user.email,
            provider: account.provider,
          });

          if (dbuser) {
            token.id = dbuser._id.toString();
            token.role = dbuser.role;
            token.email = dbuser.email;
            token.provider = dbuser.provider;
            token.image = dbuser.image || "";
            token.isActive = dbuser.isActive !== false;
            token.isSuspended = dbuser.isSuspended === true;
          }
        } else {
          token.id = user?.id;
          token.role = user?.role;
          token.email = user?.email;
          token.provider = account?.provider;
          token.image = user?.image || "";
          token.isActive = user?.isActive !== false;
          token.isSuspended = user?.isSuspended === true;
        }
      }

      return token;
    },
  },
};
