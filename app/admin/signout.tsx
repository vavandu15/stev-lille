"use client";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
export default function SignOut(){const router=useRouter();async function out(){const supabase=createClient();await supabase.auth.signOut();router.push("/");router.refresh();}return <button className="signout" onClick={out}>Déconnexion</button>}