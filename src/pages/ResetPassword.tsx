import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ResetPassword() {
  const [recovery, setRecovery] = useState(() => new URLSearchParams(window.location.hash.slice(1)).get("type") === "recovery");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(event => { if (event === "PASSWORD_RECOVERY") setRecovery(true); });
    return () => subscription.unsubscribe();
  }, []);
  const submit = async (event: React.FormEvent) => {
    event.preventDefault(); setError("");
    if (!recovery) { setError("Open the password-reset link from your email first."); return; }
    if (password !== confirmation) { setError("Passwords do not match."); return; }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    if (error) setError(error.message); else { setDone(true); setPassword(""); setConfirmation(""); }
    setBusy(false);
  };
  return <main className="min-h-screen bg-background px-5 py-20"><div className="max-w-sm mx-auto">
    <h1 className="text-3xl font-bold mb-8">Reset password</h1>
    {done ? <><p role="status" className="mb-5">Your password has been updated.</p><Button asChild><Link to="/admin">Open your workspace</Link></Button></> : recovery ? <form onSubmit={submit} className="space-y-5">
      <div className="space-y-2"><Label htmlFor="new-password">New password</Label><Input id="new-password" type="password" minLength={8} autoComplete="new-password" required value={password} onChange={e => setPassword(e.target.value)} /></div>
      <div className="space-y-2"><Label htmlFor="confirm-password">Confirm password</Label><Input id="confirm-password" type="password" minLength={8} autoComplete="new-password" required value={confirmation} onChange={e => setConfirmation(e.target.value)} /></div>
      <Button disabled={busy} className="w-full">Save password</Button>
    </form> : <><p className="text-muted-foreground mb-5">Open the reset link from your email, or request a new one.</p><Button asChild variant="outline"><Link to="/admin">Back to sign in</Link></Button></>}
    {error && <p role="alert" className="text-destructive mt-5">{error}</p>}
  </div></main>;
}