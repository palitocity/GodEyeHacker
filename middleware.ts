import NextAuth from 'next-auth';
import {NextResponse} from 'next/server';
import authConfig from '@/auth.config';

const {auth}=NextAuth(authConfig);

export default auth(req=>{
  // cPanel/Passenger terminates TLS before forwarding to Node. Trust its
  // forwarding header and redirect before rendering any application route.
  const forwardedProtocol=req.headers.get('x-forwarded-proto')?.split(',')[0].trim().toLowerCase();
  if(forwardedProtocol==='http'){
    const secureUrl=req.nextUrl.clone();
    secureUrl.protocol='https:';
    secureUrl.port='';
    return NextResponse.redirect(secureUrl,308);
  }

  if(req.nextUrl.pathname.startsWith('/admin')&&!req.nextUrl.pathname.startsWith('/admin/login')&&!req.auth){
    return NextResponse.redirect(new URL('/admin/login',req.url));
  }
});

export const config={matcher:['/((?!_next/static|_next/image|favicon.ico).*)']};
