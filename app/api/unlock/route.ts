import { NextRequest, NextResponse } from "next/server";
import { clearEditorCookie, editorUnlocked, setEditorCookie } from "@/lib/editor-auth";
export const runtime="nodejs";
export async function GET(){return NextResponse.json({unlocked:await editorUnlocked()})}
export async function POST(req:NextRequest){const {password}=await req.json();const expected=process.env.APP_PASSWORD;if(!expected)return NextResponse.json({error:"App password is not configured in Vercel."},{status:500});if(typeof password!=="string"||password!==expected)return NextResponse.json({error:"Incorrect app password."},{status:401});await setEditorCookie();return NextResponse.json({unlocked:true})}
export async function DELETE(){await clearEditorCookie();return NextResponse.json({unlocked:false})}