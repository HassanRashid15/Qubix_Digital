export const authConfig = {
  providers: ['email', 'google', 'github'] as const,
  callbacks: {
    signIn: async ({ user, account }: any) => {
      // Custom sign-in logic
      return true
    },
    redirect: async ({ url, baseUrl }: any) => {
      // Custom redirect logic
      return baseUrl
    },
  },
  pages: {
    signIn: '/auth/signin',
    signUp: '/auth/signup',
    error: '/auth/error',
  },
}
