export type Service = {
  id: string; name: string; tagline: string; price: number; duration: string;
  includes: string[]; category: string;
};

export const services: Service[] = [
  { id: "bridal", name: "Bridal Beauty", tagline: "Your once-in-a-lifetime glow", price: 85000, duration: "2–3 hours", category: "Bridal",
    includes: ["Skin preparation and consultation", "Long-wear, camera-ready makeup", "Lashes and finishing touches", "A calm, unhurried bridal experience"] },
  { id: "traditional", name: "Traditional Bridal Glam", tagline: "A beautiful look for your traditions", price: 95000, duration: "2.5–3 hours", category: "Bridal",
    includes: ["Personalized traditional glam", "Skin prep and complexion work", "Lashes and setting", "Touch-up guidance"] },
  { id: "event", name: "Special Event Makeup", tagline: "Look and feel unforgettable", price: 45000, duration: "75–90 minutes", category: "Events",
    includes: ["Skin preparation", "Customized event makeup", "Lashes (optional)", "Long-lasting setting"] },
  { id: "soft", name: "Soft Glam", tagline: "Fresh, polished, effortlessly you", price: 35000, duration: "60–75 minutes", category: "Everyday",
    includes: ["Light skin preparation", "Soft definition and glow", "Natural-looking lashes", "Finishing spray"] },
  { id: "full", name: "Full Glam", tagline: "A little extra, beautifully done", price: 50000, duration: "90–120 minutes", category: "Events",
    includes: ["Full complexion routine", "Eye look of your choice", "Lashes and sculpting", "Long-wear finish"] },
  { id: "photoshoot", name: "Photoshoot Makeup", tagline: "Made to shine in every frame", price: 55000, duration: "90–120 minutes", category: "Events",
    includes: ["Camera-ready complexion", "Defined eyes and features", "Lashes and setting", "Look tailored to lighting and styling"] }
];

export type Product = { id: string; name: string; category: string; price: number; description: string; };
export const products: Product[] = [
  { id: "brush-set", name: "Everyday Brush Set", category: "Brushes", price: 18000, description: "A versatile set for blending, buffing and detail work." },
  { id: "mascara", name: "Lash Define Mascara", category: "Eyes", price: 9500, description: "Buildable definition for softly lifted-looking lashes." },
  { id: "liner", name: "Precision Eyeliner", category: "Eyes", price: 7000, description: "A smooth liner for subtle definition or a bold wing." },
  { id: "sponge", name: "Velvet Blend Sponge", category: "Tools", price: 5500, description: "A soft blending sponge for an even, seamless finish." },
  { id: "gloss", name: "Nude Glow Lip Gloss", category: "Lips", price: 8500, description: "A comfortable glossy finish for an everyday lip." },
  { id: "palette", name: "Warm Neutrals Palette", category: "Eyes", price: 22000, description: "Wearable warm tones for soft looks and statement glam." },
  { id: "pouch", name: "Beauty Essentials Pouch", category: "Accessories", price: 12000, description: "A neat home for the beauty essentials you reach for most." },
  { id: "setting", name: "Radiance Setting Mist", category: "Face", price: 14000, description: "A refreshing finishing mist for a fresh-looking makeup finish." }
];
