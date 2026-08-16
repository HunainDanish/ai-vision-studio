"use client";

import { useState, useEffect } from "react";
import {
  Sparkles,
  ImageOff,
  SunMedium,
  ArrowRight,
  Zap,
  ShieldCheck,
  Download,
  Upload,
  Wand2,
  Eye,
  Contrast,
  Palette,
  MousePointerClick,
  Check,
} from "lucide-react";
import Link from "next/link";

const C = {
  violet: "#8b5cf6",
  blue: "#3b82f6",
  cyan: "#22d3ee",
};

function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 2600;
    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      const p = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setProgress(eased * 100);
      if (p < 1) requestAnimationFrame(tick);
      else setTimeout(onComplete, 400);
    };
    requestAnimationFrame(tick);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] isolate grid min-h-[100dvh] place-items-center overflow-hidden bg-[#08080c]">
      <div className="absolute inset-0 -z-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(139,92,246,0.18),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_70%_60%,rgba(34,211,238,0.08),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_30%_80%,rgba(59,130,246,0.08),transparent)]" />
      </div>
      <div className="absolute inset-0 -z-10 bg-black/20" />

      <div className="flex flex-col items-center px-6 text-center">
        <div className="relative grid h-28 w-28 place-items-center rounded-[32px] border border-white/[0.12] bg-white/[0.04] shadow-[0_24px_80px_rgba(0,0,0,.6),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:h-32 sm:w-32">
          <div className="absolute inset-[6px] rounded-[26px] bg-white/[0.03]" />
          <div className="relative flex h-14 w-14 items-center justify-center sm:h-16 sm:w-16">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#a78bfa] via-[#60a5fa] to-[#22d3ee] opacity-30 blur-xl" />
            <Sparkles className="relative h-10 w-10 text-white sm:h-12 sm:w-12" strokeWidth={1.5} />
          </div>
        </div>

        <p
          className="mt-7 text-[28px] font-semibold tracking-[-0.02em] text-white sm:text-[34px]"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          ClearCut AI
        </p>
        <p className="mt-2.5 text-[11px] font-medium uppercase tracking-[0.3em] text-white/40">
          AI-Powered Image Studio
        </p>

        <div className="mt-10 h-[3px] w-48 overflow-hidden rounded-full bg-white/[0.08]" aria-hidden="true">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#a78bfa] via-[#60a5fa] to-[#22d3ee] transition-[width] duration-75 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="sr-only">Loading</span>
      </div>
    </div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed inset-x-3 top-3 z-50 mx-auto max-w-7xl sm:inset-x-5 sm:top-4">
      <div
        className={`rounded-full border transition-all duration-500 ${
          scrolled
            ? "border-white/[0.1] bg-[#0c0c14]/85 shadow-[0_16px_55px_rgba(0,0,0,.45)]"
            : "border-white/[0.08] bg-[#0c0c14]/60 shadow-[0_8px_32px_rgba(0,0,0,.25)]"
        } backdrop-blur-2xl`}
      >
        <div className="flex h-[60px] items-center justify-between px-4 sm:h-[68px] sm:px-6 lg:px-7">
          <Link className="flex items-center gap-2.5" href="/">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#3b82f6] shadow-[0_4px_14px_rgba(139,92,246,0.4)] sm:h-10 sm:w-10">
              <Sparkles className="h-[18px] w-[18px] text-white sm:h-5 sm:w-5" strokeWidth={2} />
            </div>
            <span className="hidden text-lg font-bold tracking-[-0.01em] min-[430px]:block sm:text-xl">
              ClearCut AI
            </span>
          </Link>

          <nav className="hidden items-center gap-7 text-[13px] font-medium text-white/50 md:flex">
            <a href="#features" className="transition-colors duration-200 hover:text-white">Features</a>
            <a href="#how-it-works" className="transition-colors duration-200 hover:text-white">How it Works</a>
            <a href="#showcase" className="transition-colors duration-200 hover:text-white">Showcase</a>
          </nav>

          <Link
            className="rounded-full bg-white px-5 py-2 text-[13px] font-semibold text-[#0c0c14] shadow-[0_2px_8px_rgba(255,255,255,0.1)] transition-all duration-200 hover:bg-white/90 hover:shadow-[0_4px_16px_rgba(255,255,255,0.15)]"
            href="/studio"
          >
            Open Studio
          </Link>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 200);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-20 bg-[#08080c]" />
      <div className="absolute inset-0 -z-[19] bg-[radial-gradient(ellipse_90%_60%_at_50%_-30%,rgba(139,92,246,0.16),transparent)]" />
      <div className="absolute inset-0 -z-[19] bg-[radial-gradient(ellipse_70%_50%_at_90%_20%,rgba(34,211,238,0.09),transparent)]" />
      <div className="absolute inset-0 -z-[19] bg-[radial-gradient(ellipse_50%_60%_at_10%_60%,rgba(59,130,246,0.09),transparent)]" />
      <div className="absolute inset-0 -z-[18] bg-gradient-to-b from-transparent via-transparent to-[#08080c]" />

      <div className="absolute -left-32 top-32 -z-10 h-[400px] w-[400px] rounded-full bg-[#8b5cf6]/[0.09] blur-[110px] animate-pulse-glow" />
      <div className="absolute -right-32 top-[60%] -z-10 h-[350px] w-[350px] rounded-full bg-[#22d3ee]/[0.07] blur-[110px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
      <div className="absolute left-1/2 top-1/4 -z-10 h-[250px] w-[250px] -translate-x-1/2 rounded-full bg-[#3b82f6]/[0.06] blur-[90px] animate-pulse-glow" style={{ animationDelay: "3s" }} />

      <div
        className="absolute inset-0 -z-[5] opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "128px 128px",
        }}
      />

      <div className="mx-auto max-w-7xl px-6 pb-28 pt-40 sm:px-8 sm:pt-48 lg:pb-36 lg:pt-52">
        <div
          className={`max-w-[680px] transition-all duration-1000 ease-out ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-4 py-2 backdrop-blur-md">
            <ShieldCheck className="h-3.5 w-3.5 text-[#22d3ee]" strokeWidth={2} />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
              AI-Powered Image Processing
            </span>
          </div>

          <h1 className="text-[clamp(2.25rem,5.5vw,4.25rem)] font-bold leading-[1.06] tracking-[-0.025em]">
            <span className="text-white">Remove backgrounds.</span>
            <br />
            <span className="text-white">Enhance images.</span>
            <br />
            <span className="bg-gradient-to-r from-[#a78bfa] via-[#60a5fa] to-[#22d3ee] bg-clip-text text-transparent">
              Effortlessly.
            </span>
          </h1>

          <p className="mt-7 max-w-[540px] text-base leading-[1.7] text-white/50 sm:text-[17px]">
            ClearCut AI gives you professional-grade image tools right in your
            browser. One-click background removal, intelligent enhancement, and
            advanced adjustments — no signup, no watermarks.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              className="group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#3b82f6] px-8 text-[15px] font-semibold text-white shadow-[0_16px_48px_rgba(139,92,246,0.3)] transition-all duration-300 hover:-translate-y-[2px] hover:shadow-[0_20px_60px_rgba(139,92,246,0.4)]"
              href="/studio"
            >
              Open Studio — It&apos;s Free
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <a
              className="group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-8 text-[15px] font-semibold text-white/80 backdrop-blur-sm transition-all duration-300 hover:border-white/[0.2] hover:bg-white/[0.08] hover:text-white"
              href="#features"
            >
              See Features
              <Eye className="h-4 w-4 opacity-50 transition-all duration-200 group-hover:opacity-100" />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
            {["No signup required", "Instant processing", "HD quality output", "100% free"].map((label) => (
              <div key={label} className="flex items-center gap-2 text-[13px] text-white/35">
                <div className="grid h-4 w-4 place-items-center rounded-full bg-[#22d3ee]/20">
                  <Check className="h-2.5 w-2.5 text-[#22d3ee]" strokeWidth={3} />
                </div>
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturesBar() {
  const items = [
    { icon: ImageOff, title: "Background Removal", desc: "One-click AI-powered background removal with clean, precise edges on any image.", color: C.violet },
    { icon: SunMedium, title: "Image Enhancement", desc: "Automatically improve brightness, contrast, sharpness, and overall image quality.", color: C.blue },
    { icon: Palette, title: "Smart Adjustments", desc: "Fine-tune color balance, saturation, exposure, and apply professional filters.", color: C.cyan },
  ];

  return (
    <section className="border-y border-white/[0.06] bg-white/[0.015] px-6 py-16 sm:px-8 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
        {items.map((item) => (
          <article
            key={item.title}
            className="group rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 transition-all duration-300 hover:border-white/[0.12] hover:bg-white/[0.04]"
          >
            <div
              className="mb-4 inline-grid h-10 w-10 place-items-center rounded-xl border border-white/[0.06] bg-white/[0.03]"
              style={{ boxShadow: `0 0 24px ${item.color}18` }}
            >
              <item.icon className="h-5 w-5" style={{ color: item.color }} strokeWidth={1.5} />
            </div>
            <p className="text-[15px] font-semibold tracking-[-0.01em]">{item.title}</p>
            <p className="mt-2 text-[13px] leading-relaxed text-white/40">{item.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProblemSection() {
  const problems = [
    { label: "For creators", title: "Professional tools shouldn’t cost a fortune", desc: "Designers and creators need powerful image tools but shouldn’t have to pay expensive subscriptions for basic operations.", tag: "Free forever", color: C.violet },
    { label: "For developers", title: "Image processing shouldn’t require complex setups", desc: "Setting up image processing pipelines takes time. You need results now, not after configuring servers and dependencies.", tag: "Zero setup required", color: C.blue },
    { label: "For everyone", title: "Your images should stay private", desc: "Most online tools upload your images to their servers. Your files deserve to stay on your device, processed locally.", tag: "Privacy-first processing", color: C.cyan },
  ];

  return (
    <section id="why" className="relative px-6 py-24 sm:px-8 lg:py-32">
      <div className="absolute -right-40 top-20 -z-10 h-[400px] w-[400px] rounded-full bg-[#3b82f6]/[0.05] blur-[110px]" />
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-xl">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#22d3ee]">The problem</p>
          <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.025em]">
            Image editing should be simple, fast, and accessible to everyone.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {problems.map((p) => (
            <article
              key={p.title}
              className="group rounded-2xl border border-white/[0.06] bg-white/[0.02] p-7 transition-all duration-300 hover:border-white/[0.12]"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: p.color }}>
                {p.label}
              </p>
              <h3 className="mt-4 text-lg font-bold leading-snug tracking-[-0.01em]">{p.title}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-white/40">{p.desc}</p>
              <div
                className="mt-5 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium"
                style={{ borderColor: `${p.color}30`, backgroundColor: `${p.color}0f`, color: p.color }}
              >
                <Zap className="h-3 w-3" />
                {p.tag}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    { icon: ImageOff, title: "Precision background removal", desc: "AI detects subjects with pixel-level accuracy. Hair, fur, transparent objects — handled beautifully. Download as PNG with transparent background.", badges: ["AI-Powered", "Pixel-Perfect", "PNG Export"], gradient: "from-[#8b5cf6]/25 to-[#8b5cf6]/5" },
    { icon: Wand2, title: "One-click enhancement", desc: "Automatically analyze and improve your images. The AI adjusts exposure, white balance, sharpness, and noise reduction to make every photo look professional.", badges: ["Auto-Adjust", "Smart AI", "Professional Quality"], gradient: "from-[#3b82f6]/25 to-[#3b82f6]/5" },
    { icon: Contrast, title: "Advanced adjustments", desc: "Fine-grained control over every aspect of your image. Brightness, contrast, saturation, hue, blur, sharpen — all with real-time preview.", badges: ["Real-time Preview", "Filters", "Color Grading"], gradient: "from-[#22d3ee]/25 to-[#22d3ee]/5" },
  ];

  return (
    <section id="features" className="relative px-6 py-20 sm:px-8 lg:py-28">
      <div className="absolute left-1/2 top-0 -z-10 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-[#8b5cf6]/[0.04] blur-[110px]" />

      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#22d3ee]">Why it&apos;s better</p>
          <h2 className="mx-auto max-w-2xl text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.025em]">
            Built for quality results, not endless tweaking.
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-[15px] leading-relaxed text-white/40">
            ClearCut AI gives you professional results with minimal effort.
          </p>
        </div>

        <div className="mx-auto mb-14 flex justify-center gap-3">
          <Link
            className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#3b82f6] px-6 text-[13px] font-semibold text-white shadow-[0_12px_36px_rgba(139,92,246,0.25)] transition-all duration-300 hover:-translate-y-[1px] hover:shadow-[0_16px_48px_rgba(139,92,246,0.35)]"
            href="/studio"
          >
            Try It Now
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-6 text-[13px] font-semibold text-white/60 transition-all duration-300 hover:border-white/[0.18] hover:text-white"
            href="#how-it-works"
          >
            Learn More
          </a>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {features.map((f) => (
            <article
              key={f.title}
              className="group rounded-2xl border border-white/[0.06] bg-white/[0.02] p-7 transition-all duration-300 hover:border-white/[0.12] hover:shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
            >
              <div className={`mb-5 inline-grid h-12 w-12 place-items-center rounded-2xl border border-white/[0.08] bg-gradient-to-br ${f.gradient}`}>
                <f.icon className="h-6 w-6 text-white/85" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-bold tracking-[-0.01em]">{f.title}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-white/40">{f.desc}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {f.badges.map((b) => (
                  <span key={b} className="rounded-full border border-white/[0.06] bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-white/40">
                    {b}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ShowcaseSection() {
  return (
    <section id="showcase" className="relative border-y border-white/[0.06] bg-white/[0.015] px-6 py-24 sm:px-8 lg:py-32">
      <div className="absolute -left-40 top-1/2 -z-10 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-[#8b5cf6]/[0.05] blur-[110px]" />
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#22d3ee]">The solution</p>
            <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.025em]">
              A professional image studio right in your browser.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.7] text-white/40">
              ClearCut AI brings studio-quality image processing to everyone.
              No downloads, no accounts, no watermarks. Just powerful AI tools
              that work instantly.
            </p>

            <div className="mt-8 space-y-3">
              {["AI background removal in seconds.", "Smart enhancement with one click.", "Advanced color and exposure controls."].map((text) => (
                <div key={text} className="flex items-center gap-3 text-[13px] text-white/50">
                  <div className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#22d3ee]/15">
                    <Check className="h-3 w-3 text-[#22d3ee]" strokeWidth={3} />
                  </div>
                  {text}
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] p-1">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#08080c]">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.07),transparent_70%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(34,211,238,0.05),transparent_60%)]" />
                <div className="flex h-full flex-col items-center justify-center gap-5 p-8">
                  <div className="relative">
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#a78bfa]/25 to-[#22d3ee]/25 blur-2xl" />
                    <div className="relative grid h-20 w-20 place-items-center rounded-3xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl">
                      <Sparkles className="h-9 w-9 text-white/35" strokeWidth={1.5} />
                    </div>
                  </div>
                  <p className="text-[13px] font-medium text-white/30">Studio Preview</p>
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-14 rounded-full bg-gradient-to-r from-[#8b5cf6]/50 to-[#8b5cf6]/10" />
                    <div className="h-1.5 w-10 rounded-full bg-gradient-to-r from-[#3b82f6]/50 to-[#3b82f6]/10" />
                    <div className="h-1.5 w-16 rounded-full bg-gradient-to-r from-[#22d3ee]/50 to-[#22d3ee]/10" />
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-3 -right-3 grid h-14 w-14 place-items-center rounded-2xl border border-white/[0.1] bg-[#0c0c14] shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
              <Wand2 className="h-6 w-6 text-[#8b5cf6]" strokeWidth={1.5} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { icon: Upload, step: "01", title: "Upload Your Image", desc: "Drag and drop or click to upload any image. Supports JPG, PNG, WebP, and more.", color: C.violet },
    { icon: MousePointerClick, step: "02", title: "Choose Your Tool", desc: "Select background removal, enhancement, or advanced adjustments. Each tool is optimized for quality.", color: C.blue },
    { icon: Download, step: "03", title: "Download Result", desc: "Get your processed image instantly in full HD quality. No watermarks, no signup, completely free.", color: C.cyan },
  ];

  return (
    <section id="how-it-works" className="relative px-6 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#22d3ee]">How it works</p>
          <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.025em]">
            Three steps. One powerful result.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <article
              key={s.step}
              className="group rounded-2xl border border-white/[0.06] bg-white/[0.02] p-8 text-center transition-all duration-300 hover:border-white/[0.12]"
            >
              <div
                className="mx-auto mb-6 grid h-14 w-14 place-items-center rounded-2xl border border-white/[0.08] bg-white/[0.03] transition-all duration-300 group-hover:scale-105"
                style={{ boxShadow: `0 0 34px ${s.color}18` }}
              >
                <s.icon className="h-6 w-6" style={{ color: s.color }} strokeWidth={1.5} />
              </div>
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em]" style={{ color: s.color }}>
                Step {s.step}
              </p>
              <h3 className="text-lg font-bold tracking-[-0.01em]">{s.title}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-white/40">{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="relative border-t border-white/[0.06] px-6 py-24 sm:px-8 lg:py-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(139,92,246,0.08),transparent)]" />
      <div className="mx-auto max-w-3xl text-center">
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#22d3ee]">Your invitation</p>
        <h2 className="text-[clamp(1.75rem,5vw,3rem)] font-bold leading-[1.12] tracking-[-0.025em]">
          Transform your images with{" "}
          <span className="bg-gradient-to-r from-[#a78bfa] via-[#60a5fa] to-[#22d3ee] bg-clip-text text-transparent">
            AI precision.
          </span>
        </h2>
        <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-white/40">
          Professional image processing, completely free. Start creating stunning visuals in seconds.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            className="group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#3b82f6] px-8 text-[15px] font-semibold text-white shadow-[0_16px_48px_rgba(139,92,246,0.3)] transition-all duration-300 hover:-translate-y-[2px] hover:shadow-[0_20px_60px_rgba(139,92,246,0.4)]"
            href="/studio"
          >
            Open Studio — It&apos;s Free
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a
            className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-8 text-[15px] font-semibold text-white/70 transition-all duration-300 hover:border-white/[0.2] hover:bg-white/[0.08] hover:text-white"
            href="#features"
          >
            Explore Features
          </a>
        </div>
        <p className="mt-7 text-[12px] text-white/25">
          No signup required. No watermarks. Unlimited processing.
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/[0.06] px-6 py-8 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
        <Link className="flex items-center gap-2.5" href="/">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-[#8b5cf6] to-[#3b82f6]">
            <Sparkles className="h-4 w-4 text-white" strokeWidth={2} />
          </div>
          <span className="text-lg font-bold">ClearCut AI</span>
        </Link>

        <p className="text-center text-[12px] text-white/25">
          AI-powered image processing. Built with precision.
        </p>

        <div className="flex items-center gap-5 text-[13px] text-white/35">
          <a className="transition-colors hover:text-white" href="#features">Features</a>
          <Link className="transition-colors hover:text-white" href="/studio">Studio</Link>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLoadingComplete = () => {
    setFadeOut(true);
    setTimeout(() => setLoading(false), 500);
  };

  if (!mounted) {
    return <div className="min-h-screen bg-[#08080c]" />;
  }

  return (
    <>
      {loading && (
        <div className={`transition-opacity duration-500 ${fadeOut ? "opacity-0" : "opacity-100"}`}>
          <LoadingScreen onComplete={handleLoadingComplete} />
        </div>
      )}

      <div className={`transition-opacity duration-700 ${loading ? "opacity-0" : "opacity-100"}`}>
        <Navbar />
        <main>
          <Hero />
          <FeaturesBar />
          <ProblemSection />
          <FeaturesSection />
          <ShowcaseSection />
          <HowItWorks />
          <CTASection />
        </main>
        <Footer />
      </div>
    </>
  );
}
