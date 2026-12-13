import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ScanLine, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { advice, collectors, conditions, devices, type Condition } from "@/data/devices";

type Step = "input" | "scanning" | "result";

function Chips<T extends string>({ options, value, onChange }: { options: readonly T[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="mt-2 flex flex-wrap gap-2">
      {options.map((o) => (
        <Button key={o} variant={o === value ? "default" : "outline"} aria-pressed={o === value} onClick={() => onChange(o)}>{o}</Button>
      ))}
    </div>
  );
}

export default function Scanner() {
  const [photo, setPhoto] = useState<string>();
  const [device, setDevice] = useState(devices[0]);
  const [condition, setCondition] = useState<Condition>("Works fine");
  const [step, setStep] = useState<Step>("input");
  const [booked, setBooked] = useState<string>();

  useEffect(() => () => { if (photo) URL.revokeObjectURL(photo); }, [photo]);
  // Simulated analysis. Replace with a real vision API call later.
  useEffect(() => {
    if (step !== "scanning") return;
    const t = setTimeout(() => setStep("result"), 1800);
    return () => clearTimeout(t);
  }, [step]);

  const reset = () => { setStep("input"); setBooked(undefined); };

  return (
    <section id="scan" className="mx-auto max-w-6xl px-4 py-20">
      <h2 className="text-3xl font-semibold">Scan your device</h2>
      <p className="mt-2 text-muted">Demo mode: AI detection is simulated, so pick the device type yourself.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Card>
          <label className="relative flex h-56 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-border focus-within:border-primary">
            {photo ? <img src={photo} alt="Your device" className="h-full w-full object-contain" /> : <><Upload className="text-primary" /><span className="mt-2">Upload a photo</span></>}
            {step === "scanning" && <motion.div className="absolute inset-x-0 h-1 bg-primary" animate={{ top: ["0%", "100%", "0%"] }} transition={{ duration: 1.8 }} />}
            <input type="file" accept="image/*" className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; if (f) { setPhoto(URL.createObjectURL(f)); reset(); } }} />
          </label>
          <p className="mt-5 text-sm font-medium">Device</p>
          <Chips options={devices} value={device} onChange={(v) => { setDevice(v); reset(); }} />
          <p className="mt-5 text-sm font-medium">Condition</p>
          <Chips options={conditions} value={condition} onChange={(v) => { setCondition(v); reset(); }} />
          <Button size="lg" className="mt-6 w-full" disabled={!photo || step === "scanning"} onClick={() => setStep("scanning")}>
            <ScanLine size={18} /> {step === "scanning" ? "Analysing…" : "Get suggestion"}
          </Button>
        </Card>
        <Card id="collectors">
          <AnimatePresence mode="wait">
            {step !== "result" ? (
              <motion.p key="empty" exit={{ opacity: 0 }} className="text-muted">Your suggestion and nearby collectors will appear here.</motion.p>
            ) : (
              <motion.div key="result" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <p className="text-sm text-muted">{device} · {condition}</p>
                <h3 className="mt-1 text-3xl font-bold text-primary">{advice[condition].action}</h3>
                <p className="mt-2">{advice[condition].why}</p>
                <p className="mt-3 rounded-xl border border-border p-3 text-sm">Before handover: back up, sign out of accounts and wipe your data.</p>
                {collectors.map((c) => (
                  <div key={c.name} className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-border p-3">
                    <div><p className="font-medium">{c.name}</p><p className="text-sm text-muted">{c.area} · {c.km} km · {c.slot}</p></div>
                    <Button variant={booked === c.name ? "default" : "outline"} className="shrink-0" onClick={() => setBooked(c.name)}>
                      {booked === c.name ? <><Check size={16} /> Requested</> : "Pickup"}
                    </Button>
                  </div>
                ))}
                {booked && <p role="status" className="mt-3 text-sm text-primary">Demo request noted for {booked}. Nothing was actually sent.</p>}
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </div>
    </section>
  );
}
