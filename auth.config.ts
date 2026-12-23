import type {NextAuthConfig} from 'next-auth';

// Edge-safe authentication configuration. Database-backed credential checks
// stay in auth.ts and are never bundled into middleware.
export default {
  trustHost:true,
  session:{strategy:'jwt'},
  pages:{signIn:'/admin/login'},
  providers:[],
} satisfies NextAuthConfig;
