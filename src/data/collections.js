export const COLLECTIONS = [
  {
    slug: "disposables",
    categoryName: "Disposables",
    title: "Disposable Vapes in Delhi",
    seoTitle: "Buy Original Disposable Vapes in Delhi — ELFBAR, IGET, Lost Mary & Nasty",
    seoDescription:
      "Shop 100% QR-verified disposable vapes in Delhi NCR. ELFBAR Ice King 40K, Raya D3, IGET Move 50K, Lost Mary MT35000 & Nasty Bolt with 2-hour same-day delivery.",
    keywords: [
      "disposable vapes delhi",
      "buy disposable vape in delhi",
      "elfbar delhi",
      "iget delhi",
      "lost mary delhi",
      "vape shop delhi",
    ],
    intro:
      "Explore Delhi NCR's freshest range of high-puff disposable vapes from ELFBAR, IGET, Lost Mary, Nasty Bolt, and Bang Box. Every unit arrives factory-sealed with an official scratch-QR hologram for instant brand verification and 2-hour doorstep delivery.",
  },
  {
    slug: "pod-mod-kits",
    categoryName: "Pod & Mod Kits",
    title: "Pod & Mod Kits in Delhi",
    seoTitle: "Refillable Pod Systems & Mod Kits in Delhi — Uwell Caliburn, Vaporesso, VOOPOO",
    seoDescription:
      "Buy authentic refillable pod kits and vape mods in Delhi NCR. Uwell Caliburn G3/G4/G5, Vaporesso Armour, VOOPOO Argus & Geekvape B60 with same-day Delhi delivery.",
    keywords: [
      "pod kits delhi",
      "uwell caliburn delhi",
      "vaporesso delhi",
      "geekvape delhi",
      "refillable vape delhi",
      "vape shop delhi",
    ],
    intro:
      "Upgrade to long-term savings and crisp flavor with original refillable pod systems and regulated mod kits from Uwell Caliburn, Vaporesso, VOOPOO, Geekvape, and SMOK—delivered across Delhi, Gurugram, and Noida within 2 hours.",
  },
  {
    slug: "heated-devices",
    categoryName: "Heated Devices",
    title: "IQOS & Heated Tobacco Devices in Delhi",
    seoTitle: "IQOS ILUMA i & Heated Tobacco Kits in Delhi — Same-Day Delivery",
    seoDescription:
      "Order original IQOS ILUMA i Prime, ILUMA i One Midnight Black & Leaf Green editions in Delhi NCR with sealed packaging and express 2-hour doorstep dispatch.",
    keywords: [
      "iqos delhi",
      "iqos iluma delhi",
      "heated tobacco delhi",
      "buy iqos in delhi",
      "vape shop delhi",
    ],
    intro:
      "Shop authentic bladeless SMARTCORE INDUCTION IQOS ILUMA i Prime and IQOS ILUMA i One heated tobacco devices in Delhi NCR with discreet packaging and rapid same-day rider delivery.",
  },
  {
    slug: "nic-salts-kits",
    categoryName: "Nic Salts & Kits",
    title: "Nicotine Salts & E-Liquids in Delhi",
    seoTitle: "Original Nicotine Salts & E-Liquids in Delhi — VGOD & Imported Salts",
    seoDescription:
      "Shop authentic nicotine salts, VGOD Cubano Black Tobacco, and imported e-liquids in Delhi NCR with 2-hour express delivery and Cash on Delivery.",
    keywords: [
      "nicotine salts delhi",
      "nic salts delhi",
      "vgod cubano delhi",
      "e liquids delhi",
      "vape shop delhi",
    ],
    intro:
      "Discover smooth 50/50 VG/PG nicotine salts, rich tobacco blends like VGOD Cubano Black, and imported flavors matched for pod systems—delivered fresh across Delhi NCR.",
  },
  {
    slug: "coils-pods",
    categoryName: "Coils & Pods",
    title: "Replacement Pods & Vape Coils in Delhi",
    seoTitle: "Original Replacement Vape Pods & Coils in Delhi — Same-Day Delivery",
    seoDescription:
      "Order genuine replacement pods and mesh coils in Delhi NCR for VOOPOO Argus, Uwell Caliburn, Vaporesso GTX & SMOK Nord with 2-hour express delivery.",
    keywords: [
      "vape coils delhi",
      "replacement pods delhi",
      "voopoo argus pods delhi",
      "caliburn pods delhi",
      "vape shop delhi",
    ],
    intro:
      "Keep your refillable device tasting fresh with authentic replacement cartridges and mesh coils for VOOPOO Argus, Uwell Caliburn, Vaporesso, and Geekvape—available for 2-hour Delhi dispatch.",
  },
];

export function getCollectionBySlug(slug) {
  return COLLECTIONS.find((c) => c.slug === slug);
}

export function getCollectionSlugByCategory(categoryName) {
  const found = COLLECTIONS.find((c) => c.categoryName === categoryName);
  return found ? found.slug : "disposables";
}
