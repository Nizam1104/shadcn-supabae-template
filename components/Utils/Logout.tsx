"use client"
import { useRouter } from "next/navigation";
import supabaseBrowserClient from "@/utils/supabase/client"

import { Button } from "@/components/ui/button";

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    await supabaseBrowserClient.auth.signOut();
    router.push("/login");
  }

  return (
    <Button onClick={handleLogout}>
      Logout
    </Button>
  );
}
