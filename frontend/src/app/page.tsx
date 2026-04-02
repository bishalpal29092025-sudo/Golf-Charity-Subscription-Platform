"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Target, Heart, Trophy, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useApiTest } from "@/hooks/useApiTest";

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const featureRef = useRef<HTMLDivElement>(null);
  console.log(process.env.NEXT_PUBLIC_SUPABASE_URL);

  const { message, loading, testAPI } = useApiTest();

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      titleRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay: 0.2 }
    )
      .fromTo(
        copyRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        "-=0.6"
      )
      .fromTo(
        ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        "-=0.6"
      );

    if (featureRef.current) {
      gsap.fromTo(
        featureRef.current.children,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.2 }
      );
    }
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative overflow-hidden pt-32 pb-24 lg:pt-48 lg:pb-32 px-6"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/20 via-zinc-950 to-zinc-950 -z-10" />
        <div className="mx-auto max-w-5xl text-center">
          <div className="mx-auto rounded-full bg-emerald-500/10 px-4 py-1.5 text-sm font-medium text-emerald-400 w-fit mb-8 ring-1 ring-inset ring-emerald-500/20">
            Platform Beta is Live
          </div>

          <h1
            ref={titleRef}
            className="text-5xl lg:text-7xl font-bold tracking-tight text-white mb-6"
          >
            Make every swing <br />
            <span className="text-emerald-500">count for more.</span>
          </h1>

          <p
            ref={copyRef}
            className="text-lg text-zinc-400 max-w-2xl mx-auto mb-10"
          >
            A premium golf subscription. Track your 5 most recent scores,
            qualify for monthly jackpot draws, and support incredible charities
            exactly how you want to.
          </p>

          <div ref={ctaRef} className="flex items-center justify-center gap-4">
            <Link
              href="/signup"
              className="flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-500 transition-colors"
            >
              Subscribe Now <ArrowRight size={16} />
            </Link>

            <Link
              href="#how"
              className="rounded-full bg-white/5 px-6 py-3 text-sm font-semibold text-zinc-300 ring-1 ring-inset ring-white/10 hover:bg-white/10 transition-colors"
            >
              Learn the Mechanics
            </Link>
          </div>
        </div>
      </section>

      {/* API TEST BUTTON */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={testAPI}
          disabled={loading}
          className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-full shadow-lg text-sm disabled:opacity-50"
        >
          {loading ? "Checking..." : "Test API"}
        </button>

        {message && (
          <p className="mt-2 text-xs text-emerald-400 bg-zinc-900 px-3 py-1 rounded">
            {message}
          </p>
        )}
      </div>

      {/* Features */}
      <section
        id="how"
        className="py-24 bg-zinc-950 border-t border-white/5 px-6"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Engage in highly competitive rewards
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Not just about scores. It's about combining your love for the
              sport with the thrill of winning and giving back to society.
            </p>
          </div>

          <div ref={featureRef} className="grid md:grid-cols-3 gap-8">
            <div className="glass rounded-2xl p-8">
              <Target size={24} className="text-emerald-500 mb-4" />
              <h3 className="text-white font-semibold mb-2">
                Track Your Scores
              </h3>
              <p className="text-zinc-400">
                Keep up to 5 of your latest scores.
              </p>
            </div>

            <div className="glass rounded-2xl p-8">
              <Trophy size={24} className="text-emerald-500 mb-4" />
              <h3 className="text-white font-semibold mb-2">
                Monthly Jackpot
              </h3>
              <p className="text-zinc-400">
                Win based on score matches.
              </p>
            </div>

            <div className="glass rounded-2xl p-8">
              <Heart size={24} className="text-emerald-500 mb-4" />
              <h3 className="text-white font-semibold mb-2">
                Drive Impact
              </h3>
              <p className="text-zinc-400">
                Support charities with your subscription.
              </p>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
}