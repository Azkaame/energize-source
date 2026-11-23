import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, GraduationCap, Loader2, School, Zap } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import type { AppRole } from "@/hooks/use-auth";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Masuk — ENERGIZE E-Modul IPA" },
      {
        name: "description",
        content:
          "Halaman masuk dan pendaftaran akun murid maupun guru untuk e-modul pembelajaran ENERGIZE.",
      },
      { property: "og:title", content: "Masuk — ENERGIZE E-Modul IPA" },
      {
        property: "og:description",
        content: "Masuk sebagai murid atau guru untuk mengakses e-modul ENERGIZE.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AuthPage,
});

const ROLE_INFO: Record<AppRole, { title: string; desc: string }> = {
  murid: {
    title: "Akun Murid",
    desc: "Mengerjakan Kegiatan Pembelajaran 1–5, asesmen, dan mengumpulkan badge. Progres tersimpan pada akun Anda dan bisa dilanjutkan di perangkat lain.",
  },
  guru: {
    title: "Akun Guru",
    desc: "Memantau daftar murid dan capaian literasi energi mereka. Guru tidak mengerjakan kegiatan murid.",
  },
};

type Mode = "masuk" | "daftar" | "lupa" | "sandi-baru";

function AuthPage() {
  const navigate = useNavigate();
  const { session, loading } = useAuth();
  const [role, setRole] = useState<AppRole>("murid");
  const [mode, setMode] = useState<Mode>("masuk");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState("");
  const [className, setClassName] = useState("VIII SMP");
  const [busy, setBusy] = useState(false);

  // Tautan pemulihan kata sandi membuka halaman ini dengan sesi recovery.
  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") setMode("sandi-baru");
    });
    if (typeof window !== "undefined" && window.location.hash.includes("type=recovery")) {
      setMode("sandi-baru");
    }
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!loading && session && mode !== "sandi-baru") void navigate({ to: "/", replace: true });
  }, [loading, session, navigate, mode]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "lupa") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/auth`,
        });
        if (error) throw error;
        toast.success("Tautan pemulihan sudah dikirim ke email Anda.");
        setMode("masuk");
      } else if (mode === "sandi-baru") {
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        toast.success("Kata sandi berhasil diperbarui.");
        void navigate({ to: "/", replace: true });
      } else if (mode === "masuk") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("Berhasil masuk");
        void navigate({ to: "/", replace: true });
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/`,
            data: {
              full_name: fullName || email.split("@")[0],
              class_name: role === "murid" ? className : "Guru",
              role,
            },
          },
        });
        if (error) throw error;
        toast.success("Akun dibuat. Silakan masuk.");
        setMode("masuk");
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Terjadi kesalahan";
      toast.error(
        message.includes("Invalid login credentials")
          ? "Email atau kata sandi salah"
          : message.includes("already registered")
            ? "Email sudah terdaftar, silakan masuk"
            : message,
      );
    } finally {
      setBusy(false);
    }
  }

  const heading =
    mode === "masuk"
      ? "Masuk ke akun Anda"
      : mode === "daftar"
        ? "Buat akun baru"
        : mode === "lupa"
          ? "Lupa kata sandi"
          : "Buat kata sandi baru";

  const showRoleTabs = mode === "masuk" || mode === "daftar";

  const formFields = (
    <form onSubmit={handleSubmit} className="mt-5 space-y-4">
      {mode === "daftar" ? (
        <div className="space-y-2">
          <Label htmlFor="fullName">Nama lengkap</Label>
          <Input
            id="fullName"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder={role === "murid" ? "Khofifah" : "Nama guru"}
            required
          />
        </div>
      ) : null}

      {mode === "daftar" && role === "murid" ? (
        <div className="space-y-2">
          <Label htmlFor="className">Kelas</Label>
          <Input
            id="className"
            value={className}
            onChange={(e) => setClassName(e.target.value)}
            placeholder="VIII SMP"
          />
        </div>
      ) : null}

      {mode !== "sandi-baru" ? (
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="contoh: nama@gmail.com"
            required
          />
          <p className="text-xs text-muted-foreground">
            Bisa memakai email apa saja, termasuk Gmail atau email sekolah.
          </p>
        </div>
      ) : null}

      {mode !== "lupa" ? (
        <div className="space-y-2">
          <Label htmlFor="password">
            {mode === "sandi-baru" ? "Kata sandi baru" : "Kata sandi"}
          </Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete={mode === "masuk" ? "current-password" : "new-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              required
              className="pr-11"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
              className="absolute inset-y-0 right-0 grid w-11 place-items-center text-muted-foreground hover:text-foreground"
            >
              {showPassword ? (
                <EyeOff className="size-4" aria-hidden="true" />
              ) : (
                <Eye className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
          {mode === "masuk" ? (
            <button
              type="button"
              className="text-xs font-semibold text-primary hover:underline"
              onClick={() => setMode("lupa")}
            >
              Lupa kata sandi?
            </button>
          ) : null}
        </div>
      ) : null}

      <Button type="submit" className="w-full" disabled={busy}>
        {busy ? <Loader2 className="mr-2 size-4 animate-spin" aria-hidden="true" /> : null}
        {mode === "masuk"
          ? `Masuk sebagai ${role === "murid" ? "Murid" : "Guru"}`
          : mode === "daftar"
            ? `Daftar sebagai ${role === "murid" ? "Murid" : "Guru"}`
            : mode === "lupa"
              ? "Kirim tautan pemulihan"
              : "Simpan kata sandi baru"}
      </Button>
    </form>
  );

  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/30 px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center justify-center gap-3">
          <span className="grid size-11 place-items-center rounded-full bg-primary text-primary-foreground">
            <Zap className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-lg font-extrabold tracking-tight">ENERGIZE</p>
            <p className="text-xs text-muted-foreground">E-Modul Pembelajaran IPA</p>
          </div>
        </div>

        <div className="surface-card rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h1 className="text-xl font-extrabold tracking-tight">{heading}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {mode === "lupa"
              ? "Masukkan email akun Anda, kami kirimkan tautan untuk membuat kata sandi baru."
              : mode === "sandi-baru"
                ? "Masukkan kata sandi baru minimal 6 karakter."
                : "Pilih peran Anda terlebih dahulu."}
          </p>

          {showRoleTabs ? (
            <Tabs value={role} onValueChange={(v) => setRole(v as AppRole)} className="mt-5">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="murid" className="gap-2">
                  <GraduationCap className="size-4" aria-hidden="true" />
                  Murid
                </TabsTrigger>
                <TabsTrigger value="guru" className="gap-2">
                  <School className="size-4" aria-hidden="true" />
                  Guru
                </TabsTrigger>
              </TabsList>

              <TabsContent value={role} forceMount>
                <div className="mt-4 rounded-xl border border-border bg-muted/40 p-3">
                  <p className="text-sm font-semibold">{ROLE_INFO[role].title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {ROLE_INFO[role].desc}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {mode === "daftar"
                      ? "Peran ini melekat pada akun saat pendaftaran. Jika salah memilih, Anda perlu mendaftar ulang dengan email berbeda atau minta guru/admin mengubahnya."
                      : "Saat masuk, peran mengikuti data akun Anda — memilih tab yang berbeda tidak mengubah peran akun."}
                  </p>
                </div>
                {formFields}
              </TabsContent>
            </Tabs>
          ) : (
            formFields
          )}

          <p className="mt-5 text-center text-sm text-muted-foreground">
            {mode === "masuk" ? (
              <>
                Belum punya akun?{" "}
                <button
                  type="button"
                  className="font-semibold text-primary hover:underline"
                  onClick={() => setMode("daftar")}
                >
                  Daftar sekarang
                </button>
              </>
            ) : mode === "daftar" ? (
              <>
                Sudah punya akun?{" "}
                <button
                  type="button"
                  className="font-semibold text-primary hover:underline"
                  onClick={() => setMode("masuk")}
                >
                  Masuk di sini
                </button>
              </>
            ) : (
              <button
                type="button"
                className="font-semibold text-primary hover:underline"
                onClick={() => setMode("masuk")}
              >
                Kembali ke halaman masuk
              </button>
            )}
          </p>
        </div>
      </div>
    </main>
  );
}
