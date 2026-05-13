export type Locale = "en" | "am";

export type Messages = {
  nav: { brandName: string; home: string; menu: string; cart: string; aria: string };
  lang: { en: string; amShort: string };
  footer: {
    tagline: string;
    browseMenu: string;
    cart: string;
    rights: string;
    contact: string;
    followUs: string;
    instagramSoon: string;
    telegram: string;
    tiktok: string;
    instagram: string;
  };
  home: {
    tagline: string;
    titleLead: string;
    titleAccent: string;
    subtitle: string;
    callUs: string;
    ourSocials: string;
    topSellersTitle: string;
    topSellersSubtitle: string;
    viewFullMenu: string;
  };
  menu: {
    title: string;
    hint: string;
    hintBold: string;
    hintRest: string;
    empty: string;
  };
  product: {
    perKgSuffix: string;
    standardDesc: string;
    novaDesc: string;
    lineStandard: string;
    lineNova: string;
    addStandard: string;
    addNova: string;
  };
  cart: {
    title: string;
    subtitle: string;
    empty: string;
    browseMenu: string;
    qty: string;
    unitEach: string;
    boxes: string;
    each: string;
    remove: string;
    summary: string;
    subtotal: string;
    delivery: string;
    total: string;
    placeOrder: string;
    priceExcludesDelivery: string;
  };
  placeOrder: {
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyHint: string;
    goMenu: string;
    fullName: string;
    phone: string;
    emailOptional: string;
    address: string;
    notesOptional: string;
    placing: string;
    submitButton: string;
    orderSummary: string;
    errorEmpty: string;
    errorGeneric: string;
    errorNetwork: string;
    customizeTitle: string;
    customizeHint: string;
    personalMessageLabel: string;
    personalMessageHint: string;
    personalMessagePlaceholder: string;
    boxSizeLabel: string;
    boxSizeAsInCart: string;
    boxSizeStandard: string;
    boxSizeNova: string;
  };
  orderSuccess: {
    title: string;
    body: string;
    reference: string;
    orderMore: string;
    home: string;
  };
  eventsShowcase: {
    kicker: string;
    title: string;
    subtitle: string;
    weddingTitle: string;
    weddingBody: string;
    galaTitle: string;
    galaBody: string;
    intimateTitle: string;
    intimateBody: string;
    editorialTitle: string;
    editorialBody: string;
  };
};

