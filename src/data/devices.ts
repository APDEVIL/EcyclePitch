export type Condition = "Works fine" | "Partly broken" | "Dead";
export const conditions: Condition[] = ["Works fine", "Partly broken", "Dead"];
export const devices = ["Phone", "Laptop", "Charger / cable", "TV / monitor"];

export const advice: Record<Condition, { action: string; why: string }> = {
  "Works fine": { action: "Donate or resell", why: "Reuse keeps a working device out of the waste stream." },
  "Partly broken": { action: "Repair", why: "Check the repair cost first. Recycle if it isn't worth fixing." },
  Dead: { action: "Recycle", why: "Hand it to an authorised recycler so materials are recovered safely." },
};

// Fictional sample data for the demo
export const collectors = [
  { name: "GreenLoop (sample)", area: "Indiranagar", km: 2.4, slot: "Today, 6–8 pm" },
  { name: "ReVolt Recyclers (sample)", area: "Koramangala", km: 4.1, slot: "Tomorrow, 10–12 am" },
  { name: "SecondLife Hub (sample)", area: "Jayanagar", km: 6.8, slot: "Tue, 2–4 pm" },
];
