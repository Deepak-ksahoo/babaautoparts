// Baba Auto Parts & Bike Garage
// Call: 9861169078 | WhatsApp Only: 9556745708 | No Email
export const garageInfo = {
  shopName: "Baba Auto Parts",
  fullShopName: "Baba Auto Parts & Bike Garage",
  odiaName: "ବାବା ଅଟୋ ପାର୍ଟସ୍ ଓ ବାଇକ୍ ଗ୍ୟାରେଜ୍",
  odiaSubtitle:
    "Hero, Honda, Bajaj, TVS, Yamaha — ସବୁ Bike ଓ Scooty ର Genuine Spare Parts ଏବଂ Reliable Repairing Service.",
  brandsLine: "Hero • Honda • Bajaj • TVS • Yamaha",
  callPhone: "+919861169078",
  callDisplay: "9861169078",
  whatsappNumber: "919556745708",
  whatsappDisplay: "9556745708",
  timings: "Mon – Sat: 9:00 AM – 9:00 PM | Sunday: 9:00 AM – 2:00 PM",
  timingsShort: "Mon–Sat: 9 AM – 9 PM • Sun: 9 AM – 2 PM",
  address: "Satya Vihar, Rasulgarh, Bhubaneswar, Odisha 751010",
  shortAddress: "Satya Vihar, Rasulgarh, Bhubaneswar",
  googleMapsUrl: "https://maps.app.goo.gl/xdd7poAERk6M54rcA",
  heroVideo: "/media/shop-tour.mp4",
  shopPhoto: "/media/shop-front.webp",
  getWhatsAppLink: (customMessage) => {
    const msg = encodeURIComponent(
      customMessage ||
        "Namaste Baba Auto Parts! Mujhe Bike Spare Parts / Servicing ke baare mein puchhna hai."
    );
    return `https://wa.me/919556745708?text=${msg}`;
  },
};
