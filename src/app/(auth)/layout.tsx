import { Logo } from "@/components/layout/logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="grid min-h-screen place-items-center bg-onyx px-4 py-12 text-white">
      <div className="absolute left-6 top-6">
        <Logo />
      </div>
      <div className="absolute inset-0 -z-0 bg-[radial-gradient(circle_at_20%_20%,rgba(214,179,106,.22),transparent_28%),linear-gradient(135deg,#090c12,#121722)]" />
      <div className="relative z-10 w-full">{children}</div>
    </main>
  );
}
