const hits=new Map<string,{count:number;reset:number}>();
export function rateLimit(key:string,limit=5,windowMs=60_000){const now=Date.now();const old=hits.get(key);if(!old||old.reset<now){hits.set(key,{count:1,reset:now+windowMs});return true}if(old.count>=limit)return false;old.count++;return true}
