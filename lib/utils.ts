export const cn=(...v:(string|false|null|undefined)[])=>v.filter(Boolean).join(' ');
export const formatDate=(d:Date|string)=>new Intl.DateTimeFormat('en',{dateStyle:'medium'}).format(new Date(d));
export const readingTime=(s:string)=>Math.max(1,Math.ceil(s.replace(/<[^>]*>/g,'').split(/\s+/).length/220));
export function makeReference(){const y=new Date().getFullYear();return `GEH-${y}-${crypto.randomUUID().slice(0,8).toUpperCase()}`}
