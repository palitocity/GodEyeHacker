import type { Config } from 'tailwindcss';
export default {content:['./app/**/*.{ts,tsx}','./components/**/*.{ts,tsx}'],theme:{extend:{colors:{ink:'#050505',panel:'#0d0d0d',lime:'#00ff88',cyan:'#00e5ff'},boxShadow:{glow:'0 0 30px rgba(0,255,136,.12)'},fontFamily:{mono:['var(--font-mono)']}}},plugins:[]} satisfies Config;
