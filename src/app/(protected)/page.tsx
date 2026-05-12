import { redirect } from "next/navigation";
import { WelcomePage } from "@/components/protected/WelcomePage";
import { createClient } from "@/lib/supabase/server";

export default async function HomePage() {
  const supabase = await createClient();

  if (!supabase) {
    redirect("/login?error=auth-not-configured");
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("users")
    .select("first_name")
    .eq("id", user.id)
    .single();

  const metadataFirstName = user.user_metadata?.first_name;
  const firstName =
    profile?.first_name ??
    (typeof metadataFirstName === "string" ? metadataFirstName : null) ??
    user.email?.split("@")[0] ??
    "";

  return <WelcomePage firstName={firstName} />;
}
