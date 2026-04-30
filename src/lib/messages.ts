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
    block1Title: string;
    block1Body: string;
    block2Title: string;
    block2Body: string;
    block3Title: string;
    block3Body: string;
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
      titleAccent: "life’s brightest chapters",
      subtitle:
        "Petite arrangements for quiet luxe moments; Grand doubles the stem count and visual volume for statements. Mix freely for gifts, anniversaries, and venue installs.",
      callUs: "Concierge call",
      ourSocials: "Follow the studio",
      block1Title: "Rose-led palettes",
      block1Body:
        "Velvet burgundy, blush, and sage stories — each piece sketched to your light, vessel, and scent preferences.",
      block2Title: "Delivery quoted separately",
      block2Body:
        "Prices cover botanicals and design only. Mileage and rush windows are confirmed when we reply by phone or WhatsApp.",
      block3Title: "Events & installs",
      block3Body:
        "Weddings, galas, and editorial sets: we align cadence with your planner and capture the room in photos.",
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
      addStandard: "Add Petite",
      addNova: "Add Grand",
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
        "No online payment yet — we confirm delivery, ribbon details, and payment by phone or WhatsApp. You’ll get WhatsApp updates when the order is received and as it progresses.",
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
      customizeHint: "Tell us how the pieces should read on arrival, and add a ribbon card if it’s a gift.",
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
      body: "Thank you — our studio saved your request. We’ll reach out on the number you provided to confirm stems, delivery timing, and payment, and we’ll WhatsApp updates when we can.",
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
      menu: "አቀራረብ",
      cart: "ዘምቢል",
      aria: "ዋና ማውጫ",
    },
    lang: { en: "EN", amShort: "አማ" },
    footer: {
      tagline: "የአበባ ማስዋብ፣ ማድረሻ እና የዝግጅት አስጣሪ ስራ። በመስመር ይዘዙ።",
      browseMenu: "አቀራረቦችን ይመልከቱ",
      cart: "ዘምቢል",
      rights: "መብቱ በህግ የተጠበቀ ነው።",
      contact: "ይደውሉልን",
      followUs: "ይከታተሉን",
      instagramSoon: "በቅርቡ",
      telegram: "ቴሌግራም",
      tiktok: "ቲክቶክ",
      instagram: "ኢንስታግራም",
    },
    home: {
      tagline: "አዲስ አበባ · የተመረጠ ቀለም · ፈጣን ማድረሻ",
      titleLead: "ለልዩ ጊዜያትዎ",
      titleAccent: "በጥንቃቄ የተዋቀ አበባ",
      subtitle:
        "ትንሽ (Petite) ለግል ስጦታ፤ ትልቅ (Grand) ለሰፊ እይታ። ለስጦታ፣ ለዝግጅት እና ለማስዋብ ይጠቀሙ።",
      callUs: "ይደውሉልን",
      ourSocials: "ማህበራዊ ገጾቻችን",
      block1Title: "የሮዝ ቀለም",
      block1Body: "ቡርጋንዲ፣ ሮዝ እና ሳግ ቀለሞች — ለብርሃንዎ እና ለቦታዎ የተስማሚ።",
      block2Title: "የማድረሻ ክፍያ",
      block2Body: "ዋጋዎች ለአበባ ብቻ ናቸው። ማድረሻ በስልክ ወይም ዋትስአፕ እንደሚስማማ ይነገራል።",
      block3Title: "ዝግጅቶች",
      block3Body: "የሰርግ፣ የኩባያ እና የፎቶ ስራ ማስዋቢያ በባለሙያዎ ጋር እንስማማለን።",
      topSellersTitle: "ተወዳጅ አቀራረቦች",
      topSellersSubtitle: "ትንሽ (Petite) ወይም ትልቅ (Grand) — እንደ መጠን ይምረጡ።",
      viewFullMenu: "ሁሉንም ይመልከቱ",
    },
    menu: {
      title: "አቀራረቦች",
      hint: "ዋጋዎች ",
      hintBold: "ትንሽ (Petite)",
      hintRest: " እና ትልቅ (Grand) ናቸው። ትልቁ ዕቃው የትንሹን ድርብ ነው።",
      empty: "በአሁኑ ጊዜ ዝርዝር የለም። እባክዎ በቅርቡ ተመልሰው ይምጡ።",
    },
    product: {
      perKgSuffix: "",
      standardDesc: "Petite · ትንሽ",
      novaDesc: "Grand · ትልቅ",
      lineStandard: "Petite አቀራረብ",
      lineNova: "Grand አቀራረብ",
      addStandard: "Petite ጨምር",
      addNova: "Grand ጨምር",
    },
    cart: {
      title: "የመረጧቸው",
      subtitle: "መጠን እና ዋጋ ያረጋግጡ ከዚያ ትዕዛዝ ይላኩ።",
      empty: "ምንም የመረጡት የለም።",
      browseMenu: "አቀራረቦችን ይመልከቱ",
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
      priceExcludesDelivery: "ዋጋዎች ለአበባ ብቻ ናቸው። የማድረሻ ክፍያ በኋላ ይሰላል።",
    },
    placeOrder: {
      title: "ትዕዛዝ ማረጋገጫ",
      subtitle:
        "ክፍያ እና ማድረሻ በስልክ ወይም ዋትስአፕ ይረጋገጣል። ሁኔታ ሲቀየር እናሳውቆታለን።",
      emptyTitle: "ትዕዛዝ ይዘዙ",
      emptyHint: "መጀመሪያ አቀራረቦችን ይምረጡ።",
      goMenu: "ወደ ሜኑ ተመለስ",
      fullName: "ሙሉ ስም",
      phone: "ስልክ (ዋትስአፕ ቢሆን ይመረጣል)",
      emailOptional: "ኢሜይል (ካለዎት)",
      address: "ማድረሻ አድራሻ",
      notesOptional: "ማስታወሻ (ካለዎት)",
      placing: "በመላክ ላይ...",
      submitButton: "ትዕዛዝ ላክ",
      orderSummary: "የትዕዛዝ ማጠቃለያ",
      errorEmpty: "ምንም የመረጡት የለም።",
      errorGeneric: "ትዕዛዙን መላክ አልተቻለም።",
      errorNetwork: "የኢንተርኔት ግንኙነት ችግር። እባክዎ እንደገና ይሞክሩ።",
      customizeTitle: "መጨረሻ ዝርዝሮች",
      customizeHint: "ስጦታ ከሆነ አጭር መልእክት ይጨምሩ።",
      personalMessageLabel: "የካርድ መልእክት",
      personalMessageHint: "ስም፣ ምኞት (ቢበዛ 280 ፊደላት)።",
      personalMessagePlaceholder: "ለምሳሌ፦ በፍቅር — አ እና ም",
      boxSizeLabel: "የማቅረቢያ መጠን",
      boxSizeAsInCart: "ከላይ በመረጥኩት መሰረት",
      boxSizeStandard: "Petite (ትንሽ) አይነት",
      boxSizeNova: "Grand (ትልቅ) አይነት",
    },
    orderSuccess: {
      title: "ትዕዛዝዎ ደርሶናል!",
      body: "እናመሰግናለን። በሰጡን ስልክ እንገናኝዎታለን፤ እንዲሁም በዋትስአፕ መረጃ እንልክልዎታለን።",
      reference: "መለያ ቁጥር፦",
      orderMore: "ተጨማሪ ይዘዙ",
      home: "ወደ መነሻ",
    },
    eventsShowcase: {
      kicker: "ዝግጅቶች",
      title: "መጠን፣ ብርሃን እና ጸጥታ",
      subtitle:
        "ለሰርግ፣ ለግል ግብዣ ወይም ለፎቶ — አበባውን እንደ ካሜራ እና እንደ ስሜት እንዲሰማ ያደርጋል።",
      weddingTitle: "የሰርግ ስነ ስርዓት",
      weddingBody: "ከቤተክርስቲያን እስከ ምሽት ድግስ — አንድ የተቀናጀ የአበባ ታሪክ።",
      galaTitle: "የኩባያ ዝግጅቶች",
      galaBody: "ለመንገድ፣ ለመድረክ እና ለምርት ማስታወቂያ የተስማሚ አቀራረብ።",
      intimateTitle: "ግል ግብዣ",
      intimateBody: "ለውይይት የተዘጋጀ ቀለም እና ቀላል አበባ — ከፍተኛ ድምፅ ሳይኖር።",
      editorialTitle: "ፎቶ እና ማስዋብ",
      editorialBody: "ለስዕል፣ ለማስታወቂያ እና ለትርኢት የተዘጋጀ አቀራረብ።",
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
