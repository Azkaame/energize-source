import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Zap,
  LayoutDashboard,
  BookOpen,
  ClipboardCheck,
  UserRound,
  Bell,
  Menu,
  GraduationCap,
  Library,
  ChevronDown,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { LEARNING_UNITS, STUDENT } from "@/data/energize";
import { useProgress } from "@/hooks/use-progress";
import { useAuth } from "@/hooks/use-auth";
import { toast } from "sonner";

const STUDENT_NAV = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/learning", label: "Learning", icon: BookOpen },
  { to: "/assessment", label: "Assessment", icon: ClipboardCheck },
  { to: "/materi", label: "Materi Guru", icon: Library },
  { to: "/profile", label: "Profile", icon: UserRound },
];

/** Guru tidak mengerjakan Learning/Assessment, jadi menunya khusus pengelolaan kelas. */
const GURU_NAV = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/teacher", label: "Guru", icon: GraduationCap },
  { to: "/teacher/materials", label: "Materi", icon: Library },
  { to: "/profile", label: "Profile", icon: UserRound },
];

/** Menu menyesuaikan peran akun yang sedang masuk. */
function useMainNav() {
  const { role } = useAuth();
  return role === "guru" ? GURU_NAV : STUDENT_NAV;
}



function Brand() {
  return (
    <Link to="/" className="flex items-center gap-3">
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
        <Zap className="size-5" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-base font-extrabold tracking-tight">ENERGIZE</span>
        <span className="block truncate text-xs text-muted-foreground">
          E-Modul Pembelajaran IPA
        </span>
      </span>
    </Link>
  );
}

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [openLearning, setOpenLearning] = useState(pathname.startsWith("/learning"));
  const progress = useProgress();
  const navItems = useMainNav();

  useEffect(() => {
    if (pathname.startsWith("/learning")) setOpenLearning(true);
  }, [pathname]);

  const base =
    "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-200";
  const idle = "text-muted-foreground hover:bg-muted hover:text-foreground";
  const active = "bg-primary-soft text-primary";

  return (
    <nav aria-label="Navigasi utama" className="space-y-1">
      {navItems.map((item) =>
        item.to === "/learning" ? (
          <div key={item.to}>
            <button
              type="button"
              onClick={() => setOpenLearning((v) => !v)}
              aria-expanded={openLearning}
              className={cn(base, pathname.startsWith("/learning") ? active : idle)}
            >
              <item.icon className="size-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{item.label}</span>
              <ChevronDown
                className={cn(
                  "ml-auto size-4 transition-transform duration-200",
                  openLearning && "rotate-180",
                )}
                aria-hidden="true"
              />
            </button>
            {openLearning ? (
              <ul className="mt-1 space-y-0.5 border-l border-border pl-3">
                {LEARNING_UNITS.map((unit) => {
                  const done = progress.units[unit.number - 1]?.completed;
                  return (
                    <li key={unit.id}>
                      <Link
                        to="/learning/$unit"
                        params={{ unit: unit.slug }}
                        onClick={onNavigate}
                        activeProps={{ className: "bg-primary-soft text-primary" }}
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-muted-foreground transition-colors duration-200 hover:bg-muted hover:text-foreground"
                      >
                        <span
                          className={cn(
                            "size-1.5 shrink-0 rounded-full",
                            done ? "bg-success" : "bg-border",
                          )}
                          aria-hidden="true"
                        />
                        <span className="truncate">Kegiatan Pembelajaran {unit.number}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>
        ) : (
          <Link
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            activeOptions={{ exact: item.to === "/" }}
            activeProps={{ className: active }}
            inactiveProps={{ className: idle }}
            className={base}
          >
            <item.icon className="size-4 shrink-0" aria-hidden="true" />
            <span className="truncate">{item.label}</span>
          </Link>
        ),
      )}
    </nav>
  );
}


export function Shell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const progress = useProgress();
  const { profile, role, avatarSrc, signOut } = useAuth();
  const displayName = profile?.full_name?.trim() || STUDENT.name;
  const isGuru = role === "guru";
  const bottomNav = isGuru ? GURU_NAV : STUDENT_NAV;

  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-border bg-sidebar px-4 py-5 lg:flex">
        <Brand />
        <div className="mt-7 flex-1 overflow-y-auto">
          <NavList />
        </div>
        <div className="space-y-3 border-t border-border pt-4">
          <p className="text-xs text-muted-foreground">Progres belajar {progress.percent}%</p>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-border bg-card/95 backdrop-blur">
          <div className="mx-auto grid max-w-[1440px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:px-6">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden"
                  aria-label="Buka menu navigasi"
                >
                  <Menu className="size-5" aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72 overflow-y-auto p-5">
                <SheetTitle className="sr-only">Menu navigasi</SheetTitle>
                <Brand />
                <div className="mt-7">
                  <NavList onNavigate={() => setOpen(false)} />
                </div>
              </SheetContent>
            </Sheet>

            <div className="min-w-0">
              <p className="truncate text-sm font-bold sm:text-base">
                Selamat datang, {displayName}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                {isGuru
                  ? "Pantau perkembangan belajar siswa Anda"
                  : "Mari lanjutkan pembelajaran energi hari ini"}
              </p>
            </div>

            <div className="flex shrink-0 items-center justify-end gap-2 justify-self-end">
              <span className="hidden items-center gap-2 rounded-full border border-border bg-primary-soft px-3 py-1.5 text-xs font-semibold text-primary md:inline-flex">
                <GraduationCap className="size-4" aria-hidden="true" />
                {isGuru ? "Mode Guru" : "Mode Belajar Aktif"}
              </span>
              <Button variant="ghost" size="icon" aria-label="Notifikasi">
                <Bell className="size-5" aria-hidden="true" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Keluar dari akun"
                onClick={() => {
                  void signOut().then(() => toast.success("Anda telah keluar"));
                }}
              >
                <LogOut className="size-5" aria-hidden="true" />
              </Button>
              <Link
                to="/profile"
                aria-label={`Profil ${displayName}`}
                className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-primary text-sm font-bold text-primary-foreground"
              >
                {avatarSrc ? (
                  <img
                    src={avatarSrc}
                    alt={`Foto profil ${displayName}`}
                    className="size-full object-cover"
                  />
                ) : (
                  displayName.charAt(0).toUpperCase()
                )}
              </Link>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1440px] px-4 pt-6 pb-28 sm:px-6 lg:pb-12">{children}</main>

        <SiteFooter />
      </div>

      <nav
        aria-label="Navigasi bawah"
        className={cn(
          "fixed inset-x-0 bottom-0 z-30 grid border-t border-border bg-card lg:hidden",
          isGuru ? "grid-cols-4" : "grid-cols-5",
        )}
      >
        {bottomNav.map((item) => (

          <Link
            key={item.to}
            to={item.to}
            activeOptions={{ exact: item.to === "/" }}
            activeProps={{ className: "text-primary" }}
            inactiveProps={{ className: "text-muted-foreground" }}
            className="flex flex-col items-center gap-1 px-1 py-2 text-[11px] font-medium transition-colors duration-200"
          >
            <item.icon className="size-5" aria-hidden="true" />
            <span className="truncate">{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}

function SiteFooter() {
  return (
    <footer className="mt-8 bg-primary-dark text-primary-foreground">
      <div className="mx-auto grid max-w-[1440px] gap-6 px-4 py-10 sm:px-6 md:grid-cols-2">
        <div>
          <p className="text-base font-extrabold">ENERGIZE — E-Modul Pembelajaran IPA</p>
          <p className="mt-1 text-sm opacity-80">Topik Energi untuk Siswa Kelas VIII SMP</p>
          <p className="mt-4 max-w-md text-sm opacity-80">
            Dikembangkan untuk mendukung pembelajaran berbasis masalah dan literasi energi.
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-2 text-sm md:justify-items-end">
          <li>
            <Link to="/" className="opacity-80 hover:opacity-100">
              Tentang E-Modul
            </Link>
          </li>
          <li>
            <Link to="/learning" className="opacity-80 hover:opacity-100">
              Panduan Penggunaan
            </Link>
          </li>
          <li>
            <Link to="/learning/$unit" params={{ unit: "1" }} className="opacity-80 hover:opacity-100">
              Sumber Informasi
            </Link>
          </li>
          <li>
            <Link to="/profile" className="opacity-80 hover:opacity-100">
              Aksesibilitas
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
