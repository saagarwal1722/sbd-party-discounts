import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
const COOKIE="sbd_party_editor";
function signature(expiry:string){const secret=process.env.APP_PASSWORD||"";return createHmac("sha256",secret).update("sbd-party-editor:"+expiry).digest("hex")}
export function isEditorToken(token?:string){if(!token||!process.env.APP_PASSWORD)return false;const [expiry,sig]=token.split(".");if(!expiry||!sig||Number(expiry)<Date.now())return false;const expected=signature(expiry);try{return timingSafeEqual(Buffer.from(sig),Buffer.from(expected))}catch{return false}}
export async function editorUnlocked(){const jar=await cookies();return isEditorToken(jar.get(COOKIE)?.value)}
export async function setEditorCookie(){const jar=await cookies();const expiry=String(Date.now()+12*60*60*1000);jar.set(COOKIE,expiry+"."+signature(expiry),{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"strict",path:"/",maxAge:12*60*60})}
export async function clearEditorCookie(){const jar=await cookies();jar.delete(COOKIE)}
export {COOKIE};