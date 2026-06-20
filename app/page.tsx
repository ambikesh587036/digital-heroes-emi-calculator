import { EmiCalculator } from "@/components/calculator/emi-calculator";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.18),transparent_30%),radial-gradient(circle_at_top_right,rgba(168,85,247,0.18),transparent_26%),linear-gradient(180deg,#020617_0%,#07111f_40%,#020617_100%)]" />

      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-8 sm:px-6 lg:px-8">
        <header className="rounded-[2rem] border border-white/10 bg-white/6 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.35)] backdrop-blur-xl sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-medium uppercase tracking-[0.28em] text-cyan-300">
                Digital Heroes Trial Task
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Premium EMI Calculator
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                Calculate monthly EMIs, total repayment, and interest outflow in
                seconds with a premium fintech-style interface built for
                production deployment on Vercel.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-950/50 px-5 py-4 text-sm text-slate-200">
              <p className="font-semibold text-white">Ambikesh Dwivedi</p>
              <a
                href="mailto:ambikeshdwivedi957@gmail.com"
                className="mt-1 block text-cyan-300 transition hover:text-cyan-200"
              >
                ambikeshdwivedi957@gmail.com
              </a>
            </div>
          </div>
        </header>

        <section className="mt-8">
          <EmiCalculator />
        </section>

        <footer className="mt-8 rounded-[2rem] border border-white/10 bg-white/6 px-6 py-5 text-sm text-slate-300 shadow-[0_20px_60px_rgba(15,23,42,0.28)] backdrop-blur-xl sm:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-medium text-white">
                Built with Next.js, TypeScript, and Tailwind CSS
              </p>
              <p className="mt-1 text-slate-400">
                Free-stack, Vercel-compatible, client-side EMI planning app for
                hiring trial and portfolio use.
              </p>
            </div>

            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-3 font-semibold text-slate-950 shadow-[0_16px_30px_rgba(56,189,248,0.35)] transition hover:-translate-y-0.5"
            >
              Built for Digital Heroes
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}
