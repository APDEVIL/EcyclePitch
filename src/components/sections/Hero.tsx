import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Recycle, Truck, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  { icon: Truck, title: "Doorstep pickup", text: "Request a collector without leaving home." },
  { icon: Wrench, title: "Repair or donate first", text: "A working device deserves a second life." },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".rise", { y: 50, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power3.out" });
      gsap.to(".spin", { rotate: 360, duration: 30, repeat: -1, ease: "none" });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="mx-auto max-w-6xl px-4">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-sky-600 via-teal-700 to-emerald-900 p-6 text-white md:p-12">
        <Recycle className="spin absolute -right-20 -top-10 h-96 w-96 text-white/15" strokeWidth={1} />
        <h1 className="rise text-5xl font-light italic leading-none md:text-8xl">DON'T DUMP IT,<br />LOOP IT</h1>
        <p className="rise mt-6 max-w-md text-white/85">Snap your old device, find out whether to repair, donate or recycle it, and book a pickup.</p>
        <div className="rise mt-6"><Button asChild size="lg"><a href="#scan">Scan my device</a></Button></div>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rise flex items-center justify-between gap-4 rounded-2xl bg-white/15 p-5 backdrop-blur-md">
              <div><h3 className="text-xl">{title}</h3><p className="mt-2 text-sm text-white/75">{text}</p></div>
              <Icon className="h-14 w-14 shrink-0" strokeWidth={1.2} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
