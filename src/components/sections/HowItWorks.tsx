import { motion } from "framer-motion";
import { Camera, Sparkles, Truck } from "lucide-react";
import { Card } from "@/components/ui/card";

const steps = [
  { icon: Camera, title: "1. Snap", text: "Upload a photo of the old device." },
  { icon: Sparkles, title: "2. Decide", text: "Get a repair, donate or recycle suggestion." },
  { icon: Truck, title: "3. Loop", text: "Request a pickup from a collector." },
];

export default function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-6xl px-4 pb-20">
      <h2 className="text-3xl font-semibold">How it works</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {steps.map(({ icon: Icon, title, text }, i) => (
          <motion.div key={title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} whileHover={{ y: -6 }}>
            <Card className="h-full"><Icon className="text-primary" /><h3 className="mt-4 text-xl font-medium">{title}</h3><p className="mt-2 text-muted">{text}</p></Card>
          </motion.div>
        ))}
      </div>
      <p className="mt-12 text-center text-sm text-muted">Supporting SDG 12: Responsible Consumption and Production · Hackathon prototype</p>
    </section>
  );
}