export const messages: Record<Locale, Messages> = {
  en: {
    nav: {
      brandName: "Velvet Bloom",
      home: "Home",
      menu: "Arrangements",
      cart: "Cart",
      aria: "Main",
    },
    lang: { en: "EN", amShort: "አማ" },
    footer: {
      tagline: "Rose-forward arrangements, delivery, and event décor.",
      browseMenu: "Browse arrangements",
      cart: "Cart",
      rights: "All rights reserved.",
      contact: "Call us",
      followUs: "Follow us",
      instagramSoon: "soon",
      telegram: "Telegram",
      tiktok: "TikTok",
      instagram: "Instagram",
    },
    home: {
      tagline: "Fresh stems · Curated palettes · Delivered",
      titleLead: "Sculpted blooms for",
      titleAccent: "life's brightest chapters",
      subtitle:
        "Petite arrangements for quiet luxe moments; Grand doubles the stem count and visual volume for statements. Mix freely for gifts, anniversaries, and venue installs.",
      callUs: "Concierge call",
      ourSocials: "Follow the studio",
      topSellersTitle: "Signature stems",
      topSellersSubtitle: "Same base tiering — Petite for intimate scale, Grand for show-stopping volume.",
      viewFullMenu: "View all arrangements",
    },
    menu: {
      title: "Arrangements",
      hint: "Each card lists ",
      hintBold: "Petite",
      hintRest: " and Grand pricing. Grand is twice the botanical volume of Petite.",
      empty: "The garden list is being refreshed. Please visit again soon.",
    },
    product: {
      perKgSuffix: "",
      standardDesc: "Petite · studio scale",
      novaDesc: "Grand · statement scale",
      lineStandard: "Petite arrangement",
      lineNova: "Grand arrangement",
      addStandard: "Petite +",
      addNova: "Grand +",
    },
    cart: {
      title: "Your cart",
      subtitle: "Review tiers and quantities before sending the order to our studio.",
      empty: "Your cart is empty.",
      browseMenu: "Browse arrangements",
      qty: "Qty",
      unitEach: "each",
      boxes: "pieces",
      each: "per arrangement",
      remove: "Remove",
      summary: "Summary",
      subtotal: "Subtotal",
      delivery: "Delivery",
      total: "Total",
      placeOrder: "Place order",
      priceExcludesDelivery:
        "Product totals are for stems and design only — delivery is confirmed separately.",
    },
    placeOrder: {
      title: "Place order",
      subtitle:
        "No online payment yet — we confirm delivery, ribbon details, and payment by phone or WhatsApp. You'll get WhatsApp updates when the order is received and as it progresses.",
      emptyTitle: "Place order",
      emptyHint: "Add arrangements from the menu before placing an order.",
      goMenu: "Go to menu",
      fullName: "Full name",
      phone: "Phone (WhatsApp preferred)",
      emailOptional: "Email (optional)",
      address: "Delivery address",
      notesOptional: "Studio notes (optional)",
      placing: "Sending to studio…",
      submitButton: "Place order",
      orderSummary: "Order summary",
      errorEmpty: "Your cart is empty.",
      errorGeneric: "Could not place order.",
      errorNetwork: "Something went wrong. Try again.",
      customizeTitle: "Finishing touches",
      customizeHint: "Tell us how the pieces should read on arrival, and add a ribbon card if it's a gift.",
      personalMessageLabel: "Ribbon card message (optional)",
      personalMessageHint: "Short wishes or names — we letterpress a card up to ~280 characters.",
      personalMessagePlaceholder: "e.g. With love on your anniversary — A & M",
      boxSizeLabel: "Presentation scale",
      boxSizeAsInCart: "Match my cart tiers",
      boxSizeStandard: "Petite presentation (aligns with smaller cart lines)",
      boxSizeNova: "Grand presentation (statement scale)",
    },
    orderSuccess: {
      title: "Order received",
      body: "Thank you — our studio saved your request. We'll reach out on the number you provided to confirm stems, delivery timing, and payment, and we'll WhatsApp updates when we can.",
      reference: "Reference:",
      orderMore: "Order more",
      home: "Home",
    },
    eventsShowcase: {
      kicker: "Events & installs",
      title: "Scale, light, and silence",
      subtitle:
        "From runway-tight timelines to slow dinners — we choreograph botanical mass, negative space, and scent so the room reads on camera and in memory.",
      weddingTitle: "Weddings",
      weddingBody: "Ceremony density, cocktail pivot, and reception glow — one cohesive botanical arc.",
      galaTitle: "Galas & launches",
      galaBody: "Wayfinding florals, stage massing, and brand-adjacent palettes with photographic discipline.",
      intimateTitle: "Private tables",
      intimateBody: "Low vases, stem negative space, and candle rhythm tuned for conversation, not spectacle.",
      editorialTitle: "Editorial & sets",
      editorialBody: "Color studies, sculptural stems, and on-set continuity for campaigns and showcases.",
    },
  },
  am: {
    nav: {
      brandName: "Velvet Bloom",
      home: "መነሻ",
      menu: "አበቦቻችን",
      cart: "ዝርዝር",
      aria: "ዋና ማውጫ",
    },
    lang: { en: "EN", amShort: "አማ" },
    footer: {
      // Original: "የአበባ ማስዋብ፣ ማድረሻ እና የዝግጅት አስጣሪ ስራ። በመስመር ይዘዙ።"
      // Too literal. Rewritten to feel like a warm studio tagline.
      tagline: "ትኩስ አበባ፣ የተመረጠ ቀለም፣ እስከ በሩ ድረስ።",
      browseMenu: "አበቦቹን ይዩ",
      cart: "ዝርዝር",
      rights: "መብቱ በህግ የተጠበቀ ነው።",
      contact: "ይደውሉልን",
      followUs: "ተከታተሉን",
      instagramSoon: "በቅርቡ",
      telegram: "Telegram",
      tiktok: "TikTok",
      instagram: "Instagram",
    },
    home: {
      // Original tagline was a word-for-word copy of the English. Rewritten to feel native.
      tagline: "ትኩስ አበባ · የተመረጠ ቀለም · ወደ ቤትዎ",
      titleLead: "ለሕይወት ደማቅ ጊዜያት",
      // "brightest chapters" → "ደማቅ ቀናት" (vivid/glowing days) — more natural in Amharic
      titleAccent: "በጥበብ የተቀረጸ አበባ",
      subtitle:
        "Petite — ለቅርብ ሰው ስጦታ፣ ለጸጥተኛ ቅጽበት። Grand — ለሚታወስ፣ ለሚደነቅ። ለስጦታ፣ ለሰርግ ዓመት፣ ወይም ቦታ ለማስዋብ ሁለቱንም ይቀላቅሉ።",
      callUs: "ደውለው ያናግሩን",
      ourSocials: "ስራዎቻችንን ይከታተሉ",
      topSellersTitle: "የሚወደዱ አበቦቻችን",
      // Original was mechanical. Rewritten to sound like a shopkeeper explaining naturally.
      topSellersSubtitle: "Petite ለጠባብ ቦታ፤ Grand ለሰፊ፣ ለዓይን ለሚበቃ — ሁሉም ተመሳሳይ ጥራት።",
      viewFullMenu: "ሁሉንም አበቦች ይዩ",
    },
    menu: {
      title: "አበቦቻችን",
      hint: "እያንዳንዱ ",
      hintBold: "Petite",
      // Original hintRest was awkward. "ድርብ ነው" (it is double) is cleaner.
      hintRest: " እና Grand ዋጋ አለው። Grand የ Petite ድርብ ይዘት ነው።",
      empty: "አሁን ዝርዝር አልተዘጋጀም። ትንሽ ቆይተው ይመለሱ።",
    },
    product: {
      perKgSuffix: "",
      standardDesc: "Petite · ለግል",
      novaDesc: "Grand · ለሚደነቅ",
      lineStandard: "Petite አቀራረብ",
      lineNova: "Grand አቀራረብ",
      addStandard: "Petite +",
      addNova: "Grand +",
    },
    cart: {
      title: "የመረጧቸው",
      // Original subtitle was stiff. This reads like how a cashier would say it.
      subtitle: "ትዕዛዝ ከመላካቸው በፊት ዝርዝሩን ይፈትሹ።",
      empty: "ምንም አልመረጡም።",
      browseMenu: "አበቦቹን ይዩ",
      qty: "ብዛት",
      unitEach: "ለአንድ",
      boxes: "ቁጥር",
      each: "ለአንድ",
      remove: "አስወግድ",
      summary: "ማጠቃለያ",
      subtotal: "ንዑስ ድምር",
      delivery: "ማድረሻ",
      total: "ጠቅላላ",
      placeOrder: "ትዕዛዝ ላክ",
      // Original was fine but a bit cold. Added warmth.
      priceExcludesDelivery: "ዋጋዎቹ ለአበባ ብቻ ናቸው — የማድረሻ ክፍያ በኋላ አብሮ ይሰላል።",
    },
    placeOrder: {
      title: "ትዕዛዝ ላክ",
      // Original was very mechanical. Rewritten to feel like a real shop assistant explaining.
      subtitle:
        "አሁን በ online መክፈያ የለም — ክፍያ፣ ማድረሻ እና ሌሎች ዝርዝሮች በስልክ ወይም WhatsApp እናረጋግጣለን። ትዕዛዙ ሲደርሰን እና ሲሄድ WhatsApp ይልካሉልዎታለን።",
      emptyTitle: "ትዕዛዝ ላክ",
      emptyHint: "መጀመሪያ ከአበቦቹ ይምረጡ።",
      goMenu: "ወደ አበቦቹ ሂድ",
      fullName: "ሙሉ ስም",
      phone: "ስልክ (WhatsApp ቢሆን ይሻላል)",
      emailOptional: "ኢሜይል (አስፈላጊ አይደለም)",
      address: "ማድረሻ አድራሻ",
      notesOptional: "ልዩ ማስታወሻ (ካለዎት)",
      placing: "እየተላከ ነው...",
      submitButton: "ትዕዛዝ ላክ",
      orderSummary: "የትዕዛዝ ማጠቃለያ",
      errorEmpty: "ምንም አልመረጡም።",
      errorGeneric: "ትዕዛዙን መላክ አልተቻለም። እንደገና ይሞክሩ።",
      errorNetwork: "ኢንተርኔት ላይ ችግር አለ። ትንሽ ቆይተው ይሞክሩ።",
      customizeTitle: "የመጨረሻ ዝርዝሮች",
      // Original was stiff. "ስጦታ ከሆነ" is natural Amharic for "if it's a gift".
      customizeHint: "አበባው ሲደርስ እንዴት እንዲቀርብ ይፈልጋሉ? ስጦታ ከሆነ የካርድ መልእክት ይጨምሩ።",
      personalMessageLabel: "የካርድ መልእክት (አስፈላጊ አይደለም)",
      personalMessageHint: "ስም ወይም አጭር ምኞት — እስከ 280 ፊደላት።",
      personalMessagePlaceholder: "ለምሳሌ፦ በፍቅር፣ በዓመቱ ቀን — አ እና ም",
      boxSizeLabel: "የማቅረቢያ መጠን",
      boxSizeAsInCart: "ከዝርዝሬ ጋር ተመሳሳይ ይሁን",
      boxSizeStandard: "Petite — ለትንሽ አቀራረብ",
      boxSizeNova: "Grand — ለሰፊ፣ ለሚታወስ አቀራረብ",
    },
    orderSuccess: {
      // Original "ትዕዛዝዎ ደርሶናል!" was good but the body was robotic.
      title: "ትዕዛዝዎ ደረሰን!",
      body: "እናመሰግናለን — ትዕዛዙ ተቀምጧል። ስለ ክፍያ፣ ማድረሻ ጊዜ እና አበባ ዝርዝር ለማረጋገጥ በሰጡን ስልክ እናናግርዎታለን። ሂደቱን በWhatsApp እናሳውቆዎታለን።",
      reference: "የትዕዛዝ ቁጥር፦",
      orderMore: "ተጨማሪ ዕዘዙ",
      home: "ወደ መነሻ",
    },
    eventsShowcase: {
      kicker: "ዝግጅቶች እና ማስዋብ",
      // Original title "መጠን፣ ብርሃን እና ጸጥታ" was a direct translation and a bit odd.
      // "ለዓይን፣ ለካሜራ፣ ለትዝታ" (for the eye, for camera, for memory) is more evocative.
      title: "ለዓይን፣ ለካሜራ፣ ለትዝታ",
      subtitle:
        "ለሰርግ፣ ለግል ግብዣ፣ ለፎቶ ስራ — አበባው ቦታው ላይ ታሪክ እንዲናገር እናደርጋለን።",
      weddingTitle: "ሰርግ",
      // Original was OK but generic. "ከጥዋቱ እስከ ምሽቱ" (from morning to night) is vivid.
      weddingBody: "ከጥዋቱ ስነ ስርዓት እስከ ምሽቱ ድግስ — አንድ ቀለምና ሽታ ባለው የአበባ ታሪክ።",
      galaTitle: "የድርጅት ዝግጅቶች እና ምርቃቶች",
      galaBody: "ለመድረክ፣ ለብራንድ እና ለፎቶ የሚስማማ አቀራረብ — ፎቶው ላይ ይታያል።",
      intimateTitle: "የግል ግብዣ",
      // "ለወሬ የሚጋብዝ" (invites conversation) is a lovely natural Amharic phrase here.
      intimateBody: "ለወሬ የሚጋብዝ ቀለልያለ አቀራረብ — ጩኸት ሳይኖረው ቦታውን ያለብሳል።",
      editorialTitle: "ፎቶ እና ማስዋብ",
      editorialBody: "ለማስታወቂያ፣ ለፋሽን ወይም ለትርዒት — ካሜራ ላይ የሚኖር ቀለምና ቅርፅ።",
    },
  },
};

export function createTranslator(locale: Locale): (path: string) => string {
  const table = messages[locale];
  return (path: string) => getByPath(table, path) ?? path;
}

function getByPath(obj: unknown, path: string): string | undefined {
  const parts = path.split(".");
  let cur: unknown = obj;
  for (const p of parts) {
    if (cur !== null && typeof cur === "object" && p in cur) {
      cur = (cur as Record<string, unknown>)[p];
    } else {
      return undefined;
    }
  }
  return typeof cur === "string" ? cur : undefined;
}
