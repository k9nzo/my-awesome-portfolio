import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { Link } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff, ImagePlus, Loader2, LogOut, Plus, Save, ShieldCheck, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import DarkModeToggle from "@/components/DarkModeToggle";
import { PortfolioProject, safeProjectLink } from "@/lib/portfolio-data";
import { portfolioPhotoPath, portfolioPhotoUrl } from "@/lib/portfolio-photos";
import OwnerPortfolioPhoto from "@/components/OwnerPortfolioPhoto";

interface Visit { id: string; visited_at: string; page: string; source: string; device: string }
const emptyProject = (): PortfolioProject => ({ id: crypto.randomUUID(), title: "", description: "", tags: [], image: "", link: "", active: true, position: 0 });
const messageFor = (error: unknown) => error instanceof Error ? error.message : "This change could not be saved. Please try again.";

export default function PortfolioAdmin() {
  const [user, setUser] = useState<User | null>(null);
  const [checking, setChecking] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [editing, setEditing] = useState<PortfolioProject | null>(null);
  const [tags, setTags] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [displayName, setDisplayName] = useState("");
  const [visits, setVisits] = useState<Visit[]>([]);
  const [visitCount, setVisitCount] = useState(0);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    let generation = 0;
    const validate = async () => {
      const run = ++generation;
      const { data: { user: current }, error: authError } = await supabase.auth.getUser();
      if (!mounted || run !== generation) return;
      setUser(current);
      setAuthorized(false);
      if (current && !authError) {
        const { data, error: roleError } = await supabase.rpc("is_portfolio_owner");
        if (!mounted || run !== generation) return;
        setAuthorized(data === true);
        if (roleError) setError("Your account permissions could not be checked. Please try again.");
      }
      setChecking(false);
    };
    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => { window.setTimeout(() => { if (mounted) void validate(); }, 0); });
    void validate();
    return () => { mounted = false; subscription.unsubscribe(); };
  }, []);

  const load = async () => {
    setError("");
    const [projectResult, settingsResult, visitResult, profileResult] = await Promise.all([
      supabase.from("portfolio_projects").select("*").order("position"),
      supabase.from("portfolio_settings").select("*").eq("id", "main").maybeSingle(),
      supabase.from("portfolio_visits").select("*", { count: "exact" }).gte("visited_at", new Date(Date.now() - 30 * 86400000).toISOString()).order("visited_at", { ascending: false }).limit(100),
      user ? supabase.from("profiles").select("display_name").eq("id", user.id).maybeSingle() : Promise.resolve({ data: null, error: null }),
    ]);
    const failure = projectResult.error || settingsResult.error || visitResult.error || profileResult.error;
    if (failure) { setError(failure.message); return; }
    setProjects(projectResult.data ?? []);
    setPhoto(settingsResult.data?.photo_url ?? null);
    setVisits(visitResult.data ?? []);
    setVisitCount(visitResult.count ?? 0);
    setDisplayName(profileResult.data?.display_name ?? "Kalisa Ngabo Clay");
  };

  useEffect(() => { if (authorized && user) void load(); }, [authorized, user?.id]);

  const signIn = async (event: React.FormEvent) => {
    event.preventDefault(); setBusy(true); setError("");
    try {
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (error) throw error;
      setPassword("");
    } catch (error) { setError(messageFor(error)); }
    finally { setBusy(false); }
  };

  const signOut = async () => {
    setBusy(true); setError("");
    const { error } = await supabase.auth.signOut();
    if (error) setError(error.message);
    else { setAuthorized(false); setUser(null); setProjects([]); setVisits([]); setEditing(null); setNotice(""); }
    setBusy(false);
  };

  const resetPassword = async () => {
    if (!email.trim()) { setError("Enter your email address first."); return; }
    setBusy(true); setError(""); setNotice("");
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/reset-password` });
    if (error) setError(error.message);
    else setNotice("If this email has an account, a password-reset link will arrive shortly. Check your spam folder too.");
    setBusy(false);
  };

  const upload = async (file: File) => {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) throw new Error("Choose a JPG, PNG, or WebP photo.");
    if (file.size > 5 * 1024 * 1024) throw new Error("Choose a photo smaller than 5 MB.");
    const extension = file.type === "image/jpeg" ? "jpg" : file.type === "image/png" ? "png" : "webp";
    const path = `${crypto.randomUUID()}.${extension}`;
    const { error } = await supabase.storage.from("portfolio-photos").upload(path, file, { contentType: file.type, cacheControl: "0" });
    if (error) throw error;
    return portfolioPhotoUrl(import.meta.env.VITE_SUPABASE_URL, path);
  };

  const deleteStoredPhoto = async (value: string | null) => {
    const path = portfolioPhotoPath(value);
    if (!path) return;
    const { error } = await supabase.storage.from("portfolio-photos").remove([path]);
    if (error) throw new Error("The photo is no longer public, but its stored copy could not be removed. Please try again.");
  };

  const removeWebsitePhoto = async () => {
    setBusy(true); setError(""); setNotice("");
    try {
      const { error } = await supabase.from("portfolio_settings").update({ photo_url: null }).eq("id", "main");
      if (error) throw error;
      if (user && photo) {
        const { error: profileError } = await supabase.from("profiles").update({ avatar_url: null }).eq("id", user.id).eq("avatar_url", photo);
        if (profileError) throw profileError;
      }
      const previous = photo;
      setPhoto(null);
      await deleteStoredPhoto(previous);
      setNotice("Website photo removed.");
    } catch (error) { setError(messageFor(error)); }
    finally { setBusy(false); }
  };

  const uploadPhoto = async (event: React.ChangeEvent<HTMLInputElement>, target: "website" | "project") => {
    const file = event.target.files?.[0]; if (!file) return;
    setBusy(true); setError(""); setNotice("");
    try {
      const url = await upload(file);
      if (target === "project") setEditing(current => current ? { ...current, image: url } : current);
      else {
        const { error } = await supabase.from("portfolio_settings").upsert({ id: "main", photo_url: url });
        if (error) throw error;
        if (user) {
          const { error: profileError } = await supabase.from("profiles").update({ avatar_url: url }).eq("id", user.id);
          if (profileError) throw profileError;
        }
        const previous = photo;
        setPhoto(url);
        if (previous !== url) await deleteStoredPhoto(previous);
        setNotice("Your website photo has been updated.");
      }
    } catch (error) { setError(messageFor(error)); }
    finally { setBusy(false); event.target.value = ""; }
  };

  const saveProject = async (event: React.FormEvent) => {
    event.preventDefault(); if (!editing) return;
    if (editing.link && !safeProjectLink(editing.link)) { setError("Use a website address starting with https:// or a page path starting with /."); return; }
    setBusy(true); setError(""); setNotice("");
    try {
      const previous = projects.find(project => project.id === editing.id)?.image;
      const { error } = await supabase.from("portfolio_projects").upsert({ ...editing, title: editing.title.trim(), tags: tags.split(",").map(tag => tag.trim()).filter(Boolean) });
      if (error) throw error;
      if (previous && previous !== editing.image) await deleteStoredPhoto(previous);
      setEditing(null); await load(); setNotice("Project saved.");
    } catch (error) { setError(messageFor(error)); }
    finally { setBusy(false); }
  };

  const changeProject = async (project: PortfolioProject, remove = false) => {
    if (remove && !window.confirm(`Permanently remove ${project.title}?`)) return;
    setBusy(true); setError(""); setNotice("");
    try {
      const result = remove ? await supabase.from("portfolio_projects").delete().eq("id", project.id) : await supabase.from("portfolio_projects").update({ active: !project.active }).eq("id", project.id);
      if (result.error) throw result.error;
      if (remove) await deleteStoredPhoto(project.image);
      await load(); setNotice(remove ? "Project removed." : project.active ? "Project deactivated." : "Project activated.");
    } catch (error) { setError(messageFor(error)); }
    finally { setBusy(false); }
  };

  const saveProfile = async (event: React.FormEvent) => {
    event.preventDefault(); if (!user) return;
    setBusy(true); setError("");
    const { error } = await supabase.from("profiles").update({ display_name: displayName.trim() }).eq("id", user.id);
    if (error) setError(error.message); else setNotice("Profile saved.");
    setBusy(false);
  };

  return <div className="min-h-screen bg-background">
    <header className="border-b border-border"><div className="max-w-6xl mx-auto flex items-center justify-between gap-3 p-5">
      <Button asChild variant="ghost" size="sm"><Link to="/"><ArrowLeft /> Portfolio</Link></Button>
      <div className="flex gap-2 items-center"><DarkModeToggle />{user && <Button variant="outline" size="sm" onClick={signOut} disabled={busy}><LogOut /> Sign out</Button>}</div>
    </div></header>
    <main className="max-w-6xl mx-auto px-5 py-10 md:py-16">
      {checking ? <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" aria-label="Checking account" /></div> : !user ? <div className="max-w-sm mx-auto">
        <ShieldCheck className="text-primary h-10 w-10 mb-5" /><p className="text-primary text-sm mb-2">K9 / PRIVATE ACCESS</p>
        <h1 className="font-display text-3xl font-bold mb-8">Owner sign in</h1>
        <form onSubmit={signIn} className="space-y-5">
          <div className="space-y-2"><Label htmlFor="owner-email">Email address</Label><Input id="owner-email" type="email" autoComplete="username" value={email} onChange={e => setEmail(e.target.value)} required /></div>
          <div className="space-y-2"><Label htmlFor="owner-password">Password</Label><Input id="owner-password" type="password" autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} required /></div>
          <Button className="w-full" disabled={busy}>{busy ? <Loader2 className="animate-spin" /> : <ShieldCheck />} Sign in</Button>
          <Button type="button" variant="link" className="w-full" disabled={busy} onClick={() => void resetPassword()}>Forgot password?</Button>
        </form>
      </div> : !authorized ? <div className="max-w-md mx-auto py-16"><ShieldCheck className="text-muted-foreground mb-5" /><h1 className="text-2xl font-bold mb-3">Owner access required</h1><p className="text-muted-foreground">This account does not have permission to manage the portfolio.</p></div> : <>
        <p className="text-primary text-sm mb-2">K9 / YOUR WORKSPACE</p>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Portfolio management</h1>
        <p className="text-muted-foreground mb-8">{displayName}</p>
        <Tabs defaultValue="projects">
          <TabsList className="mb-8 w-full sm:w-auto"><TabsTrigger value="projects" className="flex-1">Projects</TabsTrigger><TabsTrigger value="photo" className="flex-1">Photo & profile</TabsTrigger><TabsTrigger value="visitors" className="flex-1">Visitors</TabsTrigger></TabsList>
          <TabsContent value="projects">
            <div className="flex items-center justify-between gap-4 mb-6"><h2 className="text-xl font-semibold">Your projects <span className="text-muted-foreground text-sm">({projects.length})</span></h2><Button disabled={busy} onClick={() => { setEditing({ ...emptyProject(), position: projects.length }); setTags(""); setError(""); }}><Plus /> Add project</Button></div>
            {editing && <form onSubmit={saveProject} className="border-y border-border py-6 mb-8 space-y-4">
              <h3 className="text-lg font-semibold">{projects.some(project => project.id === editing.id) ? "Edit project" : "New project"}</h3>
              <div className="grid sm:grid-cols-2 gap-4"><div className="space-y-2"><Label htmlFor="project-title">Project name</Label><Input id="project-title" value={editing.title} onChange={e => setEditing({ ...editing, title: e.target.value })} required maxLength={120} /></div><div className="space-y-2"><Label htmlFor="project-link">Website address or page path</Label><Input id="project-link" value={editing.link} onChange={e => setEditing({ ...editing, link: e.target.value })} placeholder="https:// or /page" /></div></div>
              <div className="space-y-2"><Label htmlFor="project-description">Description</Label><Textarea id="project-description" value={editing.description} onChange={e => setEditing({ ...editing, description: e.target.value })} required maxLength={2000} /></div>
              <div className="space-y-2"><Label htmlFor="project-tags">Technologies, separated by commas</Label><Input id="project-tags" value={tags} onChange={e => setTags(e.target.value)} /></div>
              <div className="flex flex-wrap items-center gap-4">{editing.image && <OwnerPortfolioPhoto src={editing.image} alt="Project preview" className="w-24 h-16 object-cover rounded-md" />}<div className="space-y-2"><Label htmlFor="project-image" className="flex gap-2 items-center"><ImagePlus className="w-4 h-4" /> Project photo</Label><Input id="project-image" type="file" accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={e => void uploadPhoto(e, "project")} /></div></div>
              <div className="flex items-center gap-3"><Switch id="project-active" checked={editing.active} onCheckedChange={active => setEditing({ ...editing, active })} /><Label htmlFor="project-active">Visible on portfolio</Label></div>
              <div className="flex gap-3"><Button disabled={busy}><Save /> Save project</Button><Button type="button" variant="outline" onClick={() => setEditing(null)} disabled={busy}>Cancel</Button></div>
            </form>}
            <div className="divide-y divide-border border-y border-border">{projects.map(project => <div key={project.id} className="flex flex-col sm:flex-row sm:items-center gap-4 py-5">
              {project.image && <OwnerPortfolioPhoto src={project.image} alt="" className="w-24 h-16 object-cover rounded-md shrink-0" />}
              <div className="flex-1 min-w-0"><h3 className="font-semibold break-words">{project.title}</h3><p className="text-sm text-muted-foreground">{project.active ? "Published" : "Inactive"}</p></div>
              <div className="flex gap-2 flex-wrap"><Button size="sm" variant="outline" disabled={busy} onClick={() => { setEditing(project); setTags(project.tags.join(", ")); }}>Edit</Button><Button size="sm" variant="secondary" disabled={busy} onClick={() => void changeProject(project)}>{project.active ? <EyeOff /> : <Eye />}{project.active ? "Deactivate" : "Activate"}</Button><Button size="icon" variant="ghost" title={`Remove ${project.title}`} aria-label={`Remove ${project.title}`} disabled={busy} onClick={() => void changeProject(project, true)}><Trash2 className="text-destructive" /></Button></div>
            </div>)}</div>
            {!projects.length && <p className="py-10 text-muted-foreground">No projects yet.</p>}
          </TabsContent>
          <TabsContent value="photo"><h2 className="text-xl font-semibold mb-6">Website photo & profile</h2><div className="grid md:grid-cols-2 gap-10">
            <div>{photo ? <OwnerPortfolioPhoto src={photo} alt="Your website portrait" className="w-full max-w-sm aspect-square object-cover rounded-lg mb-5" /> : <div className="w-full max-w-sm aspect-square flex items-center justify-center bg-secondary border border-border rounded-lg mb-5"><ImagePlus className="w-12 h-12 text-muted-foreground" /></div>}<Label htmlFor="website-photo">Upload website photo · JPG, PNG, WebP · up to 5 MB</Label><Input id="website-photo" className="mt-3" type="file" accept="image/jpeg,image/png,image/webp" onChange={e => void uploadPhoto(e, "website")} disabled={busy} />{photo && <Button className="mt-4" variant="outline" disabled={busy} onClick={() => void removeWebsitePhoto()}><Trash2 /> Remove website photo</Button>}</div>
            <form onSubmit={saveProfile} className="space-y-4"><div className="space-y-2"><Label htmlFor="display-name">Display name</Label><Input id="display-name" required value={displayName} onChange={e => setDisplayName(e.target.value)} maxLength={120} /></div><Button disabled={busy}><Save /> Save profile</Button></form>
          </div></TabsContent>
          <TabsContent value="visitors"><div className="flex items-center justify-between gap-4 mb-6"><h2 className="text-xl font-semibold">Visitor activity</h2><Button variant="outline" onClick={() => void load()} disabled={busy}>Refresh</Button></div>
            <div className="border-y border-border py-6 mb-6"><p className="text-muted-foreground text-sm">Page views · last 30 days</p><p className="text-4xl font-display font-bold mt-2">{visitCount}</p></div>
            <p className="text-sm text-muted-foreground mb-6">Anonymous page views only, not unique people. Names and emails are not collected. Do Not Track is respected.</p>
            {visits.length ? <div className="overflow-x-auto"><table className="w-full text-sm text-left"><thead><tr className="border-b border-border text-muted-foreground"><th className="py-3 pr-4">Time</th><th className="pr-4">Page</th><th className="pr-4">Source</th><th>Device</th></tr></thead><tbody>{visits.map(visit => <tr key={visit.id} className="border-b border-border"><td className="py-3 pr-4 whitespace-nowrap">{new Date(visit.visited_at).toLocaleString()}</td><td className="pr-4">{visit.page}</td><td className="pr-4">{visit.source}</td><td>{visit.device}</td></tr>)}</tbody></table></div> : <p className="py-10 text-muted-foreground">No recorded visits in the last 30 days.</p>}
          </TabsContent>
        </Tabs>
      </>}
      {error && <p role="alert" className="mt-6 text-sm text-destructive break-words">{error}</p>}
      {notice && <p role="status" className="mt-6 text-sm text-primary">{notice}</p>}
    </main>
  </div>;
}