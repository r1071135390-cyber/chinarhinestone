import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/layout/CtaBand";
import { RESOURCES, getResource, getRelatedProducts } from "@/lib/v2";
import { buildArticleSchema, buildFAQSchema } from "@/lib/seo";

const SITE_URL = "https://chinarhinestone.com";

/* ── Article content ─────────────────────────────────────── */
type Section = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  /**
   * Optional inline image. Rendered below the heading (before any
   * paragraphs / bullets) as a responsive figure with a descriptive
   * alt and an optional caption. Use for diagram screenshots,
   * before/after comparisons, chart panels and similar editorial
   * visuals. Path is public-relative (e.g. "/resources/foo.jpg").
   */
  image?: { src: string; alt: string; caption?: string };
  /**
   * Optional in-body internal links, rendered as anchor chips after
   * the section content. Real clickable internal links with
   * descriptive anchor text (not plain-text mentions) — this is what
   * Google's crawler actually follows between /resources/* and
   * /heat-transfers/*.
   */
  links?: { label: string; href: string }[];
  /**
   * Optional comparison table. Rendered as a real <table> with a
   * <caption> and scoped headers so the data stays readable by
   * screen readers and can be picked up as structured comparison
   * data by search engines.
   */
  table?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
};

type Article = {
  intro: string;
  sections: Section[];
  /**
   * Optional FAQ block. Rendered as <details> elements after the last
   * section and emitted as FAQPage JSON-LD, which makes the article
   * eligible for FAQ rich results.
   */
  faq?: { q: string; a: string }[];
};

/* ── Inline link rendering ──────────────────────────────────
 *
 * Article prose is stored as plain strings so the content stays
 * easy to edit. To place a real, crawlable link inside a
 * sentence we use a minimal markdown-style token:
 *
 *   [anchor text](/resources/some-guide)      → internal <Link>
 *   [anchor text](https://example.org/spec)   → external <a>
 *
 * Everything outside the brackets renders as plain text, so
 * articles written before this helper existed need no changes.
 * Descriptive anchor text matters: Google's crawler follows the
 * link, and the anchor phrase is what tells it what the target
 * page is actually about.
 * ───────────────────────────────────────────────────────── */
const INLINE_LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

const LINK_CLASS =
  "font-medium text-blue-700 underline decoration-blue-700/30 underline-offset-2 transition hover:decoration-blue-700";

function RichText({ text }: { text: string }) {
  /* String.split with a capturing regex lays the output out as
   * [text, label, href, text, label, href, …] — even indexes are
   * plain text, odd indexes hold the two captured link parts. */
  const parts = text.split(INLINE_LINK);
  return (
    <>
      {parts.map((part, i) => {
        if (i % 3 === 2) return null;
        if (i % 3 === 0) return <span key={i}>{part}</span>;
        const href = parts[i + 1];
        return /^https?:\/\//.test(href) ? (
          <a
            key={i}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={LINK_CLASS}
          >
            {part}
          </a>
        ) : (
          <Link key={i} href={href} className={LINK_CLASS}>
            {part}
          </Link>
        );
      })}
    </>
  );
}

const ARTICLES: Record<string, Article> = {
  "heat-transfer-guide": {
    intro:
      "Custom heat transfers let garment manufacturers apply logos, graphics, labels and decorative effects with a heat press — no sewing, no screen-printing line, minimal garment handling. This guide covers the main technology families, how to choose between them, and what happens between artwork approval and bulk delivery.",
    sections: [
      {
        heading: "What Is a Custom Heat Transfer?",
        paragraphs: [
          "A heat transfer is a pre-manufactured graphic built on a carrier film. The decoration layer — silicone, PU, reflective material, rhinestones or specialty effects — is produced in our facility first, then applied to the finished garment with a heat press. This separates decoration production from garment production: your sewing line keeps moving, and branding becomes a fast final step.",
          "Because the transfer is produced before application, colors, dimensions and placement can be controlled to a specification and repeated across orders — which is why transfers are widely used for brand logos, care labels, names and numbers, and decorative graphics in garment manufacturing.",
        ],
      },
      {
        heading: "The Main Technology Families",
        bullets: [
          "Silicone — soft, stretchable and raised; the most common choice for performance apparel branding",
          "PU — thin, clean-edged and cost-effective for logos, names, numbers and multi-color graphics",
          "Reflective — high-visibility logos and safety markings for sportswear and workwear",
          "Rhinestone — precise stone placement for sparkling fashion and teamwear decoration, with a free online design tool",
          "3D & raised — dimensional effects with sharp edges for premium brand marks",
          "Glitter, flock and specialty — decorative effects including metallic, holographic and glow-in-the-dark finishes",
        ],
      },
      {
        heading: "How to Choose a Technology",
        paragraphs: [
          "Selection usually comes down to four questions: What fabric is the garment made of? How much does it stretch? What look and hand feel does the brand want? And how will the garment be washed in real use?",
          "A compression polyester top calls for a thin, stretchable system like silicone. A hi-vis workwear jacket needs reflective. A fashion tee can carry rhinestone or glitter. When several technologies fit, we help you compare hand feel, durability and unit cost with physical samples — not just a spec sheet.",
        ],
      },
      {
        heading: "From Artwork to Bulk Production",
        bullets: [
          "Artwork review — we check files, sizing and color separation, then confirm the recommended technology",
          "Sampling — a production-method sample is made for your approval before any bulk order",
          "Testing — application parameters are confirmed on your actual fabric, including wash and stretch testing where required",
          "Production — transfers are manufactured to the approved specification with in-process QC",
          "Delivery — transfers ship with application instructions matched to your press setup",
        ],
      },
    ],
  },

  "fabric-compatibility": {
    intro:
      "Fabric composition is the single biggest factor in heat transfer selection. The same logo can perform beautifully on a cotton tee and fail on a coated nylon shell — not because of the artwork, but because of the fabric. This guide explains what changes and how we evaluate it.",
    sections: [
      {
        heading: "Why Fabric Composition Matters",
        paragraphs: [
          "Every transfer system is engineered around a bonding temperature and an adhesive chemistry. The fabric determines whether the garment can tolerate that temperature, whether the surface will accept the bond, and how the applied transfer behaves when the fabric stretches, wicks moisture or gets washed repeatedly.",
        ],
      },
      {
        heading: "Cotton and Cotton Blends",
        paragraphs: [
          "Cotton is the most forgiving substrate: it tolerates standard application temperatures, and its fiber structure bonds well with all major transfer technologies. The practical variables are weave density and garment shrinkage — pre-shrunk garments and denser weaves give the most consistent results.",
        ],
      },
      {
        heading: "Polyester and Dye Migration",
        paragraphs: [
          "Polyester is the standard performance fabric, but it introduces two risks: dye migration, where disperse dyes bleed into the transfer during application or storage, and sensitivity in sublimated fabrics. We address this with dye-blocking layers, adjusted curing profiles and pre-testing on the actual dye lot whenever the garment is sublimated or deeply colored.",
        ],
      },
      {
        heading: "Nylon and Technical Shells",
        paragraphs: [
          "Nylon distorts at high temperatures, so transfers must be applied cooler and longer. Water-repellent coatings and seam-sealed constructions add further constraints. Silicone, reflective and selected specialty systems are the typical recommendations; adhesion testing on the coated fabric is essential before bulk production.",
        ],
      },
      {
        heading: "Stretch and Performance Fabrics",
        paragraphs: [
          "Once elastane content becomes significant, the transfer has to stretch and recover with the fabric. Stretch-compatible silicone and PU systems maintain adhesion and appearance through repeated flexing. Our fabric pages include a compatibility matrix by technology, and we validate stretch performance with cycle testing — not just a wash test.",
        ],
      },
      {
        heading: "Always Test Before Bulk",
        paragraphs: [
          "Compatibility tables are a starting point, not a guarantee: fabric finishes, dyes and constructions vary by supplier. For any new program we run application testing on your actual fabric and confirm the result with a physical sample before production begins.",
        ],
      },
    ],
  },

  "artwork-guidelines": {
    intro:
      "Good artwork files are the fastest path to accurate transfers and clean production. This guide covers the file formats, color specifications and sizing details that keep your transfer project on schedule.",
    sections: [
      {
        heading: "Vector Files Come First",
        paragraphs: [
          "Vector files (AI, EPS, SVG, PDF from vector source) define every edge mathematically, so we can scale your artwork to any transfer size without quality loss and cut separation layers precisely. For logos, lettering and technical graphics, vector is the format we ask for.",
        ],
      },
      {
        heading: "Raster Files: When They Work",
        paragraphs: [
          "Photographic, gradient or airbrushed artwork can only be raster. Provide PNG or PSD at 300 dpi or higher at the actual final transfer size. Low-resolution files pulled from web pages or presentations almost always need to be rebuilt before they can be produced.",
        ],
      },
      {
        heading: "Color Specification",
        bullets: [
          "Provide Pantone (PMS) references for critical brand colors — screens vary, references don't",
          "For rhinestone designs, colors are matched to our 32-color stone library",
          "Tell us the garment color up front; the same ink looks different on white, black and heather",
          "Specify any finish expectations: matte, gloss, metallic, translucent",
        ],
      },
      {
        heading: "Sizing and Placement",
        paragraphs: [
          "Send artwork at the exact intended size or tell us the target dimensions in inches or centimeters — including placement (left chest, full back, sleeve, hem label). If you are unsure, we can recommend standard sizes by garment type and placement during artwork review.",
        ],
      },
      {
        heading: "What We Check Before Production",
        paragraphs: [
          "Before anything is made, we review every file for line weights, minimum detail size, color separation count and overall reproducibility in the chosen technology. If something in the file will not survive production — a hairline stroke that will fill in, a gradient that can't be separated — we flag it and propose a fix, so the first physical sample is a useful one.",
        ],
      },
    ],
  },

  "heat-transfer-application-guide": {
    intro:
      "Applying transfers correctly is what protects the work put into producing them. This guide covers standard application parameters, fabric-specific adjustments and the checks that keep production consistent across shifts.",
    sections: [
      {
        heading: "Standard Application Parameters",
        paragraphs: [
          "The table below shows typical starting parameters by technology. Exact values for your order — temperature, pressure, dwell time and peel — are printed on the application sheet that ships with every production order, confirmed against your fabric during sampling.",
        ],
      },
      {
        heading: "Fabric-Specific Adjustments",
        bullets: [
          "Polyester: apply at the lower end of the temperature range and confirm the fabric's heat tolerance first",
          "Nylon and coated shells: reduced temperature with extended dwell time, tested before production",
          "Stretch fabrics: pre-stress check — apply, stretch and confirm the transfer flexes without cracking",
          "Moisture-wicking finishes: test adhesion on the finished fabric, not the raw fabric",
        ],
      },
      {
        heading: "Production Press Checklist",
        bullets: [
          "Confirm press temperature with a surface thermometer — displayed values drift on heavy-use presses",
          "Verify even pressure across the platen; uneven pressure shows up as partial adhesion",
          "Keep a first-off sample from each batch for comparison during the run",
          "Log temperature, pressure and dwell time per style so any shift can reproduce the original result",
        ],
      },
      {
        heading: "Common Issues and Fixes",
        bullets: [
          "Transfer lifts at edges — usually under-application: re-press with corrected temperature/pressure",
          "Color shift on dark garments — check for dye migration; dye-blocking layers may be required",
          "Indentation or shine around the graphic — pressure too high or dwell too long",
          "Cracking after stretching — wrong technology for the fabric's stretch level; consult us before rerunning",
        ],
      },
    ],
  },

  "silicone-vs-pu": {
    intro:
      "Silicone and PU are the two most-used transfer technologies in garment manufacturing — and the comparison comes up in almost every program. Both can carry a logo beautifully; they differ in hand feel, stretch, durability and cost structure.",
    sections: [
      {
        heading: "Quick Comparison",
        bullets: [
          "Hand feel — silicone is softer and more elastic; PU is thin and smooth",
          "Appearance — silicone has a raised, dimensional look; PU sits flatter with a clean edge",
          "Stretch — silicone recovers better on high-stretch fabrics; PU is good on moderate stretch",
          "Durability — both wash well when correctly matched to the fabric; silicone leads on stretch garments",
          "Cost — PU is generally the more economical option at volume",
        ],
      },
      {
        heading: "Choose Silicone When",
        bullets: [
          "The garment is high-stretch: compression wear, leggings, performance jerseys",
          "The brand wants a soft, premium hand feel with a raised texture",
          "The application is a main brand mark on activewear or sportswear",
        ],
      },
      {
        heading: "Choose PU When",
        bullets: [
          "You need crisp, multi-color graphics at a controlled cost",
          "The application is names, numbers or large logo programs on t-shirts and knitwear",
          "The garment has low-to-moderate stretch and a flat finish is preferred",
        ],
      },
      {
        heading: "The Honest Answer",
        paragraphs: [
          "For most programs the decision is confirmed by touching physical samples on the actual fabric — a spec sheet rarely settles a hand-feel question. We routinely provide both technologies as samples on the same fabric so your team can compare side by side before committing to bulk production.",
        ],
      },
    ],
  },

  "best-heat-transfers-for-sportswear": {
    intro:
      "Sportswear is the most demanding category for heat transfers: high-stretch fabrics, moisture management, repeated washing and brand-critical appearance. These are the technologies that consistently perform in performance apparel programs.",
    sections: [
      {
        heading: "What Sportswear Demands From a Transfer",
        bullets: [
          "Stretch and recovery — the graphic must flex with the fabric without cracking",
          "Breathability — thick or stiff transfers are noticeable on lightweight knits",
          "Wash durability — team and activewear are washed hot and often",
          "Clean brand reproduction — logos must stay sharp through the garment's life",
        ],
      },
      {
        heading: "Silicone for Main Branding",
        paragraphs: [
          "Silicone is the default for performance apparel branding: soft, elastic, raised and highly wash-durable on polyester and stretch fabrics. It handles the repeated flex of compression garments and keeps its shape where harder systems crack.",
        ],
      },
      {
        heading: "Reflective for Visibility",
        paragraphs: [
          "Running apparel, cycling kit and training gear use reflective logos and graphics for low-light visibility. Modern reflective transfers stay flexible enough for performance fabrics while maintaining high-visibility performance after repeated washing.",
        ],
      },
      {
        heading: "PU for Names, Numbers and Volume",
        paragraphs: [
          "For jersey numbers, player names and large-volume logo programs, PU offers crisp multi-color reproduction at the most economical unit cost — with enough stretch for standard knit sportswear.",
        ],
      },
      {
        heading: "Recommendations by Garment",
        bullets: [
          "Performance jerseys and tops — silicone main branding, PU names and numbers",
          "Compression wear — stretch-rated silicone only",
          "Running and cycling apparel — silicone or PU graphics plus reflective detailing",
          "Team uniforms — PU number programs with silicone crest options",
        ],
      },
    ],
  },

  "heat-transfer-durability": {
    intro:
      "Durability questions decide repeat orders: will the logo still look right after 30, 50, 100 washes? Here is how transfer durability is actually evaluated, what to expect from each technology, and the factors that matter more than most buyers realize.",
    sections: [
      {
        heading: "How Durability Is Evaluated",
        paragraphs: [
          "The industry baseline is repeated domestic wash cycles — typically 30 to 50 — followed by inspection for cracking, peeling, color change and edge lifting. For stretch garments we add stretch-cycle testing, because a transfer that survives the washing machine can still fail from repeated flexing in wear.",
        ],
      },
      {
        heading: "What to Expect by Technology",
        bullets: [
          "Silicone — excellent wash durability and the best stretch recovery; the standard for performance wear",
          "PU — very good wash performance on knits when correctly applied",
          "Reflective — retains visibility performance through extended wash cycles when applied to spec",
          "Rhinestone — stone retention depends on placement, fabric and garment care; wash testing confirms each program",
          "Specialty effects — durability varies by effect; glitter and foil systems are validated per program",
        ],
      },
      {
        heading: "What Actually Causes Failures",
        paragraphs: [
          "Most durability failures are not material failures — they are application failures. Under-temperature pressing, worn press platens, contaminated fabric finishes and home dryers all cause transfers to fail long before the material's limit. This is why we ship application parameters with every order and why sampling on your actual fabric matters.",
        ],
      },
      {
        heading: "Setting Expectations With Your Customers",
        paragraphs: [
          "Care instructions are part of durability: washing inside-out, avoiding bleach and industrial drycleaning where not rated, and low-heat drying all extend transfer life. We help our garment manufacturer customers set accurate care-label expectations for each technology and program so end-customer complaints stay low.",
        ],
      },
    ],
  },

  /* ── Long-tail: Dye migration on polyester ─────────────── */
  "dye-migration-prevention": {
    intro:
      "Dye migration is the single most common color-bleed defect we see on polyester garments. The white logo on a red sublimated jersey slowly turns pink in the press or in storage, and nobody catches it until the customer does. This guide explains what dye migration is, why polyester is uniquely vulnerable, and what we do — in coating, adhesive and process — to stop it.",
    sections: [
      {
        heading: "What Dye Migration Actually Is",
        paragraphs: [
          "Polyester is dyed with disperse dyes that sit inside the fiber rather than locking onto its surface. Under heat, those dye molecules become mobile again and travel into any material pressed against the fabric — including the adhesive, ink or coating of a heat transfer. The result is a transfer that gradually picks up the garment's color: white graphics turn pink on red jerseys, blue graphics go muddy on royal polyesters, and pastel prints shift toward the fabric's undertone.",
        ],
      },
      {
        heading: "Why Polyester Is Uniquely Vulnerable",
        bullets: [
          "Sublimated jerseys — dyes deposited during sublimation are the most mobile; they migrate under very mild heat",
          "Deep, saturated colors — the more dye packed into the fiber, the more there is to bleed",
          "Stretch knits — heat and pressure concentrate at raised points, accelerating migration at logo edges",
          "Storage in warm conditions — migration continues slowly in stacked cartons, sometimes appearing weeks after pressing",
        ],
      },
      {
        heading: "How We Prevent It",
        paragraphs: [
          "Three layers of prevention, applied in order. None of them is optional on a sublimated or deeply dyed polyester — together they stop migration under production conditions and storage.",
        ],
        bullets: [
          "Dye-blocking adhesive — a formulated polymer layer between fabric and graphic that physically traps migrating dye molecules; standard on every polyester DTF and most silicone recipes we ship",
          "Adjusted curing profile — lower press temperature, longer dwell time and a controlled cool-down reduce the heat energy available to mobilize dye",
          "Substrate choice — for very high-risk fabrics we move to DTF or migration-rated silicone rather than conventional PU systems that don't carry a barrier layer",
        ],
      },
      {
        heading: "What Garment Manufacturers Can Do",
        bullets: [
          "Tell us the dye method up front — sublimated, piece-dyed, garment-dyed and yarn-dyed fabrics all behave differently",
          "Send the actual garment or a dyed swatch with your artwork — lab samples are not enough to predict migration",
          "Avoid stacking hot transfers — let garments cool before folding or packing",
          "Store transfers in a cool, dry place — heat accelerates migration even when no transfer is happening",
        ],
      },
      {
        heading: "When Dye Migration Cannot Be Fully Stopped",
        paragraphs: [
          "There are fabric / dye combinations where even the best barrier cannot fully prevent bleed — typically very high-saturation sublimation prints in reds, royal blues and deep purples. In those cases we recommend running a test pressing on the exact garment, evaluating after 24 hours of room-temperature storage, and shifting the technology if the test shows unacceptable color shift. This is the honest answer: dye migration is a fabric problem, not a transfer problem, and the only permanent fix is the fabric.",
        ],
      },
    ],
  },

  /* ── Long-tail: Sourcing from China (high B2B intent) ──── */
  "sourcing-custom-heat-transfers-from-china": {
    intro:
      "Sourcing custom heat transfers from a Chinese manufacturer is a real B2B workflow — not a 'send artwork, get product' transaction. This article walks through the questions garment manufacturers should ask before committing: MOQ, lead time, sampling discipline, QC, communication, shipping and what the realistic first-order experience looks like.",
    sections: [
      {
        heading: "Why China for Custom Heat Transfers",
        paragraphs: [
          "China remains the center of garment decoration manufacturing for a reason: concentrated supply chains, multiple competing technologies under one roof, mature sampling and production capacity, and pricing that allows Western and regional manufacturers to compete on finished garment cost. The trade-off — distance, language, time zone and quality variability across factories — is real but manageable when you know what to evaluate.",
        ],
      },
      {
        heading: "What to Evaluate Before You Commit",
        bullets: [
          "Technology range — a supplier who can run silicone, reflective, DTF and specialty transfers keeps your program flexible; a single-technology factory forces you to split orders",
          "In-house sampling — sampling done on the production line, not a separate studio, gives samples that match bulk output",
          "MOQ by technology — rhinestone, silicone and reflective typically start at 100–500 pieces; DTF can run lower, hot-fix rolls are the most flexible",
          "Lead time — sample 5–10 days, bulk 10–25 days depending on technology and quantity; faster is possible at a price",
          "Communication — one named account contact, English fluency, and a documented review process for artwork and specs",
        ],
      },
      {
        heading: "The Sampling Process in Practice",
        paragraphs: [
          "The fastest way to evaluate a Chinese transfer supplier is to run a real sample program: send production artwork, request a sample on the actual garment or fabric, and judge on (a) color and dimensional accuracy, (b) application parameters, (c) wash performance after 5–10 cycles, and (d) whether the sample was actually produced on the line that will run the bulk order. A factory that refuses to sample on your fabric — or that insists on a generic test swatch — is a red flag for the bulk order that follows.",
        ],
      },
      {
        heading: "QC and Repeat Orders",
        bullets: [
          "Request a documented QC process — in-process inspection, AQL sampling, pre-shipment check",
          "Lock approved specifications in writing: Pantone references, dimensions, adhesive type, application parameters, packaging",
          "Plan repeat orders around the same specification — locked specs mean re-orders run without re-sampling",
          "Agree on defect handling before bulk — credit, replacement or rework, with thresholds documented",
        ],
      },
      {
        heading: "Shipping, Lead Time and Total Cost",
        paragraphs: [
          "Sea freight is the standard for full-bulk orders (20–35 days transit from Yiwu / Ningbo / Shanghai to most ports); air freight is reserved for samples and rush replenishments. Total landed cost should be modeled with the supplier's quote: per-piece price, sampling cost (often credited against the first bulk order), tooling or setup fees, freight, duty and any warehousing at the destination. A quote that looks cheaper on a per-piece basis is often more expensive once these adders are included.",
        ],
      },
      {
        heading: "What Working With Us Looks Like",
        paragraphs: [
          "We are a custom heat transfer manufacturer based in Yiwu, China, with production across silicone, reflective, rhinestone, DTF, 3D, PU and specialty technologies under one roof. Garment manufacturers send us artwork and project specs; we review files, recommend a technology, sample on the actual fabric when required, and manufacture the approved transfer to a locked specification that supports repeat orders. Quote requests are answered within 24 hours, and we work with programs from a few hundred pieces upward.",
        ],
      },
    ],
  },

  /* ── Heat Press Temperature & Time Chart ───────────────────
   *
   * Long-tail SERP target: "heat press temperature chart",
   * "heat press settings for cotton", "heat press time and
   * temperature for polyester", "heat press settings per
   * material". Three figures are embedded inline — a hero shot
   * of a press mid-application, a chart panel screenshot, and
   * a wrong/right comparison panel — all with descriptive alt
   * text so Google Images can index them and screen readers
   * can describe the page. Internal links to the technology
   * product pages anchor the article in the buying funnel.
   * ───────────────────────────────────────────────────────── */
  "heat-press-temperature-chart": {
    intro:
      "Heat press temperature and time is the single most common question we receive after a buyer receives a new transfer — the artwork is right, the fabric is right, but the press on the production line is set to a different temperature or dwell time and the transfer under-bonds, scorches, or lifts in the first wash. This guide gives you the exact heat press settings for every transfer material we produce, explains how to calibrate your press, and shows the most common mistakes we see on real production lines. If you are new to garment decoration, start with our heat transfer guide for context on the technology families before using the chart below.",
    sections: [
      {
        heading: "Why Temperature, Time and Pressure All Matter",
        paragraphs: [
          "A heat transfer bonds to fabric in three dimensions at once — temperature activates the adhesive, dwell time transfers heat through the transfer and into the fabric, and pressure ensures full contact across every contour of the artwork. If any one of the three is wrong, the transfer fails in a predictable way: under-temperature or short time produces a transfer that peels in the first wash; over-temperature or long time scorches the fabric and browns light colors; low pressure produces air pockets and edge lift. The settings below are starting points — every press behaves slightly differently, so always run a five-piece test before a production run, and verify the result with a wash test on the actual garment.",
          "Different transfer technologies also have different sensitivities. Silicone transfers are the most forgiving and tolerate a wider temperature window; reflective transfers are sensitive to over-temperature because the glass-bead layer degrades; rhinestone transfers are essentially glue-bonded and respond more to pressure than temperature; specialty technologies such as 3D silicone foam or luminous transfers have their own narrow windows. Our technology pages document the recommended settings per family — see silicone heat transfers, reflective heat transfers, rhinestone heat transfers, and DTF heat transfers for material-specific guidance.",
        ],
      },
      {
        heading: "The Complete Chart by Material",
        paragraphs: [
          "The chart below covers the fabrics our buyers apply transfers to most often: 100% cotton, 100% polyester, poly-cotton blends, nylon, spandex / elastane blends, leather and performance moisture-wicking knits. Use it as a starting point for any new program — then validate with a 5-piece wash-tested sample on the actual fabric.",
        ],
        bullets: [
          "Cotton (100%): 160 °C (320 °F), 15 seconds, medium pressure (~40 PSI / 2.8 bar)",
          "Polyester (100%): 150 °C (302 °F), 12 seconds, medium pressure (~40 PSI / 2.8 bar) — see also dye migration prevention on polyester",
          "Poly-Cotton blend (50/50): 155 °C (311 °F), 14 seconds, medium pressure (~40 PSI / 2.8 bar)",
          "Nylon: 140 °C (284 °F), 10 seconds, light-to-medium pressure (~30 PSI / 2.1 bar)",
          "Spandex / Elastane blend: 145 °C (293 °F), 12 seconds, medium pressure with stretch-recovery check",
          "Performance knit (moisture-wicking polyester): 145 °C (293 °F), 12 seconds, medium pressure",
          "Leather (genuine, vegetable-tanned): 150 °C (302 °F), 15 seconds, heavy pressure (~60 PSI / 4.1 bar)",
          "PU heat transfers on cotton: 150 °C (302 °F), 12 seconds, medium pressure — see silicone vs PU for hand feel and durability differences",
        ],
        image: {
          src: "/resources/heat-press-chart-panel.jpg",
          alt: "Heat press temperature and time chart for garment heat transfers, listing recommended temperature in Celsius and Fahrenheit, press time in seconds and pressure in PSI for cotton, polyester, poly-cotton blend, nylon, spandex blend, performance knit and leather.",
          caption: "Reference chart: starting settings by fabric. Always validate on the actual garment with a wash test before a production run.",
        },
      },
      {
        heading: "How to Calibrate Your Heat Press",
        paragraphs: [
          "Most production defects blamed on a 'bad transfer' are actually a mis-calibrated press. Calibration is a four-step routine you should run weekly, and any time you change the room (temperature and humidity both affect adhesive behavior), the platen cover (a worn cover changes effective pressure), or the transfer family you are running.",
        ],
        bullets: [
          "Step 1 — Temperature: place a calibrated thermocouple on the lower platen, close the press, and let it dwell for the rated time. The platen temperature at dwell should match the dial within ±3 °C. If it drifts more, the press has a controller or thermocouple issue — do not adjust transfer settings to compensate, fix the press.",
          "Step 2 — Pressure: use a pressure gauge (or a stack of 1 mm lead sheets) to confirm the press is delivering the PSI shown on its gauge. Pressure gauges drift, especially on pneumatic presses, and a 10 PSI drift can change the result on spandex or leather.",
          "Step 3 — Evenness: run a full-coverage test transfer on a wide swatch. Look for hot spots (darker areas) and cold spots (lifted corners). Uneven platen temperature is the most common cause of inconsistent results across a production run.",
          "Step 4 — Dwell-time verification: use a stopwatch. Operators routinely over-press by 3–5 seconds because they start counting when they close the press instead of when the press reaches full pressure. The difference is enough to scorch silicone on polyester.",
        ],
      },
      {
        heading: "Common Mistakes on Production Lines",
        paragraphs: [
          "The most common mistakes we see on real production lines — across silicone, PU, rhinestone and reflective programs — fall into three categories: temperature drift, dwell-time drift and pressure drift. The visual below shows the result of a typical wrong/right test: the left fabric was pressed at 180 °C for 25 seconds with light pressure (operator mis-set the press); the right fabric was pressed at the correct 155 °C for 14 seconds at 40 PSI on the same transfer.",
          "If you are seeing any of these defects on your line, the fix is almost always in the press settings, not the transfer:",
        ],
        bullets: [
          "Scorched fabric or browned light colors → temperature too high, or dwell time too long (most common on cotton and light-color PU transfers)",
          "Transfer lifts in the first wash → temperature too low, dwell time too short, or pressure too light (most common on nylon and performance knits)",
          "Sticky carrier film that won't release → press is under-temperature or the transfer is the wrong type for the fabric (see fabric compatibility guide)",
          "Glossy or 'shiny' appearance where the sample was matte → over-temperature has partially re-melted the adhesive layer",
          "Edge lift on detailed areas → pressure too low, or the platen is uneven — run the calibration routine above",
        ],
        image: {
          src: "/resources/heat-press-mistakes-panel.jpg",
          alt: "Side-by-side comparison of heat press mistakes: a scorched cotton fabric with a faded and partially lifted transfer on the left labeled 'Wrong' (pressed at 180 degrees celsius for 25 seconds with light pressure), versus a vibrant fully-bonded transfer on the right labeled 'Right' (pressed at 155 degrees celsius for 14 seconds at 40 PSI).",
          caption: "Wrong vs. Right: same transfer, same fabric, different press settings. Defects are almost always in the press, not the transfer.",
        },
      },
      {
        heading: "Choosing the Right Transfer for Your Fabric",
        paragraphs: [
          "Settings alone will not save a transfer that is the wrong technology for the fabric. Cotton accepts almost every technology; polyester needs dye-migration-safe systems; nylon and stretch knits need flexible constructions. If you are specifying a new program, the most common starting point is silicone for performance apparel and sportswear, PU for cost-sensitive branding on cotton and poly-cotton, reflective for safety and visibility programs, and DTF for full-color photographic artwork. For an overview, see our heat transfer guide and the silicone vs PU comparison. For sourcing questions (MOQ, sampling, lead time), see sourcing custom heat transfers from China.",
        ],
      },
      {
        heading: "Get Settings Specific to Your Program",
        paragraphs: [
          "Every transfer we ship ships with a recommended settings card tuned to your fabric, technology and program. If the card is missing or you have changed fabric since the original order, send us the fabric spec and the transfer batch number and we will re-issue the recommended settings within one business day — usually same-day. For new programs, send us the artwork and a fabric swatch and we will produce a 5-piece sample with the correct settings locked in.",
        ],
      },
    ],
  },

  /* ── Rhinestone Sizes Chart & SS Stone Size Guide ──────────
   *
   * Long-tail SERP targets: "rhinestone sizes chart", "ss6
   * size", "ss8 vs ss10", "rhinestone size comparison",
   * "what is ss10 rhinestone", "rhinestone size in mm",
   * "ss rhinestone size chart", "rhinestone iron on size",
   * "hot fix rhinestone size". Three figures embedded inline
   * (cover photo, chart panel, side-by-side size comparison)
   * — all with semantic alt text. Deep-links to seven
   * rhinestone product pages so the article drives the
   * buying funnel. The reverse link is wired in
   * lib/v2.ts → getRelatedResources.
   * ───────────────────────────────────────────────────────── */
  "rhinestone-sizes-chart": {
    intro:
      "Rhinestone size is the single biggest decision when specifying a custom rhinestone transfer — and the most common source of mis-orders. A logo that looks refined in SS16 can look chunky and toy-like in SS6, while a delicate letterform in SS20 will read from across the room but can dominate a small design. This guide explains what the SS numbering actually means in millimetres, shows the full SS6 → SS34 reference chart, and gives you a practical method to pick the right size for your artwork, fabric and viewing distance. For the technology overview see our [rhinestone heat transfers](/heat-transfers/rhinestone-heat-transfers) family; for press settings after you have a transfer in hand, see the [heat press temperature & time chart](/resources/heat-press-temperature-chart); and if you have not designed a rhinestone transfer yet, start with [how to make custom rhinestone transfers](/resources/how-to-make-custom-rhinestone-transfers), which walks the whole design-to-production flow around this chart.",
    sections: [
      {
        heading: "What SS Sizes Actually Mean",
        paragraphs: [
          "SS stands for Stone Size and originates from the original Swarovski sizing system used across the crystal-rhinestone industry. Today every major rhinestone manufacturer — Swarovski, Preciosa, our Chinese A-grade and B-grade stones — uses the same SS numbering, which is why a SS10 stone from one supplier is dimensionally identical to a SS10 from another (within cut tolerance). The rule is counter-intuitive: a higher SS number means a smaller stone, not a larger one. SS6 is 2.0 mm across the table; SS30 is 6.3 mm. The number tracks historical use, not physical size — it is one of the most-asked questions from new buyers, and worth getting right the first time.",
          "Two more numbers you will see on a stone spec: PP (Pearl Plate) is an older parallel numbering used mostly for flat-back pearls and crystals, where PP means the same as SS for our purposes. And \"ss\" written in lowercase is the same as \"SS\" — there is no case-sensitivity, the industry just capitalises the abbreviation. If you have an old artwork file referenced in PP, the PP → SS conversion for our program is: PP16 ≈ SS6, PP21 ≈ SS8, PP24 ≈ SS10, PP30 ≈ SS12, PP39 ≈ SS16, PP45 ≈ SS20.",
        ],
      },
      {
        heading: "The Complete SS Size Reference Chart",
        paragraphs: [
          "The chart below covers every SS size we regularly run in our production. The \"Size (mm)\" column is the table diameter of a single stone, which is what rhinestone-transfer design software (and your production file) uses for stone placement and gap calculation. The \"Application\" column describes the typical garment use; a 4-inch-wide logo on a center-chest placement works with most sizes, but the visual effect changes dramatically.",
        ],
        bullets: [
          "SS6 — 2.0 mm — ultra-fine detail, small text, sub-1-inch logos, monograms, lettering on kidswear",
          "SS8 — 2.4 mm — small detail, monograms, fine-line artwork, premium fashion logos",
          "SS10 — 2.7 mm — the most popular size, balanced sparkle, full chest logos, team numbers",
          "SS12 — 3.1 mm — slightly larger, more sparkle, used on cheer and dance uniforms",
          "SS16 — 3.8 mm — bold logos, large initials, statement graphics, dance and stage wear",
          "SS20 — 4.6 mm — maximum sparkle for garment logos, single-stone focal points, large number sets",
          "SS30 — 6.3 mm — statement crystals, single-stone accents, runway and costume, not for full logos",
          "SS34 — 7.0 mm — extra-large focal stones, couture accents, not used for full logos",
        ],
        image: {
          src: "/resources/rhinestone-sizes-chart-panel.jpg",
          alt: "Rhinestone SS size reference chart showing the size in millimetres and inches for SS6 (2.0 mm), SS8 (2.4 mm), SS10 (2.7 mm), SS12 (3.1 mm), SS16 (3.8 mm), SS20 (4.6 mm), SS30 (6.3 mm) and SS34 (7.0 mm), with recommended garment application for each size — small detail through to statement single-stone accents.",
          caption: "Reference chart: SS size to millimetre to garment application. Always specify the size in the artwork file, not the name of the stone grade.",
        },
      },
      {
        heading: "How to Choose the Right Size for Your Design",
        paragraphs: [
          "There are three variables that drive the size decision: the physical size of the design on the garment, the viewing distance the design is meant to be read at, and the fabric / placement. A 4-inch chest logo that will be read at arm's length (1 m) wants SS10 or SS12 — small enough to show clean letterforms, large enough to sparkle. The same logo on a back-yoke 6 inches wide can carry SS16 because there is more room between letters and the design is read from further away. A single letter on a cap front (sub-1-inch) wants SS8 or smaller; the artwork cannot resolve larger stones without the letterform collapsing into a solid shape.",
          "Fabric and placement matter too. Stretch fabrics (lycra, spandex, performance knits) tolerate small stones well because the matrix flexes with the garment; large stones (SS20 and up) on a tight stretch fabric can pop off under repeated elongation. Heavy knits and outerwear comfortably carry larger stones because the fabric supports them. For high-stretch placements, see our performance fabric compatibility guidance — the same logic that informs silicone and DTF choice applies to rhinestone size selection.",
        ],
        image: {
          src: "/resources/rhinestone-sizes-comparison-panel.jpg",
          alt: "Side-by-side size comparison of the same heart shape rhinestone design rendered in four SS sizes — SS6 (tiny), SS10 (small), SS16 (medium) and SS20 (large) — on separate black fabric swatches, labelled below each sample. The image shows how the same artwork reads differently as stone size increases: dense and fine at SS6, balanced and clear at SS10, bolder at SS16, and a statement focal at SS20.",
          caption: "Same artwork, four SS sizes. SS10 is the workhorse for most programs; SS16 reads as bold; SS20 is for statement and stage wear.",
        },
      },
      {
        heading: "Iron-On vs Hot-Fix: Which Application by Size?",
        paragraphs: [
          "The two main application methods — iron-on (a pre-glued transfer that you press on) and hot-fix (loose stones, applied one at a time with a hot-fix tool or machine) — behave differently across SS sizes. For garment-manufacturer programs the practical rule is: iron-on transfers are the right choice for SS6 through SS20, hot-fix is reserved for special cases (custom stone placement, garment embellishment at retail) or for very large stones (SS30 and SS34) where a pre-laid matrix is impractical.",
          "Iron-on transfers give you a pre-aligned matrix in the exact artwork shape, which means uniform spacing, no stone loss in application, and a fast production line — the garment receives a single press. The trade-off is that the design must be reproducible from artwork, and very small details can be limited by the minimum stone-spacing of the smallest size used. Hot-fix gives you total freedom to place each stone but is much slower on a production line and depends on operator skill. Most of our programs are iron-on; we recommend it unless there is a specific reason to choose hot-fix. See rhinestone iron-on transfers and rhinestone hot-fix transfers for the technology-specific product pages.",
        ],
      },
      {
        heading: "Stone Grade, AB Finish, and How They Affect the Look",
        paragraphs: [
          "Size determines the silhouette of the design; grade and finish determine the sparkle. Our rhinestone product line covers four stone grades — China A-grade crystal, China B-grade crystal, premium imported crystals, and special-effect stones — each with consistent cut and clarity at the SS sizes above. Within a grade, the AB (Aurora Borealis) finish adds an iridescent coating that shifts colour in the light; it is the single most common finish upgrade we run on fashion and cheer programs, and the price impact is modest relative to the visual difference.",
          "Larger stones show grade and finish more obviously than smaller ones. An SS10 China B-grade stone looks very similar to an SS10 China A-grade stone in a logo at chest height; the same two stones at SS20 read more differently because the cut facets are larger and any cloudiness in the crystal is more visible. For most programs, SS10 in China A-grade AB is the sweet spot for cost-effective sparkle. For maximum impact on dance, runway, and performance uniforms, SS16 in premium imported AB is the high end.",
        ],
      },
      {
        heading: "Common Mistakes When Ordering Custom Rhinestone Transfers",
        paragraphs: [
          "Four mistakes we see on almost every mis-ordered program, in order of frequency:",
        ],
        bullets: [
          "Specifying the size in the artwork file, not in the conversation — the file should name the SS size in millimetres (e.g. 2.7 mm = SS10) on the production layer; a verbal \"SS10\" in an email is easy to misread and the studio will default to SS12 if the file is ambiguous. See our artwork guidelines for the production-layer convention.",
          "Choosing a size too large for the letterforms — fine-script fonts with thin strokes lose readability at SS16 and above; either increase the artwork size or drop to SS12 or SS10. A 5 mm letterform with 1 mm strokes cannot resolve SS16 cleanly.",
          "Ignoring fabric stretch — SS16 and larger on a stretch placement (leggings, performance tees, dance leotards) will lose stones under repeated stretch; either drop to SS10 / SS12 or use a stretch-tolerant matrix (our performance fabric compatibility page covers the construction).",
          "Forgetting to spec the AB finish explicitly — AB is an additional finish on top of the base stone, and it is an opt-in on every quote. If you want AB, say so; if you don't, the order will run as crystal clear (still very sparkly, but no colour shift).",
        ],
      },
      {
        heading: "Get a Sample at the Right Size Before You Order Bulk",
        paragraphs: [
          "Once you have an SS size in mind, the fastest path to a confident bulk order is a 5-piece sample on the actual fabric. Send us the artwork file, the target fabric spec, the SS size in millimetres on the production layer, and the stone grade / finish. We will produce the sample, ship it to you, and lock the specification for the bulk run. The same program can be re-quoted in a different size at no tooling cost if the first sample is not the right look — which is why we recommend sampling on the actual garment before committing to 1,000+ pieces.",
          "If you are still deciding between sizes, send two artwork versions and we will sample both — the cost difference is small and the visual answer is worth the few extra days.",
        ],
      },
    ],
  },

  /* ── Custom rhinestone transfer process (long-tail SERP) ─────
   *
   * Long-tail SERP targets: "how to make custom rhinestone
   * transfers", "custom rhinestone design online", "design your
   * own rhinestone transfer", "rhinestone transfer maker",
   * "rhinestone logo design tool", "custom rhinestone heat
   * transfers wholesale". The article owns the B2B intent
   * from designers and small brands who want a working rhinestone
   * transfer without learning CAD. Four inline figures (cover
   * shot, designer-tool mockup, four-step process panel, SS size
   * comparison) — all with semantic alt text for image SEO. Six
   * internal links to rhinestone + technology product pages so
   * the article directly drives the buying funnel.
   * ───────────────────────────────────────────────────────── */
  "how-to-make-custom-rhinestone-transfers": {
    intro:
      "Making a custom rhinestone transfer used to mean handing an Illustrator file to a stone-placement studio and waiting a week for a digital proof. Today the design step runs in your browser — you upload artwork, pick the SS stone size, choose from a 32-color library, and watch the design come up live on a t-shirt mockup before you commit. This guide walks through every step of the process: from the first artwork upload, through stone grade and finish selection, to the heat-press settings that bond the finished transfer to the garment. If you are new to rhinestone programs start here; if you are sizing an existing design, jump to the [rhinestone sizes chart](/resources/rhinestone-sizes-chart). For the wider decoration context, a [heat press](https://en.wikipedia.org/wiki/Heat_press) is the machine that does the bonding — everything below happens inside one.",
    sections: [
      {
        heading: "Step 1 — Upload Your Artwork or Start from a Template",
        paragraphs: [
          "Every custom rhinestone transfer starts with the design. The fastest path is to upload a vector file (AI, EPS, SVG, or a vector-source PDF). Vector artwork lets the design tool scale your logo to any size without quality loss and place stones along mathematically clean edges. If you only have a raster file (PNG, JPG), most tools can still process it at 300 dpi or higher; anything below 150 dpi will look pixelated at the stone-placement stage and is worth redrawing before you order.",
          "If you don't have artwork yet, most rhinestone design tools — including ours — ship with a library of editable templates: hearts, stars, letters, numbers, mascots, monograms, flames, wings, and standard shapes. Pick a template, recolor it, and you're effectively designing without a vector file. The free online design tool is linked from our [rhinestone heat transfers](/heat-transfers/rhinestone-heat-transfers) page; no account or install is required to start a design.",
        ],
        image: {
          src: "/resources/custom-rhinestone-designer-tool.jpg",
          alt: "Browser-based rhinestone design tool interface showing a heart-shaped rhinestone design preview rendered on a black t-shirt mockup, with a 32-color stone palette swatches panel and SS6 to SS20 size selector buttons for live design preview.",
          caption: "The free online design tool: upload artwork, pick stones, see the design on the garment before you commit.",
        },
        links: [
          { label: "Rhinestone heat transfers", href: "/heat-transfers/rhinestone-heat-transfers" },
          { label: "Artwork guidelines", href: "/resources/artwork-guidelines" },
        ],
      },
      {
        heading: "Step 2 — Set the Design Size and Stone Spacing",
        paragraphs: [
          "Once the artwork is in, the next decision is the design size on the garment. The two most common placements are center-chest (typically 3 to 5 inches / 7.5 to 12.5 cm wide) and full back (typically 9 to 12 inches / 23 to 30 cm wide). Set the width in inches or centimetres; the design tool will lock the aspect ratio and recompute the height automatically. Always size to the garment and the viewing distance — a 4-inch chest logo is read at arm's length and wants a different stone size than a 10-inch back panel read from across a room.",
          "Stone spacing — the gap between individual stones — is the second decision. Tight spacing gives a denser, more solid look with stronger sparkle; wider spacing reads as more individual stones and works for fine-line art or letterforms. The default in most design tools is a tight, even spacing; loosen it slightly for lettering and fine details to keep the shapes readable. If you are not sure how a given design size and stone size interact, work through the [rhinestone SS size chart](/resources/rhinestone-sizes-chart) before you settle on a specification.",
        ],
        links: [
          { label: "Rhinestone sizes chart", href: "/resources/rhinestone-sizes-chart" },
        ],
      },
      {
        heading: "Step 3 — Choose SS Size, Stone Grade, and Finish",
        paragraphs: [
          "Three selection layers drive the look and the cost. SS size is the silhouette of the design: SS6 for ultra-fine detail, SS10 for balanced logos, SS16 for bold statements, SS20 for focal points. Stone grade determines the sparkle: China A-grade for sportswear and teamwear at production pricing, China B-grade for budget programs on kidswear and promos, premium imported crystal for high-end fashion. The AB (Aurora Borealis) finish is an iridescent coating that shifts colour in the light — it is the most common upgrade on fashion and cheer programs and the price impact is modest relative to the visual difference.",
          "For full sizing, application, and grade guidance see the [rhinestone sizes chart](/resources/rhinestone-sizes-chart) and the [rhinestone heat transfers](/heat-transfers/rhinestone-heat-transfers) family page. The short rule: SS10 China A-grade AB is the cost-effective workhorse for most programs, and SS16 premium AB is the high end for dance and runway.",
        ],
        image: {
          src: "/resources/custom-rhinestone-sizes-comparison.jpg",
          alt: "Side-by-side comparison of the same heart-shaped rhinestone design rendered in five different SS stone sizes on separate black fabric swatches, arranged from smallest to largest — showing how stone size changes the silhouette, density, and visual weight of the same artwork.",
          caption: "Same artwork, five SS sizes. SS10 is the workhorse for most programs; SS16 reads as bold; SS20 is for statement and stage wear.",
        },
        links: [
          { label: "Rhinestone sizes chart", href: "/resources/rhinestone-sizes-chart" },
          { label: "China grade A rhinestone", href: "/heat-transfers/rhinestone-china-grade-a" },
          { label: "China grade B rhinestone", href: "/heat-transfers/rhinestone-china-grade-b" },
        ],
      },
      {
        heading: "Step 4 — Preview on a Garment Mockup and Adjust Colors",
        paragraphs: [
          "Before you place the order, preview the design on a t-shirt (or any garment color) in the design tool. The mockup shows the design at scale on the actual fabric color you will be pressing onto — light-on-dark and dark-on-light read very differently, and the same color stone looks brighter on a black tee than on a heather grey. Use the 32-color library to swap colors in and out until the design matches the brand palette; if the design needs a color we don't stock, our stone library is supplemented by special-order colors at MOQ 1,000 pieces per design.",
          "This is also the moment to confirm the placement. Center-chest is the default, but a left-chest or full-back placement is a one-click change in the tool. For unusual placements (sleeve, hem, yoke) talk to us before sampling — some placements need a different adhesive grade to survive repeat wash cycles. If the design is multi-color, the [multi-color rhinestone transfers](/heat-transfers/rhinestone-multi-color) page explains how we handle color separation across the stone matrix.",
        ],
        links: [
          { label: "Multi-color rhinestone transfers", href: "/heat-transfers/rhinestone-multi-color" },
          { label: "Fabric compatibility", href: "/resources/fabric-compatibility" },
        ],
      },
      {
        heading: "Step 5 — Submit the Design and Approve the Proof",
        paragraphs: [
          "Once the preview is right, submit the design through the tool. Our studio receives a production file with the SS size, grade, finish, color list, dimensions, and artwork vector. Within one business day we send back a digital proof showing the stone layout on the same garment color, with a stone count and per-piece quote. Approve the proof (or request changes — color swaps and size changes are free at this stage) and we move to production sampling if your program needs physical approval, or straight to bulk if you are re-ordering an approved spec.",
        ],
        image: {
          src: "/resources/custom-rhinestone-process-panel.jpg",
          alt: "Four-panel workflow diagram showing the custom rhinestone transfer production process: panel 1 shows a vector logo file on a design workstation, panel 2 shows a t-shirt mockup with a rhinestone heart design rendered in blue stones, panel 3 shows a gloved hand placing SS10 rhinestones into a metal mold on the production line, panel 4 shows the finished rhinestone heart on a clear carrier film ready for heat-press application — connected by directional arrows.",
          caption: "From artwork to finished transfer: four steps, roughly 7–10 business days for a sampled bulk order.",
        },
      },
      {
        heading: "Step 6 — Production, QC, and Delivery",
        paragraphs: [
          "Production runs on the same line that produced the approved sample, in the same facility, with in-process QC at the stone-placement and adhesive-coat stages. Every production order ships with a recommended heat-press settings card tuned to your fabric, technology and program — most [iron-on rhinestone transfers](/heat-transfers/rhinestone-iron-on) apply at 165 °C (330 °F) for 15 seconds at medium pressure, but the exact card is matched to your fabric during sampling. For full press parameters across every transfer material we produce, see the [heat press temperature & time chart](/resources/heat-press-temperature-chart).",
          "Standard lead times are 5–10 business days for samples and 10–20 business days for bulk, depending on quantity and the stone grade. Repeat orders run on the locked specification with no re-sampling required, which is why most of our garment-manufacturer customers specify a program once and reorder on the same file for seasons. When you need a different application method — for retail embellishment or stones larger than the transfer matrix allows — [hot-fix rhinestone](/heat-transfers/rhinestone-hot-fix) is the alternative.",
        ],
        links: [
          { label: "Heat press temperature chart", href: "/resources/heat-press-temperature-chart" },
          { label: "Iron-on rhinestone transfers", href: "/heat-transfers/rhinestone-iron-on" },
          { label: "Hot-fix rhinestone transfers", href: "/heat-transfers/rhinestone-hot-fix" },
        ],
      },
      {
        heading: "What File Format and Resolution Do You Need?",
        paragraphs: [
          "Vector source is always preferred: AI, EPS, SVG, or a PDF exported from a vector source. For raster artwork, supply PNG or PSD at 300 dpi or higher at the actual final transfer size. Photographs and gradients cannot be reproduced as rhinestone (the technology is fundamentally a stone-placement medium) but vector logos, line art, lettering, monograms, mascots and most graphic logos convert cleanly. If your file is below the resolution bar, send what you have — we will tell you in the artwork review whether it can run as-is or needs a redraw. For a full file-prep guide see [artwork guidelines](/resources/artwork-guidelines).",
        ],
        links: [
          { label: "Artwork guidelines", href: "/resources/artwork-guidelines" },
        ],
      },
      {
        heading: "Common Mistakes to Avoid on Your First Order",
        bullets: [
          "Specifying the size in conversation, not in the file — the file should name the SS size in millimetres (e.g. 2.7 mm = SS10) on the production layer; a verbal 'SS10' in an email is easy to misread and the studio will default to SS12 if the file is ambiguous",
          "Choosing a size too large for the letterforms — fine-script fonts with thin strokes lose readability at SS16 and above; either increase the artwork size or drop to SS12 or SS10",
          "Ignoring fabric stretch — SS16 and larger on a stretch placement (leggings, performance tees, dance leotards) will lose stones under repeated stretch; either drop to SS10 / SS12 or use a stretch-tolerant matrix",
          "Forgetting to spec the AB finish explicitly — AB is an additional finish on top of the base stone; if you want AB, say so; if you don't, the order will run as crystal clear",
          "Skipping the fabric compatibility check — cotton, polyester and stretch knits all take rhinestone transfers, but the adhesive grade, press temperature, and stretch tolerance differ; see fabric compatibility before you sample on a new substrate",
        ],
      },
      {
        heading: "Sample First, Then Bulk — The Fastest Path to a Confident Order",
        paragraphs: [
          "Once you have an SS size and grade in mind, the fastest path to a confident bulk order is a 5-piece sample on the actual fabric. Send us the artwork file, the target fabric spec, the SS size in millimetres on the production layer, and the stone grade / finish. We produce the sample, ship it to you, and lock the specification for the bulk run. The same program can be re-quoted in a different size at no tooling cost if the first sample is not the right look — which is why we recommend sampling on the actual garment before committing to 1,000+ pieces. If you are still deciding between sizes, send two artwork versions and we will sample both; the cost difference is small and the visual answer is worth the few extra days.",
          "One thing that trips up first-time buyers on the retail side is the care instruction. A rhinestone transfer changes how a garment should be washed, and in the US the care instruction itself is a regulated claim — the FTC's [Care Labeling Rule](https://www.ftc.gov/business-guidance/resources/clothes-captioning-complying-care-labeling-rule) requires that whatever you print is truthful and substantiated. We will supply the tested care guidance for your transfer so the label on your hangtag matches what the decoration actually survives.",
        ],
        links: [
          { label: "Heat transfer durability", href: "/resources/heat-transfer-durability" },
          { label: "Sourcing heat transfers from China", href: "/resources/sourcing-custom-heat-transfers-from-china" },
        ],
      },
      {
        heading: "Where to Start",
        bullets: [
          "Open the [free online rhinestone design tool](/designer.html) and start a design — no account required",
          "Need a stone size reference? See the [rhinestone sizes chart](/resources/rhinestone-sizes-chart) for SS6 to SS34 in millimetres and recommended application",
          "Working on a stretch placement? Read [fabric compatibility](/resources/fabric-compatibility) before sampling on performance knits or spandex",
          "Ready to sample? Send the artwork, target fabric, SS size, and grade / finish on our [quote request](/get-a-quote) and we will come back with a 5-piece sample price within 24 hours",
        ],
        links: [
          { label: "Free design tool", href: "/designer.html" },
          { label: "Get a quote", href: "/get-a-quote" },
        ],
      },
    ],
  },

  /* Long-tail: the decoration-method comparison every garment maker
   * runs before briefing a supplier. Targets the "screen printing vs
   * heat transfer" SERP family and pulls readers into the transfer
   * product pages through contextual internal links. */
  "screen-printing-vs-heat-transfer": {
    intro:
      "Every garment programme eventually asks the same question: should the logo go on by screen printing, heat transfer, DTF or embroidery? The answer is not a matter of taste — it is a function of order quantity, garment type, design detail, target hand feel and the wash performance you need to be able to sell. This comparison walks through all four methods the way we evaluate them on the factory floor, then helps you pick.",
    sections: [
      {
        heading: "Why the Method Matters More Than the Artwork",
        paragraphs: [
          "The artwork can be identical across all four methods and the finished garment can still change price by a factor of two. What actually changes is the process. Screen printing pushes ink through a mesh onto the fabric. A heat transfer applies a decoration that was manufactured in advance, using heat and pressure. DTF prints a full-colour image onto a film that is then powdered, cured and pressed. Embroidery stitches thread into a digitised design. Each process carries its own setup cost, its own minimum order quantity, its own colour limits — and its own failure modes, which is what ends up in your returns inbox.",
          "Buyers who quote all four methods against the same garment specification make better decisions, because they compare landed cost at their own volume instead of the unit price printed on a supplier's rate card. A method that looks expensive per piece at 50 units can be cheaper than screen printing at 200, simply because the screen setup is amortised over fewer garments.",
        ],
      },
      {
        heading: "Screen Printing: Lowest Unit Cost, Highest Setup Cost",
        paragraphs: [
          "Screen printing pushes ink through a fine mesh onto the garment, one colour per screen. It is the classic decoration method for high-volume runs of simple logos, and it still delivers the lowest cost per garment once the setup has been paid off.",
          "The trade-off is everything that happens before the first garment: artwork separation into spot colours, screen preparation, one screen per colour per design, and a setup charge that is frequently larger than the unit cost of the first fifty pieces. Colour count is the main cost driver — every additional spot colour adds a screen, a setup fee and another pass through the dryer.",
        ],
        bullets: [
          "Best economics from roughly 300 pieces of the same design, and better still from 1,000+",
          "One to six spot colours per garment; gradients and photographic imagery are not practical",
          "Ink sits on top of the fabric, so on heavy knits the hand feel reads noticeably stiff",
          "Expect 7–14 days of production after the screens are approved, plus screen preparation on the first run",
          "A separate base garment is needed for every colour — the print is per colourway",
        ],
      },
      {
        heading: "Heat Transfers: Low Minimums and Effects Nothing Else Reaches",
        paragraphs: [
          "A heat transfer is a decoration built in advance on a carrier film and applied to the garment with a heat press. The decoration layer — silicone, PU, reflective film, rhinestone, flock, glitter — is manufactured once and then pressed onto the garment at the sewing line.",
          "Two things separate this method from the other three. First, there is no setup cost tied to colour count: a single transfer can carry a full-colour design. Second, the effect itself is the product. A soft-touch silicone badge, a reflective safety strip and a rhinestone crest cannot be produced by screen printing, DTF or embroidery at all — they only exist as transfers.",
        ],
        bullets: [
          "Minimums as low as 50 pieces, and repeat designs cost nothing extra to re-produce",
          "Full colour, gradients and photographic elements are all possible",
          "The only method that delivers silicone, PU, reflective, flock, glitter and rhinestone effects",
          "Hand feel varies by material — soft-touch silicone is among the softest decorations available",
          "Needs a heat press and the correct temperature, time and pressure for each material",
        ],
        links: [
          { label: "Silicone heat transfers", href: "/heat-transfers/silicone-heat-transfers" },
          { label: "PU heat transfers", href: "/heat-transfers/pu-heat-transfers" },
          { label: "Reflective heat transfers", href: "/heat-transfers/reflective-heat-transfers" },
          { label: "Rhinestone heat transfers", href: "/heat-transfers/rhinestone-heat-transfers" },
          { label: "Flock heat transfers", href: "/heat-transfers/flock-heat-transfers" },
        ],
      },
      {
        heading: "DTF (Direct-to-Film): Full-Colour Detail With No Minimum",
        paragraphs: [
          "DTF prints a full-colour image onto a transfer film, coats that film with a powdered adhesive, cures it and presses it onto the garment. Because the artwork is a digital print, there is no screen separation and no minimum order quantity.",
          "It is the fastest route from a photographic or highly detailed design into production, and it scales all the way down to a single piece. The trade-offs are a thin, film-like hand feel and the need for a heat press to achieve a reliable bond — it is not a cold-press vinyl substitute.",
        ],
        bullets: [
          "No minimum order — a single piece is commercially viable",
          "The best photographic and highly detailed reproduction of the four methods",
          "Thinner and more film-like in the hand than screen printing or embroidery",
          "Typically the fastest turnaround of the four — 3–5 days is common",
          "Needs a heat press for a dependable bond; 100% cotton gives the best result",
        ],
        links: [
          { label: "DTF heat transfers", href: "/heat-transfers/dtf-heat-transfers" },
        ],
      },
      {
        heading: "Embroidery: Premium Perception, Premium Price",
        paragraphs: [
          "Embroidery stitches coloured thread into a digitised design on a backing, then cuts the excess away. It is the most premium-looking decoration of the four and the only one that keeps its appearance when worn as an outer layer — which is why it is still the default for caps, polos and outerwear.",
          "The cost structure is the opposite of screen printing. Digitising and machine setup are small and quick, but every garment consumes thread and machine time, so the unit cost stays high at any volume. Embroidery also cannot reproduce photography or smooth gradients, and the colour range is limited to the threads loaded on the machine.",
        ],
        bullets: [
          "Best perceived quality on caps, polos, outerwear and corporate headwear",
          "Normally the highest unit cost of the four methods",
          "Colour range limited to the threads on the machine — usually 12–15 per design",
          "No photographic images, and very fine detail in the source artwork is lost in the stitch grid",
          "Allow 10–15 days of production after the design has been digitised",
        ],
      },
      {
        heading: "Side-by-Side Comparison",
        paragraphs: [
          "The table below is the working comparison we use when a customer asks us to recommend a method. The two rows that most often change the decision are minimum order quantity and colour capability — everything else can be negotiated, those two cannot.",
        ],
        table: {
          caption:
            "Screen printing, heat transfer, DTF and embroidery compared by order size, cost, appearance and production",
          headers: [
            "Factor",
            "Screen Printing",
            "Heat Transfer",
            "DTF",
            "Embroidery",
          ],
          rows: [
            [
              "Typical minimum order",
              "300–1,000+ pieces",
              "50 pieces",
              "1 piece",
              "50–100 pieces",
            ],
            [
              "Setup cost",
              "One screen per colour per design",
              "None",
              "None",
              "Digitising per design",
            ],
            [
              "Colour capability",
              "1–6 spot colours",
              "Full colour",
              "Full colour",
              "12–15 thread colours",
            ],
            ["Photographic images", "Not practical", "Yes", "Best of the four", "No"],
            [
              "Hand feel",
              "Flat and ink-like",
              "Soft, glossy or textured",
              "Thin, film-like",
              "Textured, stitched",
            ],
            [
              "Special effects",
              "Very limited",
              "Silicone, reflective, flock, glitter, rhinestone, 3D",
              "None",
              "None",
            ],
            ["Wash durability", "Very good", "Good — varies by material", "Very good", "Excellent"],
            [
              "Production lead time",
              "7–14 days",
              "7–12 days",
              "3–5 days",
              "10–15 days",
            ],
            [
              "Cost to reuse one design on a second garment colour",
              "New screen per colour",
              "New transfer per colour",
              "New print per colour",
              "New stitch-out per colour",
            ],
            [
              "Best fit",
              "Large runs, simple logos",
              "Low volume, special effects",
              "Fast full-colour detail",
              "Caps, polos, outerwear",
            ],
          ],
        },
      },
      {
        heading: "Where the Cost Break-Even Sits",
        paragraphs: [
          "The practical rule of thumb: screen printing wins on unit cost once a design clears roughly 300 pieces. DTF and embroidery stay flat because they carry almost no setup. Heat transfer sits between the two — cheap per piece, no screen charge, and it only carries the per-unit decoration cost.",
          "Two things the rule of thumb does not capture. A second colour on a screen-printed design adds a screen and another pass, which pushes the break-even point further out. And a heat transfer often costs more per piece than a screen print while replacing a two-step operation — some buyers replace a printed label plus a separately applied badge with a single transfer.",
        ],
        image: {
          src: "/resources/branding-methods-panel.jpg",
          alt: "Four fabric swatches side by side on a white table: unprinted plain cotton, a flat matte navy screen-printed circle, a glossy clear soft-touch silicone transfer, and a raised white embroidered patch showing the different surface texture of each decoration method",
          caption:
            "Surface finish is the fastest way to tell the methods apart on a finished garment — flat ink, soft film, gloss and stitched thread each read differently.",
        },
      },
      {
        heading: "How to Choose: A Decision Guide",
        bullets: [
          "You need 500+ pieces of the same simple logo and want the lowest possible unit cost — screen printing",
          "You need fewer than 300 pieces, or you need a special effect such as soft touch, reflective, glitter, flock, rhinestone or 3D — [heat transfer](/heat-transfers/3d-raised-heat-transfers)",
          "You need a photograph, a gradient or fine colour detail and you need it quickly — [DTF](/heat-transfers/dtf-heat-transfers)",
          "You are decorating caps, polos or outerwear, or anything worn as a layer — embroidery",
          "You are running a mixed range with a different design per colourway — DTF or heat transfer, because both scale down without new setup charges",
          "You are still deciding — send the garment specification and the artwork and ask for a sample on the real fabric; a five-piece sample costs less than a single re-run of a bulk order",
        ],
        links: [
          { label: "Fabric compatibility guide", href: "/resources/fabric-compatibility" },
          { label: "Heat press temperature chart", href: "/resources/heat-press-temperature-chart" },
          { label: "Heat transfer durability", href: "/resources/heat-transfer-durability" },
          { label: "Best heat transfers for sportswear", href: "/resources/best-heat-transfers-for-sportswear" },
        ],
      },
      {
        heading: "What to Check When You Approve the Sample",
        bullets: [
          "Colour against the approved artwork — screen print ink on fabric reads differently from a digital proof",
          "Hand feel on the inside of the garment, not only on the face",
          "Edge and registration quality — the decoration should sit inside the placement mark with no overrun or bleed",
          "Wash performance on the actual fabric, because the decoration and the substrate have to be tested together",
          "Placement on the body rather than laid flat, which is where sit and scale problems show up",
          "Stretch behaviour if the placement sits on an elasticated or stretch panel",
        ],
      },
      {
        heading: "Using More Than One Method on the Same Range",
        paragraphs: [
          "Most professional ranges do not pick a single method. A typical programme screen prints the large body graphics, applies transfers for badges and effects, uses DTF for the photographic panels and embroiders the caps. Each method goes where it is strongest, and the unit cost of the range stays under control because each decoration carries only the setup it actually needs.",
          "This is also the pattern that makes sourcing easier to plan. The transfer-based parts can be produced in one batch and applied at the sewing line, while the screen-printed parts are booked against the same production window instead of running as a separate job.",
        ],
      },
      {
        heading: "Where to Start",
        bullets: [
          "Send the artwork file and the garment specification on our [quote request](/get-a-quote) — we quote the method, not just the price",
          "Check what your substrate will take before you sample: see [fabric compatibility](/resources/fabric-compatibility)",
          "Get the application settings right for your material: see the [heat press temperature and time chart](/resources/heat-press-temperature-chart)",
          "Preparing artwork for production? Read the [artwork guidelines](/resources/artwork-guidelines)",
          "Comparing suppliers as well as methods? See [sourcing custom heat transfers from China](/resources/sourcing-custom-heat-transfers-from-china)",
        ],
        links: [
          { label: "Get a quote", href: "/get-a-quote" },
          { label: "Free design tool", href: "/designer.html" },
        ],
      },
    ],
    faq: [
      {
        q: "Which decoration method is cheapest for a 500-piece order?",
        a: "For 500 identical pieces of a simple one-to-three-colour logo, screen printing is normally the cheapest per garment once the screens are paid off. Below roughly 300 pieces the screen setup usually pushes DTF or a heat transfer ahead on total cost — and if the design needs a special effect, transfers win outright because screen printing cannot produce that effect at all.",
      },
      {
        q: "What is the minimum order quantity for custom heat transfers?",
        a: "We produce custom heat transfers from 50 pieces per design. Repeat designs are re-produced with no additional tooling cost, so the second and third runs of the same artwork are priced on the decoration only.",
      },
      {
        q: "Can heat transfers be applied to any fabric?",
        a: "No. Cotton, polyester, nylon and blends all take transfers, but the adhesive grade and the press settings differ by fabric, and heavily coated or heavily elasticated surfaces need a test first. Check fabric compatibility before sampling on a new substrate, and use the heat press temperature chart for the correct settings.",
      },
      {
        q: "Is DTF as durable as screen printing?",
        a: "For garments that stay on the body, both hold up well — DTF generally survives more wash cycles than a printed graphic of comparable thickness because the decoration is bonded under a protective film. Neither matches embroidery for abrasion resistance on outerwear, which is why outerwear programmes still usually end with embroidery.",
      },
      {
        q: "Can I mix screen printing and heat transfers in one order?",
        a: "Yes, and it is common. Screen print the large graphics, apply transfers for badges and effects, and use DTF or embroidery where the design demands it. Send the artwork broken down by method and we will quote it as one production plan.",
      },
      {
        q: "How do I know which method my design needs?",
        a: "Send the artwork file and the garment specification. If the design is a photograph or has smooth gradients, it is DTF. If it is a flat logo with up to six spot colours and the run is large, it is screen printing. If it needs shine, texture, reflectivity or stones, it is a heat transfer.",
      },
    ],
  },
  "custom-silicone-heat-transfers-guide": {
    intro:
      "Silicone is the decoration most buyers now picture when they think of a premium raised logo: soft under the fingers, matte on the surface and able to stretch with a performance garment without cracking. But “silicone transfer” is not one product. It is a family of thicknesses and colour options, and the right one for a stretch tee is not the right one for a streetwear hoodie. This guide walks through each type, the thicknesses, how to choose by garment and how a silicone order runs from artwork to delivery.",
    sections: [
      {
        heading: "What Is a Silicone Heat Transfer?",
        paragraphs: [
          "A silicone heat transfer is a graphic screen-printed in silicone ink onto a carrier film and supplied ready to apply. The garment maker places it on the garment and presses it, so the decoration becomes a fast final step that needs no sewing and no printing line on the garment floor. Because the transfer is made in advance, colour, size and thickness are controlled to a specification and repeated across orders.",
          "Silicone sits on the surface of the fabric rather than dyeing it. What separates it from other transfers is the combination of a soft raised feel, strong stretch recovery and wash durability. Those three properties are why it has become the standard for performance wear, where the fabric is elastic and the garment is washed hot and often. The [heat transfer guide](/resources/heat-transfer-guide) places silicone among the other technologies, and the [durability guide](/resources/heat-transfer-durability) explains how wash and stretch testing confirm each programme.",
        ],
        image: {
          src: "/images/tech-silicone.jpg",
          alt: "Close-up of a dark grey raised silicone letter B logo with crisp rounded edges applied to a charcoal ribbed knit garment",
          caption:
            "A standard raised silicone logo: clean edges, a soft raised surface and no hard plastic feel.",
        },
      },
      {
        heading: "Silicone Thickness Types: From Thin Flat to HD 3D",
        paragraphs: [
          "Thickness is the first decision. It sets the visual impact, the hand feel and, because thicker badges use more material, the price.",
        ],
        table: {
          caption: "Silicone transfer types by thickness and best use",
          headers: ["Type", "Typical thickness", "Hand feel", "Best for"],
          rows: [
            ["Thin flat silicone", "Low profile", "Smooth, minimal raise", "Subtle branding and small clean logos"],
            ["Standard silicone", "0.3 – 0.5mm", "Soft, slightly raised", "Everyday raised logos; most economical silicone"],
            ["3D thick silicone", "0.8 – 1.2mm", "Clearly raised, still soft", "Streetwear, team logos, caps and chest badges"],
            ["HD 3D silicone", "1.5 – 2.5mm", "Heaviest, most substantial", "Premium athletic and luxury streetwear labels"],
          ],
        },
      },
      {
        heading: "How to Choose the Right Thickness",
        paragraphs: [
          "Choose by garment and by the size of the graphic. Standard silicone, at 0.3 to 0.5mm, is the entry point and the most economical option. It gives a clean raised logo and the best stretch recovery of any silicone we make, which makes it the safe default for performance knits.",
          "3D thick silicone is roughly twice as thick. It gives a pronounced raised effect with crisp edges while staying soft to the touch, and suits streetwear, team logos, caps and chest badges where a flat logo would look weak. HD 3D silicone is the flagship at 1.5 to 2.5mm, with the most dramatic raise and the heaviest hand feel. It is the thickness seen on premium athletic wear and high-end labels, and it costs more because it uses more material.",
          "Use thin flat silicone where the design calls for the soft surface of silicone without a raised profile, for example a small chest logo on a light garment.",
        ],
        links: [
          { label: "Standard silicone heat transfers", href: "/heat-transfers/silicone-heat-transfers" },
          { label: "3D thick silicone transfers", href: "/heat-transfers/silicone-3d-thick" },
          { label: "High-density 3D silicone", href: "/heat-transfers/silicone-3d-density" },
          { label: "Thin flat silicone transfers", href: "/heat-transfers/silicone-thin-flat" },
        ],
      },
      {
        heading: "Colour Options: Multi-Color, Gradient and Metallic",
        paragraphs: [
          "Colour is the second decision and it is independent of thickness. Multi-color silicone puts several silicone colours into one transfer, so a mascot, a character or a two-tone logo is applied in a single press. Give Pantone references for critical brand colours, because screens vary and references do not.",
          "Gradient silicone is a colour variant rather than a thickness variant. It blends one shade into another inside a single logo to create an ombre effect that flat-colour silicone cannot achieve, and it can be produced at standard, thick or HD thickness. It suits limited drops, collaborations and lines where colour depth matters as much as physical depth. Metallic-look silicone combines the soft hand of silicone with the visual punch of metal. All of them sit in the [3D and raised transfer family](/heat-transfers/3d-raised-heat-transfers).",
        ],
        links: [
          { label: "Multi-color silicone transfers", href: "/heat-transfers/silicone-multi-color" },
          { label: "Gradient silicone transfers", href: "/heat-transfers/silicone-gradient" },
          { label: "Metallic-look silicone transfers", href: "/heat-transfers/silicone-metallic-look" },
        ],
      },
      {
        heading: "Silicone vs PU: When Silicone Wins",
        paragraphs: [
          "PU is the other common transfer material, and both wash well when correctly matched to the fabric. Silicone leads on stretch garments because it recovers after repeated flexing, and it is the only route to a genuinely raised badge. PU is thinner and is a cost-effective choice for names, numbers and flat multi-colour graphics. The full comparison of hand feel, durability, cost and application is in [silicone vs PU heat transfers](/resources/silicone-vs-pu).",
        ],
      },
      {
        heading: "Which Garments Suit Silicone",
        paragraphs: [
          "Silicone performs best on cotton, polyester and blends, and on elastic knits with elastane where its stretch recovery keeps the edges from lifting. It is widely used for performance wear, team jerseys, streetwear, hoodies, caps and chest badges. Check the fabric before sampling a new substrate: heavily coated or heavily elasticated surfaces need an application test first. The [fabric compatibility guide](/resources/fabric-compatibility) gives the matrix by technology, and the [best heat transfers for sportswear](/resources/best-heat-transfers-for-sportswear) covers performance programmes in detail.",
        ],
      },
      {
        heading: "How to Apply Silicone Transfers",
        paragraphs: [
          "Application is a heat press step, but the settings are not interchangeable between fabrics. Temperature, time and pressure differ for cotton, polyester, nylon and elastic blends, and the adhesive grade is matched to the fabric when the transfer is made. Pressing at the wrong setting is the most common cause of edge lifting and poor adhesion. Use the [heat press temperature and time chart](/resources/heat-press-temperature-chart) for the settings per material and the [application guide](/resources/heat-transfer-application-guide) for the full procedure. Where required, application parameters are confirmed on your actual fabric with wash and stretch testing before bulk production.",
        ],
        image: {
          src: "/images/tech-3d.jpg",
          alt: "Raised dark grey silicone B2B.MIS lettering with a thick 3D profile on a charcoal marle sweatshirt",
          caption:
            "Thick 3D silicone lettering: a pronounced raised effect with crisp edges that stays soft to the touch.",
        },
      },
      {
        heading: "Ordering Custom Silicone Transfers: MOQ, Sampling and Lead Time",
        paragraphs: [
          "Custom heat transfers are produced from 50 pieces per design, and silicone programmes commonly start higher, at 100 to 500 pieces, depending on the specification. Repeat designs are produced again with no additional tooling cost. Send vector artwork with the dimensions and Pantone references, and state the garment fabric so that the adhesive grade can be matched.",
          "Samples take 5 to 10 days and bulk production 10 to 25 days depending on technology and quantity. Approve the sample on your own garment fabric before releasing bulk, because that is the point at which adhesion, stretch and colour are confirmed. The [guide to sourcing custom heat transfers from China](/resources/sourcing-custom-heat-transfers-from-china) covers MOQ, QC and shipping for a first order, and the [artwork guidelines](/resources/artwork-guidelines) list the file formats and sizing requirements.",
        ],
        links: [
          { label: "Request a quote", href: "/get-a-quote" },
          { label: "Contact the factory", href: "/contact" },
        ],
      },
    ],
    faq: [
      {
        q: "What thicknesses do custom silicone heat transfers come in?",
        a: "Standard silicone is 0.3 to 0.5mm, 3D thick silicone is 0.8 to 1.2mm and HD 3D silicone is 1.5 to 2.5mm. Thin flat silicone offers a smooth surface with minimal raise.",
      },
      {
        q: "What is the MOQ for custom silicone transfers?",
        a: "Custom heat transfers are produced from 50 pieces per design. Silicone programmes commonly start at 100 to 500 pieces depending on the specification, and repeat designs carry no additional tooling cost.",
      },
      {
        q: "Are silicone heat transfers good for stretch fabrics?",
        a: "Yes. Silicone has the best stretch recovery of the transfer materials we produce and keeps its adhesion and appearance through repeated flexing, which is why it is the standard choice for performance wear.",
      },
      {
        q: "Can a silicone transfer have several colours?",
        a: "Yes. Multi-color silicone places several colours in one transfer that is applied in a single press. Gradient silicone blends one shade into another inside a single logo, and both are available at any thickness.",
      },
      {
        q: "How long do silicone transfer samples and bulk orders take?",
        a: "Samples take 5 to 10 days and bulk production takes 10 to 25 days depending on technology and quantity.",
      },
    ],
  },

  /* Placement & sizing: the question every buyer must answer before
   * artwork is finalised, because a transfer's size is fixed when the
   * artwork is cut. Presents industry-standard placement starting
   * points (chest centre, left chest, full back, sleeve, cap front)
   * and sizing by garment and age group — framed as common guidelines,
   * not factory specs — then maps placement choices to each transfer
   * technology (rhinestone SS sizes, silicone thickness, DTF, PU,
   * reflective) and closes with MOQ and lead-time facts. */
  "heat-transfer-placement-guide": {
    intro:
      "A transfer can be produced perfectly and still look wrong on the garment — too close to the collar, running into a placket, or sized for an adult tee when the order is youth fit. Placement and size are therefore specified before the transfer is produced, not improvised at the press. This guide collects the industry-standard starting points for where and how large to place rhinestone, silicone, DTF and other heat transfers on garments, and shows how to turn those guidelines into a written production spec.",
    sections: [
      {
        heading: "Why Placement and Size Are Specified Before Production",
        paragraphs: [
          "A heat transfer arrives as a finished graphic on a carrier film, cut to the size the approved artwork specifies. That size is fixed at production, so the question of how large and where has to be answered while the artwork is still on the drawing board. The [artwork guidelines](/resources/artwork-guidelines) explain how to supply artwork at final size — and final size is exactly what this article helps you decide.",
          "Placement also has a consistency dimension. A brand logo that sits 7 cm below the collar on one shirt and 11 cm on the next looks careless on a retail shelf, and for uniforms and teamwear it breaks the uniform. Production lines solve this with placement templates and press jigs, and those only work once a single written placement spec exists for the design.",
        ],
      },
      {
        heading: "Standard Placements at a Glance",
        paragraphs: [
          "The decorated-apparel industry works with a small set of standard placements. The widths and distances below are common industry guidelines for adult garments — starting points to agree with your decorator, not factory specifications. How they scale for youth and other garment types follows in the next sections.",
        ],
        table: {
          caption: "Common adult placement guidelines for heat transfers",
          headers: ["Placement", "Typical width (adult)", "Position guide", "Commonly used for"],
          rows: [
            ["Full front (chest centre)", "10 – 12 in / 25 – 30 cm", "Top edge about 3 – 4 in below the collar seam", "Bold graphics, retail and event apparel"],
            ["Left chest", "3 – 4 in / 7.5 – 10 cm", "About 3 in below the collar seam, centred between the placket line and the sleeve seam", "Brand logos, uniform and corporate wear"],
            ["Full back", "12 – 14 in / 30 – 35 cm", "Top edge about 3 – 5 in below the collar seam", "Large graphics, sponsor logos, back numbers"],
            ["Upper back", "8 – 10 in / 20 – 25 cm", "Below the collar and above a full back print", "Player names and numbers on teamwear"],
            ["Sleeve", "2 – 3.5 in / 5 – 9 cm", "Centred on the outer sleeve, roughly 2 – 4 in below the shoulder seam or above the hem", "Secondary branding, small icons"],
            ["Back neck (nape)", "2 – 3 in / 5 – 7.5 cm", "About 2 – 3 in below the back collar seam", "Label-style branding, small marks"],
            ["Cap front", "Up to about 2.5 × 1.5 in", "About 1 in above the brim seam, centred on the front panel", "Compact logos on structured caps"],
          ],
        },
      },
      {
        heading: "Front Placements: Chest Centre and Left Chest",
        paragraphs: [
          "The full front placement carries the graphic with the most visual weight. Keep the top edge about 3 to 4 in (7.5 to 10 cm) below the collar seam and let the graphic finish well above the hem so it reads cleanly whether the garment is worn tucked or loose. On a standard adult tee, 10 to 12 in wide is the common range; a graphic much wider than that starts to wrap under the arms on smaller sizes, which is why youth runs step the width down several inches.",
          "The left chest is the default for corporate logos, polos and uniforms. The common guide is a logo 3 to 4 in wide with its top edge about 3 in below the collar seam, centred horizontally between the centre line and the sleeve seam. On button plackets and henleys, keep the graphic clear of the placket so buttons do not sit on top of it. When a design combines a full front graphic with a left chest logo, treat both as one layout so the two transfers do not compete for the same space.",
        ],
        image: {
          src: "/images/case-sportswear.jpg",
          alt: "Silicone logo transfer applied to the chest of a sportswear garment from a production case study",
          caption:
            "A chest logo applied as a silicone transfer: the placement and size are decided in the artwork, before the transfer is produced.",
        },
      },
      {
        heading: "Back, Sleeve and Neck Placements",
        paragraphs: [
          "A full back print is the largest standard placement: commonly 12 to 14 in wide on an adult garment, starting 3 to 5 in below the collar. On teamwear the upper back carries player names and numbers, with the number commonly sized at 8 to 10 in and the name in a smaller height above it. Keep everything clear of the collar seam, and plan around any yoke or hood seam that crosses the back — a transfer pressed across a seam will not adhere evenly.",
          "Sleeves take small secondary graphics: 2 to 3.5 in wide, centred on the outer sleeve and sitting a few inches below the shoulder seam or above the hem, while long sleeves can carry a narrow vertical mark instead. The back neck placement — a 2 to 3 in mark a couple of inches below the back collar seam — is a popular label-style position on retail garments.",
        ],
        links: [
          { label: "Names & numbers transfers", href: "/applications/name-number-transfers" },
        ],
      },
      {
        heading: "Caps and Headwear",
        paragraphs: [
          "Caps constrain placement the most. The structured front panel usually takes a logo up to about 2.5 in wide and 1.5 in high, sitting roughly 1 in above the brim seam; side and back panels take smaller marks of 1 to 2 in. Because the panels are curved, application is done on a cap form or a curved-surface press. Rhinestone and thin PU transfers both work well at this compact scale, while thick HD silicone can struggle to conform to the curve.",
        ],
      },
      {
        heading: "Sizing by Garment and Age Group",
        paragraphs: [
          "The same placement logic scales down for smaller wearers. The widths below are common guidelines used across the industry — measure against your actual size set and confirm on a sample before bulk.",
        ],
        bullets: [
          "Adult S–XL: full front 10 – 12 in, full back 12 – 14 in, left chest 3 – 4 in",
          "Youth (roughly ages 6–14): step down about 2 in per placement — full front 8 – 9 in, full back 9 – 10 in, left chest 2 – 3 in",
          "Toddler: full front 4 – 6 in, with the distance from the collar scaled to the smaller garment",
          "Oversized and tall fits: the same widths usually work, but the start point can sit 1 in lower to keep the graphic visually centred",
          "Rule of thumb: keep the distance-from-collar proportion consistent across sizes and scale the width, so the graphic sits at the same visual height in every size of the range",
        ],
      },
      {
        heading: "Placement and Size by Transfer Technology",
        bullets: [
          "Rhinestone — stone size sets the minimum scale of detail: a design built from SS10 stones reads finer than one built from SS16 or SS20, and dense fills increase stone count and cost. The [rhinestone sizes chart](/resources/rhinestone-sizes-chart) converts every SS size to millimetres and inches",
          "Silicone — thickness changes visual weight, so size the graphic to the thickness: standard silicone (0.3 – 0.5mm) works at any size, while HD 3D silicone (1.5 – 2.5mm) is bold enough that a slightly smaller badge carries the same impact. Keep every silicone transfer off seams and high-stretch zones so the edges stay clean",
          "DTF — thin and full-colour, so it handles photographic full front and full back graphics well; leave a margin from seams, zips and collar tape",
          "Reflective — most effective where visibility matters: lower back, sleeves and torso panels on workwear and sportswear",
          "PU — the natural choice for names, numbers and thin lettering, sized to standard teamwear number heights",
        ],
        links: [
          { label: "Rhinestone heat transfers", href: "/heat-transfers/rhinestone-heat-transfers" },
          { label: "Silicone heat transfers", href: "/heat-transfers/silicone-heat-transfers" },
          { label: "DTF heat transfers", href: "/heat-transfers/dtf-heat-transfers" },
          { label: "Reflective heat transfers", href: "/heat-transfers/reflective-heat-transfers" },
        ],
        image: {
          src: "/images/case-fashion.jpg",
          alt: "Custom rhinestone transfer applied to a fashion garment from a production case study",
          caption:
            "A rhinestone transfer on a fashion garment: stone size, layout and placement are all fixed before the transfer is produced.",
        },
      },
      {
        heading: "Adapting Placement to the Garment",
        paragraphs: [
          "Garment construction changes the numbers as much as the wearer does. Use the same references — collar seam, centre line, sleeve seam — and adjust for what is in the way:",
        ],
        bullets: [
          "Polos and button shirts: keep chest branding above and clear of the placket; the left chest position is standard",
          "Hoodies: front graphics sit above the kangaroo pocket or on the chest, and full back prints clear the hood seam",
          "Jackets and outerwear: chest and back placements follow tee guidelines, but check interlinings, zips and crossed seams first",
          "Tanks and vests: reduce widths by 1 to 2 in, because the armholes cut into the printable area",
        ],
      },
      {
        heading: "Common Placement Mistakes",
        bullets: [
          "Placing by eye instead of by reference — always measure from the collar seam, not from the neckline edge",
          "Using one graphic size across every size in an order instead of stepping it down for youth and smaller fits",
          "Letting a large full front graphic finish too close to the hem, where it looks unbalanced on the body",
          "Pressing across seams, plackets or collar tape, where the transfer cannot bond evenly",
          "Marking placement on a stretched garment — mark and press while the garment is relaxed",
          "Skipping the sample press: one garment pressed at the real position catches most errors before the run starts",
        ],
      },
      {
        heading: "Turning a Guideline into a Production Spec",
        paragraphs: [
          "Convert the guideline into three numbers for every design: the width and height of the graphic, the distance from a fixed reference such as the collar seam, and the horizontal reference such as the centre line or the sleeve seam. Mark the position on a physical sample with tailor's chalk or placement tape, press one garment, and photograph it for approval before the run starts.",
          "Placement is only half the spec — temperature, time and pressure decide whether the transfer bonds. The [heat press temperature and time chart](/resources/heat-press-temperature-chart) lists settings per material and fabric, and the [application guide](/resources/heat-transfer-application-guide) walks through the full pressing procedure. Confirm adhesion on your actual fabric before bulk, because coated or high-stretch substrates need testing first — the [fabric compatibility guide](/resources/fabric-compatibility) maps which technologies suit which fabrics.",
        ],
      },
      {
        heading: "Ordering Transfers for a Placement Programme",
        paragraphs: [
          "Custom heat transfers are produced from 50 pieces per design, and silicone programmes commonly start at 100 to 500 pieces depending on the specification. Repeat designs are produced again with no additional tooling cost, so a placement spec agreed once carries over to every reorder.",
          "Samples take 5 to 10 days and bulk production 10 to 25 days depending on technology and quantity; faster is possible at a price. Once a sample is approved, a sampled bulk order takes roughly 7 to 10 business days to produce. Send artwork at final size with the placement dimensions noted, and the transfers arrive ready to press at the positions you specified.",
        ],
        links: [
          { label: "Request a quote", href: "/get-a-quote" },
          { label: "Contact the factory", href: "/contact" },
        ],
      },
    ],
    faq: [
      {
        q: "How far below the collar should a chest logo sit?",
        a: "The common industry guideline is about 3 to 4 in (7.5 to 10 cm) below the collar seam for a full front graphic, and about 3 in for a left chest logo centred between the placket line and the sleeve seam. Treat these as starting points and confirm the position on a sample garment.",
      },
      {
        q: "How big should a full back transfer be?",
        a: "Adult garments commonly take a full back transfer 12 to 14 in wide with the top edge 3 to 5 in below the collar. Youth garments usually step down to 9 to 10 in, and the upper back name-and-number area is commonly 8 to 10 in.",
      },
      {
        q: "Does the transfer technology change placement and size?",
        a: "Yes. Silicone thickness changes visual weight — standard silicone is 0.3 to 0.5mm, 3D thick silicone 0.8 to 1.2mm and HD 3D silicone 1.5 to 2.5mm, so thicker badges are kept smaller to avoid feeling heavy. Rhinestone stone size (SS) sets the minimum scale of detail, while thin DTF and PU suit large full-colour areas and lettering.",
      },
      {
        q: "Can a transfer be placed across a seam or a placket?",
        a: "It should not be. A transfer pressed across a seam, zip or placket will not adhere evenly and the edge will lift, so placement specs keep a margin from seams, collar tape and hardware. Caps are applied on a curved form for the same reason.",
      },
      {
        q: "What are the MOQ and lead times for custom transfers?",
        a: "Custom heat transfers are produced from 50 pieces per design, and MOQ varies by technology — rhinestone, silicone and reflective typically start at 100 to 500 pieces, while DTF can run lower and hot-fix rolls are the most flexible. Samples take 5 to 10 days and bulk production 10 to 25 days depending on technology and quantity; a sampled bulk order then takes roughly 7 to 10 business days to produce.",
      },
    ],
  },
  "reflective-heat-transfers-guide": {
    /* Long-tail: buyers sourcing hi-vis decoration type this verbatim —
     * workwear manufacturers, running and cycling brands and streetwear
     * labels all search "reflective heat transfer". Owns the "reflective
     * heat transfers", "reflective transfer for workwear" and "rainbow
     * reflective" SERPs. Walks through the four reflective finishes,
     * standards ownership, application and wash durability, with deep
     * links to the reflective family and its four product pages. */
    intro:
      "Reflective heat transfers put retroreflective material exactly where a garment needs it — a logo on the chest, a band across the back, a name on a sleeve — without sewing on a tape or a patch. This guide covers how the reflective effect works, the four finishes in the range, where each one earns its place, how visibility standards are owned, and what happens between artwork approval and delivery.",
    sections: [
      {
        heading: "What makes a heat transfer reflective",
        paragraphs: [
          "A reflective transfer carries a layer of retroreflective material — millions of tiny optical elements that send light back toward its source. Under a car headlight or a torch beam, the logo or band appears to glow; in ordinary daylight it reads as a silver-grey graphic, a coloured print or a high-gloss finish depending on the family you chose. The effect is built into the transfer itself, so the decoration is produced on our carrier film first and pressed onto the finished garment with a heat press — the same workflow as every other transfer technology.",
          "That production route matters for garment makers: reflective decoration becomes a fast final step instead of a sewing operation, and the artwork can take any shape — a company logo, lettering, a geometric band or a full chest graphic — rather than the straight tape strips that sewn-on reflective ribbon gives you. The [reflective heat transfers](/heat-transfers/reflective-heat-transfers) family page shows the range; this article walks through choosing and specifying it.",
        ],
        image: {
          src: "/images/tech-reflective.jpg",
          alt: "Close-up of navy blue workwear fabric carrying a silver reflective band across the seam and a silver reflective geometric logo, both returning a bright highlight under a directed light source",
          caption:
            "A reflective logo and band on the same garment — the logo is cut to artwork shape, not a straight tape strip.",
        },
      },
      {
        heading: "The four reflective finishes",
        paragraphs: [
          "The family splits into four finishes, and the choice is really a choice about what the garment looks like with the lights off:",
          "Silver-grey is the safety classic — the bright silver graphic everyone reads as hi-vis. It is the choice for [workwear and safety apparel](/heat-transfers/reflective-heat-transfers), it is wash-durable under industrial laundering, and it is the finish specified for garments that have to satisfy a visibility standard. [Silver-grey reflective transfers](/heat-transfers/reflective-silver-grey) carry the specification detail.",
          "Multi-color reflective keeps the daytime brand: the logo holds its printed colour in daylight and gains nighttime visibility under headlights — the finish for sportswear and teamwear where the club colour is not negotiable. [Multi-color reflective transfers](/heat-transfers/reflective-multi-color) show the effect.",
          "High-gloss is the premium silver: a brighter, more mirror-like return aimed at running and outdoor performance apparel. [High-gloss reflective transfers](/heat-transfers/reflective-high-gloss) suit brands that want the safety read and a premium surface in one.",
          "Rainbow reflective shifts colour with the viewing angle and flashes multicolour under light — a fashion statement first and a safety effect second, which is why streetwear and limited collections buy it. [Rainbow reflective transfers](/heat-transfers/reflective-rainbow) carry the fashion-facing detail.",
        ],
      },
      {
        heading: "Where reflective transfers earn their place",
        paragraphs: [
          "Workwear is the anchor market. Hi-vis jackets and coveralls carry reflective bands across the torso, shoulders and sleeves; company logos and name badges in reflective finish keep the branding visible in the same conditions the bands are specified for. Garment manufacturers running [workwear programmes](/industries/workwear-manufacturers) order the bands and the branding as one transfer set, pressed in a single pass.",
          "Running, cycling and outdoor apparel is the second big buyer. A heel-strike logo on a running jacket, a seat-tube graphic on a cycling shell or a shoulder mark on an outdoor layer all put retroreflective material where drivers actually look. Multi-color and high-gloss finishes dominate here because the daytime look has to sell the garment first — the reflective return is the bonus at dusk.",
          "Streetwear is the newest and fastest-growing buyer. Rainbow reflective logos flash multicolour in photos, which is exactly what a limited drop needs, and the effect costs the same as a solid print to produce. Teamwear programmes complete the picture: club badges and player numbers in reflective finish for training kits that finish sessions after dark.",
        ],
        image: {
          src: "/images/case-workwear.jpg",
          alt: "Row of lime-yellow hi-vis work jackets hanging on a factory production rail, each trimmed with silver reflective bands across the shoulders and sleeves",
          caption:
            "Hi-vis jackets with reflective bands and branding — bands and logos can be ordered as one transfer set.",
        },
      },
      {
        heading: "Visibility standards: who owns the spec",
        paragraphs: [
          "High-visibility garments are specified against standards — EN ISO 20471 in the EU and ANSI/ISEA 107 in North America are the ones buyers meet most often — and each defines minimum areas, placement and retroreflective performance for a garment class. The standard is owned by the garment, not by the transfer: a Class 2 jacket is certified as a complete product after manufacturing, so the garment maker confirms that the bands and graphics specified, in the widths and positions chosen, are compatible with the class the finished garment is sold under.",
          "Our role in that conversation is concrete rather than regulatory: silver-grey reflective material that is durable under industrial laundering, transfers cut to the exact widths and shapes the garment pattern needs, and production that repeats the same specification across repeat orders. State the standard and garment class your programme is working to when you [sourcing from a Chinese factory](/resources/sourcing-custom-heat-transfers-from-china) — it shapes the material choice and the band widths before artwork starts, and it is the first question a good supplier asks.",
        ],
      },
      {
        heading: "Application and wash durability",
        paragraphs: [
          "Application is a standard heat-press step: time, temperature and pressure per the specification sheet for the material, with the placement confirmed on a first-off sample before the run. The [application guide](/resources/heat-transfer-application-guide) covers pressing practice, and the [heat press temperature chart](/resources/heat-press-temperature-chart) gives the starting settings per technology — a reflective transfer presses like a PU film of similar construction, with the carrier peeled after cooling unless the spec says otherwise.",
          "Durability is measured the same way as every transfer: repeated domestic wash cycles with inspection for cracking, peeling, colour change and edge lifting. The industry baseline is 30 to 50 cycles, and the [durability article](/resources/heat-transfer-durability) explains how a transfer is actually evaluated. Silver-grey reflective for workwear is specified for industrial laundering on top of the domestic baseline, because hi-vis garments in uniform programmes are washed commercially on a schedule — say so at specification time and the material grade follows.",
        ],
      },
      {
        heading: "Designing reflective artwork",
        paragraphs: [
          "Reflective artwork is produced like any transfer — vector files for logos and lettering, with the finish chosen per element. Design with the two viewing conditions in mind: what the graphic reads as in daylight (a silver mark, a coloured logo, a high-gloss badge) and what it returns at night (a bright silhouette of the same shape). Thin strokes disappear in a headlight beam, so keep lettering and logo strokes above the minimum widths on the spec sheet; fine detail belongs in the non-reflective elements printed alongside.",
          "Placement follows the [placement guide](/resources/heat-transfer-placement-guide) with one addition: reflective graphics work hardest on the parts of the body that face oncoming light — chest, back, sleeves and the trailing shoulder — so a logo that sits on a side panel or hem is branding, not visibility. Bands stay clear of seams, zips and vents, because a transfer pressed across a seam will not adhere evenly and the edge will lift.",
        ],
        image: {
          src: "/images/industry-workwear.jpg",
          alt: "Orange hi-vis work jacket with silver reflective tape running over the shoulders and across the chest, and an embroidered company logo patch on the chest pocket",
          caption:
            "Bands carry the visibility; the logo carries the brand. Specifying both as transfers keeps the decoration a single press step.",
        },
      },
      {
        heading: "Ordering reflective transfers",
        paragraphs: [
          "Reflective programmes typically start at 100 to 500 pieces per design depending on the finish and the shape complexity, with repeat designs re-produced at no additional tooling cost. Sampling takes 5 to 10 days and bulk production 10 to 25 days depending on technology and quantity; a sampled bulk order then takes roughly 7 to 10 business days to produce. Send vector artwork with the dimensions, the garment fabric and the wash regime the garment will see, and the specification sheet that comes back states the material, the press settings and the expected wash performance.",
          "The full production workflow — MOQ, sampling discipline, QC and shipping — is covered in the [sourcing guide](/resources/sourcing-custom-heat-transfers-from-china), and comparisons between the decoration technologies are in [screen printing vs heat transfer](/resources/screen-printing-vs-heat-transfer). Ready to specify a run? Send the artwork and quantities through [request a quote](/get-a-quote) or [contact the factory](/contact).",
        ],
      },
    ],
    faq: [
      {
        q: "Will a reflective transfer survive industrial washing?",
        a: "The silver-grey workwear grade is specified for industrial laundering on top of the domestic baseline of 30 to 50 wash cycles. State the wash regime the garment will see when you order — uniform programmes washed commercially on a schedule are the case the workwear grade is built for, and durability is verified by inspection for cracking, peeling and edge lifting across the cycle count.",
      },
      {
        q: "Does a reflective transfer satisfy EN ISO 20471 or ANSI 107 on its own?",
        a: "No — the standard is owned by the finished garment, not by the decoration. The transfer supplies the retroreflective material in the widths and positions the garment pattern needs, and the garment maker confirms the specification against the class the finished garment is certified under. State the standard and class when ordering so band widths and placement are specified correctly from the start.",
      },
      {
        q: "What is the difference between silver-grey, high-gloss and rainbow reflective?",
        a: "Silver-grey is the safety classic with industrial-laundering durability for workwear; high-gloss is a brighter, mirror-like premium finish for running and outdoor apparel; multi-color holds a printed daytime colour and gains night visibility; rainbow shifts colour with the angle and flashes multicolour under light — the fashion choice for streetwear and limited drops.",
      },
      {
        q: "What are the MOQ and lead times?",
        a: "Reflective programmes typically start at 100 to 500 pieces per design depending on finish and shape complexity, with repeat designs carrying no additional tooling cost. Samples take 5 to 10 days and bulk production 10 to 25 days depending on technology and quantity.",
      },
      {
        q: "Can the logo keep its brand colour in daylight?",
        a: "Yes — that is exactly what multi-color reflective is for: the logo reads in its printed colour in daylight and returns light at night. Rainbow reflective adds an angle-dependent colour shift, while silver-grey and high-gloss read as metallic silver graphics in daylight.",
      },
    ],
  },

  "custom-rhinestone-transfer-pricing-guide": {
    intro:
      "Two rhinestone transfer quotes for the same logo can differ by 30% or more, and both factories can be right — they are pricing different stone counts, different stone grades or different assumptions about setup. Unlike printed transfers, a rhinestone design is a physical assembly: every stone is picked, placed and heat-pressed, so the price is driven by count and size rather than by colour. This guide breaks a quote into its levers so you can see where the money goes, and how to brief a factory so the numbers you get back are comparable.",
    sections: [
      {
        heading: "What a Rhinestone Transfer Quote Is Made Of",
        paragraphs: [
          "A rhinestone quote is built from four parts. Stone count and size dominate — every stone is placed individually into the template, so a design with 800 SS10 stones costs more to produce than one with 200 SS16 stones, even though the SS10s are smaller. Material comes next: the stone grade (our China A-grade and B-grade clear and colour stones, with AB and specialty finishes at a premium), the backing carrier film, and the adhesive. Setup is the third part — the stone template and production file are built once per design. Quantity is the fourth, because setup amortises across the run.",
        ],
        bullets: [
          "Stone count — the single biggest driver; count scales with design area and stone density",
          "Stone size and grade — SS sizes from 2.0 mm (SS6) to 7.0 mm (SS34); A-grade stones cost more than B-grade",
          "Colour and finish — clear crystals are the baseline; AB coating, colours and specialty stones add per-stone cost",
          "Setup and template — one-time per design; repeats of the same design carry no new tooling",
        ],
      },
      {
        heading: "Stone Count and Size: the Two Levers That Move Everything",
        paragraphs: [
          "The same logo can be produced at a fraction of the stone count by stepping up one size — a design drawn in SS10 might halve its count when redrawn in SS16, because larger stones cover the same area with fewer pieces. The trade-off is detail: smaller stones read finer, larger stones read bolder. This is a design-stage decision, not a pricing-stage one, which is why we recommend settling size before you collect quotes. Our [rhinestone sizes chart](/resources/rhinestone-sizes-chart) maps every SS size to millimetres and its typical garment application, and the [free rhinestone designer tool](/designer) shows the stone count of your design live as you draw — if you have not built your artwork yet, start there and you will brief the factory with a count they can quote directly.",
        ],
      },
      {
        heading: "Setup, Sampling and Repeat Orders",
        paragraphs: [
          "Each new design needs a stone template and production file built before anything is pressed — that setup is quoted once, and repeat orders of the same design reuse it with no new tooling. Samples take 5 to 10 days so you can approve stone grade, adhesive and layout on your own garment fabric before releasing bulk; bulk production runs 10 to 25 days depending on quantity and finish. For the full production workflow — sampling discipline, QC and shipping — see the [sourcing guide](/resources/sourcing-custom-heat-transfers-from-china).",
        ],
      },
      {
        heading: "Quantity: Where the Price Curve Flattens",
        paragraphs: [
          "Rhinestone programmes typically start at 100 to 500 pieces per design depending on stone count and finish complexity. Below that range the template setup dominates the unit price; past it, the curve flattens because placement labour — not setup — becomes the cost driver, and it scales with count, not volume. Mixing designs in one order does not help the way it does with printed transfers, since each design carries its own template; consolidating sizes of the same design across a squad or product line is the better lever.",
        ],
      },
      {
        heading: "How to Compare Two Rhinestone Quotes",
        paragraphs: [
          "Rhinestone quotes are only comparable if the specification is identical. Before comparing, make both factories confirm the same five lines:",
        ],
        bullets: [
          "Stone count and size — an 800-stone SS10 quote against a 400-stone SS16 quote is not a price gap, it is two different logos",
          "Stone grade — A-grade versus B-grade, and whether AB or colour stones carry a per-stone premium",
          "Adhesive and backing — the transfer should press and wash to your stated cycle count on your fabric",
          "Sample terms — charged or free, and whether the fee credits against bulk",
          "Lead time in writing — sampling days and bulk days, with the deposit trigger",
        ],
      },
    ],
    faq: [
      {
        q: "What is the MOQ for custom rhinestone transfers?",
        a: "Rhinestone programmes typically start at 100 to 500 pieces per design depending on stone count and finish complexity. Repeat orders of an approved design reuse the template with no new tooling cost.",
      },
      {
        q: "Why do two quotes for the same logo differ so much?",
        a: "Usually the stone count or size differs — the same logo redrawn one SS size up can halve its stone count — or the stone grade differs between A-grade and B-grade. Confirm count, size and grade line by line before comparing prices.",
      },
      {
        q: "Do AB and colour stones cost more than clear crystals?",
        a: "Yes — AB coating, colour stones and specialty finishes carry a per-stone premium over the clear crystal baseline. Clear A-grade stones are the workhorse for most logos; AB is the high end for dance and stage wear.",
      },
      {
        q: "How can I get an accurate quote before artwork exists?",
        a: "Sketch the design in our free [rhinestone designer tool](/designer) — it shows the stone count live as you draw, and a brief carrying design size, stone size and count quotes cleanly. Alternatively send the logo file and target size, and we will propose a stone layout with a count to quote.",
      },
      {
        q: "How long do sampling and bulk production take?",
        a: "Samples take 5 to 10 days and bulk production 10 to 25 days depending on quantity and finish. Approve the sample on your own garment fabric before releasing bulk.",
      },
    ],
  },

  "glitter-heat-transfers-guide": {
    intro:
      "Glitter heat transfers pack thousands of metal flakes under a clear adhesive layer, so the logo reads as a solid sparkling surface instead of individual stones or a flat print — the finish between a rhinestone program and a standard PU transfer on both cost and visual weight. This guide covers how the glitter effect is built, the two finishes in the family, where glitter earns its place on garments, application and wash durability, and what happens between artwork approval and delivery.",
    sections: [
      {
        heading: "How a glitter transfer is built",
        paragraphs: [
          "A glitter transfer is a printed transfer carrying a layer of metal-flake glitter film: the artwork is cut or printed in the glitter material, laminated under a clear binder, and mounted on a carrier film. Pressed onto a garment, the flakes sit sealed under the adhesive, so the decoration reads as a continuous sparkling surface that moves with the fabric. Unlike loose glitter — which sheds into the wash and onto everything else — the flakes in a glitter transfer are fully encapsulated, and nothing transfers onto the wearer or the washing machine.",
          "The production route is the same as every transfer technology: the decoration is manufactured on our carrier film first, then applied to the finished garment with a heat press in one step. That separates decoration production from garment production — your sewing line keeps moving, and branding becomes a fast final operation. The [glitter heat transfers](/heat-transfers/glitter-heat-transfers) family page shows the range; this article walks through choosing and specifying it.",
        ],
        image: {
          src: "/images/tech-glitter.jpg",
          alt: "Close-up of a silver glitter heat transfer cut in a rounded shield shape, applied to a black mesh sportswear fabric — thousands of metal flakes sealed under a clear binder sparkle against the dark knit",
          caption:
            "Silver glitter on black mesh — the flakes are sealed under a clear adhesive, so nothing sheds and the surface survives repeated washing.",
        },
      },
      {
        heading: "The two finishes: classic glitter and holographic",
        paragraphs: [
          "The family splits into two finishes, and the choice is really a choice about how the sparkle behaves:",
        ],
        bullets: [
          "Classic glitter — uniform metal flakes in one tone (silver, gold, or a colour flake), reading as a solid shimmering graphic from a distance and a textured flake field up close. This is the workhorse for logos, lettering and team numbers. [Glitter heat transfers](/heat-transfers/glitter-heat-transfers) carry the specification detail.",
          "Holographic glitter — flakes coated with a holographic layer that shifts hue with the viewing angle, so a silver logo flashes rainbow as the wearer moves. A fashion statement aimed at streetwear, dance and stage wear. [Holographic glitter transfers](/heat-transfers/glitter-holographic) carry the effect detail.",
        ],
      },
      {
        heading: "Where glitter transfers earn their place",
        paragraphs: [
          "Dance, cheer and stage wear is the anchor market. Costumes and performance programmes buy glitter because it reads bright under stage lighting at a fraction of a rhinestone program's cost, and it covers large areas — a full chest graphic, a team name across the back — where stone count pricing would explode. Squad numbers and letters cut from glitter film are the standard solution for dance teams and spirit wear.",
          "Sportswear and teamwear buy glitter as an accent: a glitter mark alongside printed panels, a sparkle outline around a club crest, or numbers that pop under arena lighting. Fashion retail uses it differently — glitter is a seasonal statement that turns a basic garment into a limited drop, and holographic finishes photograph exactly the way streetwear collections want. Promotional programmes complete the picture: glitter logos survive the wash where a foil print does not, which is why events and merch runs order them.",
        ],
      },
      {
        heading: "Application and wash durability",
        paragraphs: [
          "Application is a standard heat-press step: time, temperature and pressure per the specification sheet for the material, with the carrier peeled after cooling unless the spec says otherwise. The [application guide](/resources/heat-transfer-application-guide) covers pressing practice, and the [heat press temperature chart](/resources/heat-press-temperature-chart) gives the starting settings per technology. Press glitter onto the garment fabric you will actually ship — the same transfer reads differently on smooth cotton than on mesh or fleece — and confirm the first-off garment before the run.",
          "Durability is measured the same way as every transfer: repeated domestic wash cycles with inspection for cracking, peeling, colour change and edge lifting. The industry baseline is 30 to 50 cycles, and the [durability article](/resources/heat-transfer-durability) explains how a transfer is actually evaluated. Two care rules protect glitter specifically: turn garments inside out before washing, and skip high-heat tumble drying, which softens the binder layer and dulls the flakes.",
        ],
      },
      {
        heading: "Designing glitter artwork",
        paragraphs: [
          "Glitter artwork is produced like any transfer — vector files for logos and lettering — but the material rewards bold shapes. The sparkle effect averages over the flake field, so fine detail and hairline strokes read muddy: keep lettering above roughly 10 mm, favour solid silhouettes over intricate outlines, and let printed or rhinestone elements carry the fine detail alongside the glitter fill. Classic glitter supplies the tone; holographic adds the angle-dependent colour shift without changing the artwork.",
          "Placement follows the [placement guide](/resources/heat-transfer-placement-guide). Glitter pairs naturally with other technologies on one garment — a glitter number under a rhinestone outline, or a glitter wordmark beside printed panels — and mixed-technology orders are assembled as separate transfers pressed in sequence, each on its own specification sheet.",
        ],
      },
      {
        heading: "Ordering glitter transfers",
        paragraphs: [
          "Glitter programmes typically start at 100 to 500 pieces per design depending on size and shape complexity, with repeat designs re-produced at no additional tooling cost. Sampling takes 5 to 10 days and bulk production 10 to 25 days depending on quantity and finish; send vector artwork with the dimensions and the garment fabric, and the specification sheet that comes back states the material, the press settings and the expected wash performance. The full production workflow — MOQ, sampling discipline, QC and shipping — is covered in the [sourcing guide](/resources/sourcing-custom-heat-transfers-from-china), and comparisons between the decoration technologies are in [screen printing vs heat transfer](/resources/screen-printing-vs-heat-transfer). Ready to specify a run? Send the artwork and quantities through [request a quote](/get-a-quote) or [contact the factory](/contact).",
        ],
      },
    ],
    faq: [
      {
        q: "Does glitter transfer shed or wash off?",
        a: "No — the metal flakes are fully encapsulated under a clear adhesive layer, unlike loose glitter. Garments wash normally with the inside-out rule and no high-heat tumble drying, and the surface is inspected for edge lifting and dulling across the 30 to 50 cycle durability baseline.",
      },
      {
        q: "How does glitter compare with rhinestones for stage wear?",
        a: "Glitter covers large areas at a fraction of the cost — a rhinestone program prices per stone, so a full chest graphic in stones can cost several times a glitter equivalent. Rhinestones read as individual points of light and carry the premium end; glitter reads as a continuous shimmer and carries the volume end. Many stage programmes combine both on one garment.",
      },
      {
        q: "What is the difference between classic glitter and holographic?",
        a: "Classic glitter carries uniform metal flakes in one tone — silver, gold or a colour — and reads as a solid shimmering graphic. Holographic adds a coating that shifts hue with the viewing angle, flashing rainbow as the wearer moves; the artwork and production process are the same, only the flake coating differs.",
      },
      {
        q: "What are the MOQ and lead times?",
        a: "Glitter programmes typically start at 100 to 500 pieces per design depending on size and shape complexity, with repeat designs carrying no additional tooling cost. Samples take 5 to 10 days and bulk production 10 to 25 days depending on quantity and finish.",
      },
      {
        q: "Can glitter be combined with rhinestones or printed transfers on one garment?",
        a: "Yes — mixed-technology decoration is routine. Each element is produced as its own transfer with its own specification sheet, and the transfers are pressed in sequence on the same garment, so a glitter number can sit under a rhinestone outline or beside printed panels in one production step.",
      },
    ],
  },

  /* ── Long-tail: DTF vs rhinestone for sportswear ───────── */
  "dtf-vs-rhinestone-sportswear": {
    intro:
      "Rhinestone and DTF transfers solve different problems on sportswear. Rhinestones deliver glass-crystal sparkle and a raised, premium texture that reads from across the arena; DTF delivers unlimited colors and photographic detail with a soft, stretchy finish. Both press onto polyester performance knits and both wash well when matched to the fabric. The choice comes down to the look the program wants, the artwork type and the budget — this comparison walks through each factor with the practical numbers behind an order.",
    sections: [
      {
        heading: "The Short Answer",
        bullets: [
          "Choose rhinestones when the design is the garment's focal point — sparkle, mascot motifs, premium teamwear and dance or cheer programs",
          "Choose DTF when the artwork is colorful, photographic or fine-detailed — gradients, full-color logos, sponsor artwork and player-identity graphics",
          "Both apply to polyester knits with a heat press; both survive repeated washing when matched to the fabric and applied to spec",
          "Neither locks out the other: the two technologies are routinely combined on one garment, pressed in sequence",
        ],
      },
      {
        heading: "What Each Technology Actually Is",
        paragraphs: [
          "A rhinestone transfer is a matrix of faceted glass stones pre-positioned on a carrier film and heat-pressed onto the garment — the stones arrive already glued in the design's exact layout. Color comes from the stones themselves, matched from our 32-color universal stone library, and size from the SS scale (see the [rhinestone sizes chart](/resources/rhinestone-sizes-chart) for SS6 to SS34 in millimetres). The design is literally built point by point, which is what gives rhinestones their distinctive sparkle and dimensional hand feel.",
          "A DTF transfer is a full-color digital print on film with a hot-melt adhesive, pressed flat onto the garment. It reproduces unlimited colors, gradients and photographic detail in one press, with a soft, stretchy finish that flexes with performance knits. On dyed polyester, the polyester-specific DTF line is engineered with an anti-sublimation layer so the fabric's own dyes do not bleed into the print.",
        ],
      },
      {
        heading: "Side-by-Side Comparison",
        table: {
          caption: "Rhinestone vs DTF transfers for sportswear programs",
          headers: ["Factor", "Rhinestone", "DTF"],
          rows: [
            ["Look", "Faceted glass sparkle, raised texture, reads from distance", "Flat full-color print; photographic and gradient detail"],
            ["Color handling", "32-color stone library, matched stone by stone", "Unlimited CMYK colors in one press"],
            ["Hand feel", "Dimensional — you feel every stone", "Soft, thin, stretches with the fabric"],
            ["Best fabrics", "Polyester knits, mesh, cotton and blends", "Cotton, polyester and blends; polyester-specific film for dyed PET"],
            ["Durability", "Stone retention depends on placement, fabric and care; wash testing confirms each program", "Very good on knits when applied to spec; validated on the 30–50 cycle baseline"],
            ["Artwork input", "Vector or template-based; design priced by stone count and size", "Vector or 300 dpi raster; artwork printed as-is"],
            ["MOQ", "Typically 100–500 pieces per design", "Runs lower than rhinestone; custom transfers start from 50 pieces"],
            ["Sampling / bulk", "5–10 days sampling; 10–25 days bulk by technology and quantity", "Same factory schedule — 5–10 days sampling; 10–25 days bulk"],
          ],
        },
      },
      {
        heading: "How Each Performs on Sportswear Fabrics",
        paragraphs: [
          "Sportswear is the demanding end of the transfer world: performance knits stretch, wick and wash hot. Rhinestone programs on stretch fabrics work — stone layouts are designed so the matrix flexes with the knit — but placement matters, and a stretch-rated adhesive is confirmed during sampling. Check the [fabric compatibility guide](/resources/fabric-compatibility) before sampling on performance knits or spandex.",
          "DTF is the more forgiving substrate technology: it bonds across cotton, polyester and blends, and the soft finish sits comfortably on compression tops and lightweight meshes. On deeply colored or sublimated polyester, the anti-sublimation film is the deciding detail — standard films can pick up the garment's dye over time, and the polyester-specific line exists precisely for that program.",
        ],
      },
      {
        heading: "Durability in Real Wash Cycles",
        paragraphs: [
          "The durability baseline for transfers is 30 to 50 domestic wash cycles followed by inspection for cracking, peeling, color change and edge lifting. On that baseline: DTF holds color and adhesion very well on knits when applied at the specified temperature and pressure; rhinestone programs are validated per placement — stones anchored on stable panels survive the full baseline, while stones across high-flex zones need the adhesive grade confirmed on the actual fabric.",
          "Most transfer failures are application failures, not material failures — under-temperature pressing and high-heat tumble drying shorten the life of both technologies. The wash-test discipline behind these numbers is covered in the [heat transfer durability guide](/resources/heat-transfer-durability), and the per-garment recommendations sit in [best heat transfers for sportswear](/resources/best-heat-transfers-for-sportswear).",
        ],
      },
      {
        heading: "Artwork and Design Constraints",
        paragraphs: [
          "Rhinestone artwork is constrained by the stone matrix: the design resolves into individual stones, so fine hairline detail does not reproduce — bold motifs, letters and outlines do. Our free online design tool builds the layout live, prices the stone count as you design and recolors from the 32-color library, which is the fastest path from idea to a pressable transfer on the [rhinestone heat transfers](/heat-transfers/rhinestone-heat-transfers) family page.",
          "DTF artwork has almost no constraints: send vector or 300 dpi raster at true print size and the transfer reproduces it, including photographic imagery and color blends that no stone matrix can render. The trade is the reverse of rhinestones — no sparkle, no dimension, just a clean flat graphic with a soft hand.",
        ],
      },
      {
        heading: "MOQ, Sampling and Lead Time",
        paragraphs: [
          "MOQs differ in the buyer's favor depending on direction. Custom heat transfers are produced from 50 pieces per design; rhinestone, silicone and reflective programs typically start at 100 to 500 pieces depending on size and complexity, while DTF can run lower — which makes DTF the natural entry point for small test runs and rhinestone the commitment technology for season programs. How a rhinestone quote is built, stone by stone, is covered in the [rhinestone pricing guide](/resources/custom-rhinestone-transfer-pricing-guide).",
          "Sampling takes 5 to 10 days and bulk production 10 to 25 days depending on technology and quantity for both technologies. Send artwork at final size with the garment fabric noted, and the specification sheet that comes back states the press settings, the adhesive or film grade, and the expected wash performance.",
        ],
      },
      {
        heading: "The Decision Framework",
        bullets: [
          "The brief says sparkle, premium or dance-and-cheer — rhinestones, starting from the [rhinestone sizes chart](/resources/rhinestone-sizes-chart) to pick the SS grade",
          "The brief says photographic, full-color or sponsor artwork — DTF, on the [DTF heat transfers](/heat-transfers/dtf-heat-transfers) family",
          "Both on one garment — routine: transfers are produced separately and pressed in sequence",
          "Small test run first — DTF, with its lower per-design minimum",
          "Ready to specify — send artwork and quantities through [request a quote](/get-a-quote) or [contact the factory](/contact)",
        ],
      },
    ],
    faq: [
      {
        q: "Which lasts longer on sportswear, DTF or rhinestone?",
        a: "Both clear the 30–50 wash-cycle baseline when applied to spec. DTF holds color and adhesion very well on knits; rhinestone durability depends on placement and adhesive grade, confirmed by wash testing on the actual fabric before bulk production.",
      },
      {
        q: "Can rhinestone and DTF transfers be combined on one garment?",
        a: "Yes — mixed-technology decoration is routine. Each element is produced as its own transfer and the transfers are pressed in sequence, so a DTF graphic can sit beside a rhinestone crest or number on the same jersey.",
      },
      {
        q: "What are the MOQs for DTF and rhinestone transfers?",
        a: "Custom heat transfers are produced from 50 pieces per design. Rhinestone programs typically start at 100–500 pieces depending on size and complexity, while DTF runs lower — making it the natural choice for small test runs.",
      },
      {
        q: "Do rhinestone transfers work on stretch polyester?",
        a: "Yes, with placement care. Stone matrices are designed to flex with performance knits, and a stretch-rated adhesive is confirmed during sampling on your actual fabric before any bulk order is produced.",
      },
    ],
  },

  /* ── Long-tail: iron-on vs hot-fix fixing methods ──────── */
  "rhinestone-iron-on-vs-hot-fix": {
    intro:
      "Order iron-on rhinestone transfers for pre-aligned motifs pressed onto finished garments in one step; order hot-fix rolls when an automated setting machine fixes stones at volume. Iron-on covers SS6–SS20 with a heat press or household iron; hot-fix needs a professional applicator machine. The comparison table below settles the rest.",
    sections: [
      {
        heading: "The Short Answer",
        bullets: [
          "Iron-on rhinestone transfers: glue-backed stones pre-spaced on a transfer film, pressed onto the garment from the front in a single press — the format for finished motifs, letters and logos",
          "Hot-fix rhinestones: each stone carries its own pre-coated hot-melt adhesive dot; a professional setting machine heats each stone and fixes them one by one — the format for machine setting at volume",
          "Iron-on suits SS6–SS20 motifs and applies with a heat press or household iron; hot-fix runs on automated applicator machines, with SS10 and SS16 the most common machine-setting sizes",
          "Both fix through hot-melt adhesive and both clear the same 30–50 wash baseline under correct care",
          "Most of our programs run iron-on; hot-fix is the choice when stones are set by machine at volume or placed individually",
        ],
      },
      {
        heading: "How Iron-On Fixing Works",
        paragraphs: [
          "An iron-on rhinestone transfer is a pre-built motif: every stone is glue-backed — a hot-melt adhesive layer on its flat back — and the stones are pre-spaced in the exact artwork layout on a transfer film. To apply, the film positions the motif on the garment and the whole design is pressed from the front in one pass: heat melts every adhesive layer at once, the film peels away, and the pre-aligned matrix stays bonded to the fabric. Uniform spacing, no stone loss in application and a fast production line are the direct results of that construction.",
          "The glue-backed stones we run on iron-on transfers are sized SS6 (2.0 mm) to SS20 (4.6 mm). At home, a household iron at 165°C for 15 seconds under firm, even pressure — with a protective cloth between the iron and the transfer — produces a consumer-friendly result; a heat press gives more consistent results for production runs. Press baselines by fabric are 160°C for 15 seconds on cotton, 150°C for 12 seconds on polyester and 140°C for 10 seconds on nylon, always confirmed on a fabric swatch from the actual production roll before the full batch. Every order ships pre-cut with application instructions.",
        ],
        links: [
          { label: "Iron-On Rhinestone Transfers", href: "/heat-transfers/rhinestone-iron-on" },
          { label: "Rhinestone Sizes Chart (SS6–SS34)", href: "/resources/rhinestone-sizes-chart" },
        ],
      },
      {
        heading: "How Hot-Fix Fixing Works",
        paragraphs: [
          "Hot-fix rhinestones fix a different way: each individual stone carries a pre-coated hot-melt adhesive dot on its back, and the stones arrive pre-spaced on rolls built for automated hot-fix applicator machines. The setting machine heats each stone — the heat activates the adhesive dot on its back — and fixes the stone in place, one stone at a time. That is the point of the whole format: stones set by machine, at volume, with consistent spacing straight off the roll.",
          "The equipment requirement is non-negotiable: hot-fix application needs a professional hot-fix applicator (setting machine), and household irons are not suitable for roll-format hot-fix production because their temperature and pressure control is not consistent enough. SS10 (2.7 mm) and SS16 (3.8 mm) are the most common sizes for machine setting. MOQ is 100–500 pieces depending on stone size and spacing density, and application guidance matched to your machine model and fabric ships with the order.",
        ],
        links: [
          { label: "Hot-Fix Rhinestone Rolls", href: "/heat-transfers/rhinestone-hot-fix" },
        ],
      },
      {
        heading: "Fabric Suitability and Temperature Sensitivity",
        paragraphs: [
          "Both fixing methods bond through hot-melt adhesive, so the fabric's heat tolerance is the constraint in both cases. Iron-on concentrates the question into a single pass: the whole motif presses at once, so the garment takes the full press temperature in one go. The fabric baselines are 160°C on cotton, 150°C on polyester and 140°C on nylon — on temperature-sensitive fabrics such as nylon, the lowest window applies and a swatch test on the actual production fabric is required before the batch runs. Stretch placements add a size rule: large stones on tight stretch fabrics can pop off under repeated elongation, so keep stone size matched to the fabric (the [rhinestone sizes chart](/resources/rhinestone-sizes-chart) maps SS6 to SS34 against garment uses).",
          "Hot-fix parameters are matched to the machine model and the fabric rather than to a single press cycle, and the application guidance shipped with your order covers both. Either way, the discipline is the same: confirm the spec on the real fabric during the 5–10 day sampling window before committing bulk production.",
        ],
      },
      {
        heading: "Wash Durability: One Baseline for Both",
        paragraphs: [
          "Fixing method does not change the durability baseline: under correct washing conditions — cold water, mild detergent, the garment turned inside out — rhinestone transfers hold a baseline of 30–50 washes, whichever way the stones were fixed. The main causes of stone loss sit on the care side, not the fixing side: bleach, high-heat tumble drying and dry cleaning. Care instructions are included with every order, and application parameters ship with every production run — most rhinestone failures trace back to under-temperature pressing or wrong care, not to the fixing method chosen.",
        ],
      },
      {
        heading: "Iron-On vs Hot-Fix: Side-by-Side",
        table: {
          caption: "Iron-on rhinestone transfers vs hot-fix rhinestones — fixing methods compared",
          headers: ["Dimension", "Iron-On Transfer", "Hot-Fix"],
          rows: [
            ["Fixing principle", "Whole pre-spaced motif bonded to the garment in one front press", "Each stone's pre-coated hot-melt dot activated stone by stone by a setting machine"],
            ["Backing / adhesive", "Transfer film carrying glue-backed stones (hot-melt adhesive on each stone's back)", "Pre-spaced roll on carrier film; hot-melt adhesive dot pre-coated behind every stone"],
            ["Pressing method", "Heat press for production, or household iron at 165°C for 15 seconds under firm, even pressure", "Professional hot-fix applicator (setting machine); household irons not suitable for roll-format production"],
            ["Suitable designs", "Pre-cut motifs, letters, numbers and logos in the artwork layout — SS6 (2.0 mm) to SS20 (4.6 mm)", "Machine-set stone-by-stone and roll production; SS10 (2.7 mm) and SS16 (3.8 mm) most common; SS30/SS34 accents where a pre-laid matrix is impractical"],
            ["Fabric limits", "Fabric takes the full press in one pass — 160°C/15 s cotton, 150°C/12 s polyester, 140°C/10 s nylon", "Parameters matched to machine model and fabric; guidance provided with the order"],
            ["Re-stoning / repair", "The motif is fixed as one unit — a damaged design is re-run from a fresh transfer of the same artwork", "Stone-by-stone workflow suits setting individual replacement stones with a hot-fix tool"],
          ],
        },
      },
      {
        heading: "Which Fixing Method Should You Order?",
        bullets: [
          "Decorating finished garments with a fixed motif — chest logos, team numbers, lettering, fashion graphics — order [iron-on rhinestone transfers](/heat-transfers/rhinestone-iron-on); most programs run iron-on unless there is a specific reason not to",
          "Setting stones by machine at volume, or buying pre-spaced roll stock for automated applicators — order [hot-fix rhinestone rolls](/heat-transfers/rhinestone-hot-fix)",
          "Applying at home or on site with a household iron — iron-on only: 165°C for 15 seconds, firm even pressure, protective cloth; hot-fix rolls require a setting machine",
          "Design leans on SS30 (6.3 mm) or SS34 (7.0 mm) accent stones — those sizes need the stronger, more even pressure of a professional heat press or hot-fix equipment; flag it when you send artwork",
          "Testing a new program — both formats run MOQ 100–500 pieces with 5–10 day sampling and 10–25 day bulk production; send artwork and we reply within 24 hours via [request a quote](/get-a-quote)",
        ],
        links: [
          { label: "Heat Transfer Application Guide", href: "/resources/heat-transfer-application-guide" },
          { label: "Rhinestone Heat Transfers Family", href: "/heat-transfers/rhinestone-heat-transfers" },
        ],
      },
    ],
    faq: [
      {
        q: "Can I apply iron-on rhinestone transfers with a household iron?",
        a: "Yes. Iron-on transfers use glue-backed stones sized SS6–SS20 and apply at home with a household iron at 165°C for 15 seconds under firm, even pressure — place a protective cloth between the iron and the transfer. For production runs, a heat press gives more consistent results.",
      },
      {
        q: "What equipment does hot-fix rhinestone application require?",
        a: "A professional hot-fix applicator (setting machine) that heats each stone and activates its pre-coated hot-melt adhesive. Household irons are not suitable for roll-format hot-fix production because temperature and pressure control are not consistent enough. Application guidance matched to your machine model and fabric is provided with every order.",
      },
      {
        q: "Which stone sizes work with each fixing method?",
        a: "Iron-on application suits SS6 (2.0 mm) up to SS20 (4.6 mm). Larger stones — SS30 (6.3 mm) and SS34 (7.0 mm) — carry more weight and need the stronger, more even pressure of a professional heat press or hot-fix equipment. For machine setting on hot-fix rolls, SS10 (2.7 mm) and SS16 (3.8 mm) are the most common sizes.",
      },
      {
        q: "Do iron-on and hot-fix rhinestones wash differently?",
        a: "No — both clear the same 30–50 wash baseline under correct care: cold water, mild detergent, garment turned inside out. Avoid bleach, high-heat tumble drying and dry cleaning, which are the main causes of stone loss regardless of fixing method. Care instructions ship with every order.",
      },
      {
        q: "What are the MOQ and lead times for each fixing method?",
        a: "Both formats run MOQ 100–500 pieces — for iron-on it depends on the design; for hot-fix rolls it depends on stone size and spacing density. Sampling takes 5–10 days after artwork approval and bulk production 10–25 days depending on quantity. Send your inquiry and we confirm MOQ and schedule within 24 hours.",
      },
    ],
  },

  /* ── Long-tail: pre-order supplier QC checklist ─────────── */
  "rhinestone-supplier-audit-checklist": {
    intro:
      "Auditing a rhinestone transfer supplier before the first bulk order comes down to five checks: stone quality and grading, template alignment, application testing on your actual fabric, wash durability evidence and process transparency. A supplier who passes all five ships consistent motifs order after order; one who skips a check leaves you re-pressing or re-running production. This checklist walks the five checks in the order we recommend running them — the same sequence we run on our own production floor.",
    sections: [
      {
        heading: "Check 01 — Stone Quality and Grading",
        paragraphs: [
          "Start with the stones themselves, because every downstream failure inherits from them. Ask the supplier to state their grading tiers in writing — what they call A-grade, what they call B-grade — and what changes between the tiers: glass clarity, facet cut, foil-back consistency and color match across a production lot. A supplier who can only answer in marketing words has not defined their own quality, which means they cannot hold it.",
          "Size is the second concrete check. Rhinestone sizes follow the SS scale, and each SS number maps to an exact physical dimension — SS6 (2.0 mm) through SS34 (7.0 mm) covers most garment applications, with SS10 (2.7 mm) and SS16 (3.8 mm) the workhorse sizes for machine setting. Request the supplier's size chart with millimeter values and spot-check a received sample against it with a caliper; stones running small or off-spec break both the design's density and the spacing on the transfer film.",
          "For multi-color designs, ask how stone colors are tracked per design. Multi-color rhinestone layouts can run up to 32 colors per design from a stone library, and the audit question is whether the supplier keeps per-color inventory keyed to your artwork — so the lot you reorder six months later pulls the same stone colors, not whatever is in stock that week.",
        ],
        links: [
          { label: "Rhinestone Sizes Chart (SS6–SS34)", href: "/resources/rhinestone-sizes-chart" },
          { label: "Rhinestone Heat Transfers Family", href: "/heat-transfers/rhinestone-heat-transfers" },
        ],
      },
      {
        heading: "Check 02 — Template Alignment and Transfer Film",
        paragraphs: [
          "An iron-on rhinestone transfer is a pre-built motif: glue-backed stones pre-spaced in the exact artwork layout on a transfer film, pressed onto the garment from the front in a single pass. The construction is what makes pre-spacing an audit item — the film layout is the design, and any spacing error ships to every garment in the batch.",
          "Ask for a photo of a sample motif still on its film, taken flat and in focus. Check three things: stones sit exactly where the artwork places them, spacing is uniform across the motif (no clusters, no gaps), and every stone shows full adhesive coverage on its flat back — partially coated backs are the classic cause of stones that survive pressing but lift after a few washes. On multi-color motifs, check the registration between color groups: each color's stones pre-spaced relative to the others, not simply scattered onto one film.",
        ],
        links: [
          { label: "Iron-On Rhinestone Transfers", href: "/heat-transfers/rhinestone-iron-on" },
        ],
      },
      {
        heading: "Check 03 — Application Testing on Your Actual Fabric",
        paragraphs: [
          "Application parameters are where audits catch real problems, because the press settings that work on the supplier's test fabric may not work on yours. Standard press baselines by fabric are 160°C for 15 seconds on cotton, 150°C for 12 seconds on polyester and 140°C for 10 seconds on nylon — and the audit question is not whether the supplier knows these numbers, but whether they will confirm them on a swatch cut from your actual production roll before the batch runs. Fabric finishes, dyes and constructions vary by supplier and dye lot; a parameter confirmed on the real fabric is the only one worth committing to.",
          "Under-temperature pressing is the single most common cause of rhinestone transfer failure — the adhesive melts enough to look bonded but never fully wets the fabric, and stones lift in the first washes. A supplier who insists on the swatch test and ships written, fabric-specific application instructions with every order is doing the check that prevents it. Over-temperature pressing is the mirror risk on nylon and coated shells, where the fabric itself takes damage.",
        ],
        links: [
          { label: "Heat Press Temperature & Time Chart", href: "/resources/heat-press-temperature-chart" },
          { label: "Heat Transfer Application Guide", href: "/resources/heat-transfer-application-guide" },
        ],
      },
      {
        heading: "Check 04 — Wash Durability Evidence",
        paragraphs: [
          "Durability claims need a method behind them. Under correct washing conditions — cold water, mild detergent, the garment turned inside out — properly applied rhinestone transfers hold a baseline of 30–50 washes. Ask any prospective supplier two questions: what wash-test protocol their baseline comes from, and what they count as a failure. The answers separate factories that test from factories that quote.",
          "The care side of the checklist matters as much as the technical side, because most stone loss traces back to care, not application: bleach attacks the adhesive and the foil back, high-heat tumble drying softens the hot-melt bond, and dry cleaning solvents do both. A supplier who ships printed care instructions with the order — and offers them in your garment's language for relabeling — has thought about the failure modes that happen after the sale.",
        ],
        links: [
          { label: "Heat Transfer Durability", href: "/resources/heat-transfer-durability" },
        ],
      },
      {
        heading: "Check 05 — Process Transparency: Sampling, MOQ and QC Stages",
        paragraphs: [
          "The last check covers how the supplier runs production, because consistent output is a process property, not a sample property. The four stages to look for are explicit: artwork review before anything is made, sample inspection before bulk, inspection during production, and final QC before shipment. Ask which stages are documented and what happens when a stage fails — a supplier with an answer has a process; a supplier without one has a series of fortunate events.",
          "The commercial parameters confirm the process is real: sampling in 5–10 days from artwork approval, MOQ 100–500 pieces depending on stone size and spacing density, bulk production in 10–25 days depending on quantity, and a written reply within 24 hours. Orders that ship pre-cut with application instructions matched to your press setup are the visible end of that process. The full sourcing evaluation — certifications, communication cadence, shipping — sits in the [sourcing from China guide](/resources/sourcing-custom-heat-transfers-from-china).",
        ],
        links: [
          { label: "Sourcing Custom Heat Transfers from China", href: "/resources/sourcing-custom-heat-transfers-from-china" },
        ],
      },
      {
        heading: "The Pre-Order Checklist Table",
        table: {
          caption: "Rhinestone supplier pre-order audit — five checks, what to request and pass criteria",
          headers: ["Check", "What to Request", "Pass Criteria"],
          rows: [
            ["Stone quality", "Written grading tiers and a size chart with mm values", "Grades defined concretely; SS sizes match physical dimensions; per-color tracking for multi-color designs"],
            ["Template alignment", "Flat, in-focus photo of a sample motif on film", "Stones match artwork placement; uniform spacing; full adhesive coverage; correct color registration"],
            ["Application test", "Swatch press on your actual production fabric", "Fabric-specific parameters confirmed (160°C/15 s cotton, 150°C/12 s polyester, 140°C/10 s nylon); clean peel; no stone loss"],
            ["Wash durability", "Wash-test protocol and failure criteria", "30–50 wash baseline under correct care; care instructions shipped with the order"],
            ["Process", "Written QC stages and commercial timeline", "Artwork review → sample → production → final QC; 5–10 day sampling; 10–25 day bulk; reply within 24 hours"],
          ],
        },
      },
      {
        heading: "Red Flags That End an Audit Early",
        bullets: [
          "No physical sample before bulk — a supplier confident in their process produces samples in 5–10 days; a supplier without one produces surprises in bulk",
          "Refuses a swatch test on your actual fabric — application parameters quoted only in general terms fail on real dye lots and finishes",
          "No written application parameters or care instructions — the most common failure causes are exactly the ones this paperwork prevents",
          "Grading described only in marketing language — 'premium quality' is not a specification; tier definitions and mm values are",
          "MOQ and lead time left unconfirmed until after artwork approval — both numbers should arrive in the first written reply",
        ],
      },
    ],
    faq: [
      {
        q: "What should I check before ordering rhinestone transfers?",
        a: "Five checks: stone quality and written grading tiers, template alignment on the transfer film, application testing on your actual fabric, wash durability evidence with a stated protocol, and documented QC stages from artwork review to final inspection.",
      },
      {
        q: "How do I verify rhinestone quality before bulk production?",
        a: "Request a sample motif on film and check stone placement against the artwork, spacing uniformity and full adhesive coverage on every stone back. Verify sizes against an SS chart with millimeter values — SS6 (2.0 mm) to SS34 (7.0 mm) — using a caliper spot check.",
      },
      {
        q: "What wash durability should rhinestone transfers have?",
        a: "A properly applied transfer holds 30–50 washes under correct care: cold water, mild detergent, garment inside out. Avoid bleach, high-heat tumble drying and dry cleaning — they cause most stone loss regardless of application quality.",
      },
      {
        q: "How long do rhinestone transfer sampling and bulk take?",
        a: "Sampling takes 5–10 days from artwork approval with MOQ 100–500 pieces depending on design; bulk production runs 10–25 days depending on quantity. Both numbers should be confirmed in the supplier's first written reply.",
      },
      {
        q: "What is the most common rhinestone transfer failure?",
        a: "Under-temperature pressing — the adhesive melts enough to look bonded but never fully wets the fabric, so stones lift in the first washes. Confirm parameters on a swatch from your actual production roll before the batch runs.",
      },
    ],
  },

  "fix-rhinestone-transfers-falling-stones-repair": {
    intro:
      "Stones falling off a rhinestone transfer almost always trace to one of three causes: under-temperature pressing, incomplete adhesive coverage on individual stones, or care damage after the garment ships. The fix depends on the cause — re-pressing solves most under-temperature failures, replacing individual stones handles spotty coverage, and care-related loss is stopped by changing the wash routine, not the press. This guide walks through diagnosing each cause, the repair workflow that matches it, and the prevention settings that stop it recurring on the next batch.",
    sections: [
      {
        heading: "Diagnose First: Why the Stones Are Lifting",
        paragraphs: [
          "Repair starts with diagnosis, because the three failure causes need different fixes and misreading the cause wastes the repair. Run these checks on a representative garment before touching a heat press:",
          "Under-temperature pressing is the most common root cause. The adhesive melted enough to look bonded when it left the press but never fully wet the fabric, so stones lift progressively through the first washes — typically a scatter of stones across the whole motif rather than one zone. Test it: press one loose stone's position back at the correct setting for your fabric and check whether it re-bonds cleanly. If re-pressing holds, the original press run was the problem.",
          "Adhesive coverage failure shows as individual stones detaching while neighbours stay solid — stones whose backs were only partially coated at production. Re-pressing will not fix these; the bond simply is not there to re-activate. Care damage shows as lifting concentrated where the garment takes abuse — high-heat tumble drying, bleach contact, dry cleaning or ironing the motif face — and it recurs until the routine changes.",
        ],
        links: [
          { label: "Heat Press Temperature & Time Chart", href: "/resources/heat-press-temperature-chart" },
        ],
      },
      {
        heading: "Repair 01 — Re-Press the Motif (Under-Temperature Failures)",
        paragraphs: [
          "When diagnosis points to a press run that never reached full bond, re-pressing is the complete fix and it takes minutes per garment. Use the fabric-specific baseline: 160°C for 15 seconds on cotton, 150°C for 12 seconds on polyester and 140°C for 10 seconds on nylon — medium-firm pressure, pressing from the front of the motif with the garment flat. If a re-press at these settings does not re-bond a loose stone, the problem is not temperature and you are in Repair 02 territory.",
          "Two execution details decide whether the re-press holds. First, cover the motif with a silicone sheet or pressing cloth so the heat plate does not mark stones or fabric around them. Second, let each garment cool flat before handling — bending a hot motif stresses the just-melted bond line. Re-pressed garments should return to the 30–50 wash baseline under correct care; if they do not, the transfer itself is under-spec'd and the conversation belongs with the supplier, not the press.",
        ],
        links: [
          { label: "Heat Transfer Application Guide", href: "/resources/heat-transfer-application-guide" },
        ],
      },
      {
        heading: "Repair 02 — Replace Individual Stones (Coverage Failures)",
        paragraphs: [
          "Spotty loss — individual stones gone while the rest of the motif holds — needs stone replacement, not re-pressing. Match the replacement stone to the original on the SS size scale (SS6 at 2.0 mm through SS34 at 7.0 mm) and, for colored designs, from the same stone color family the design was produced from; a near-match size reads as a visible defect at arm's length.",
          "The replacement method mirrors how the motif was originally built. For transfer-film (iron-on) motifs, place the stone glue-back down in the empty position, cover, and press at the fabric baseline for the standard dwell time. For hot-fix designs, a hot-fix applicator or re-press with the stone positioned correctly sets the heat-activated pre-coating. Replacement stones should be requested from the original supplier with the design reference — stones from a different lot or grade can differ in cut, foil back and color under light, and the difference shows on the finished garment.",
        ],
        links: [
          { label: "Iron-On Rhinestone Transfers", href: "/heat-transfers/rhinestone-iron-on" },
          { label: "Rhinestone Sizes Chart (SS6–SS34)", href: "/resources/rhinestone-sizes-chart" },
        ],
      },
      {
        heading: "Repair 03 — Stop Care-Related Loss at the Wash Routine",
        paragraphs: [
          "When the diagnosis is care damage, no press repair holds until the routine changes. Most stone loss after a correct application traces to care, not application: bleach attacks both the adhesive and the stone's foil back, high-heat tumble drying softens the hot-melt bond, and dry-cleaning solvents do both. Repair the current garment by re-pressing the lifted stones, then fix the routine that removed them.",
          "The care baseline that preserves the 30–50 wash bond life is short: wash cold with mild detergent, garment turned inside out, and skip bleach, high-heat drying and dry cleaning. If the garments are relabeled for a brand program, print these instructions into the care label at the source — a repair you repeat every wash cycle is a spec problem, not a maintenance task. The wash-test pass criteria behind these numbers are documented in our durability guide.",
        ],
        links: [
          { label: "Heat Transfer Durability", href: "/resources/heat-transfer-durability" },
        ],
      },
      {
        heading: "When to Repair and When to Re-Run",
        paragraphs: [
          "Repair is the right call when loss is limited — a scatter of stones on part of a batch, or single-stone gaps from coverage. It stops being the right call when the failure is systematic: every garment in the batch losing the same stones, loss accelerating after re-press, or a motif whose density has visibly thinned. A systematic failure means the transfer was produced or pressed outside spec, and re-running the batch with corrected parameters beats patching garments that will keep failing.",
          "The prevention side is cheaper than either path. Confirm application parameters on a swatch from your actual production roll before the batch runs; check sample motifs on film for full adhesive coverage on every stone back; and ship written care instructions with the order. Our supplier audit checklist turns those three checks into a pre-order routine — five checks that separate factories that hold a wash baseline from those that quote one.",
        ],
        links: [
          { label: "Rhinestone Supplier Audit Checklist", href: "/resources/rhinestone-supplier-audit-checklist" },
          { label: "Iron-On vs Hot-Fix: Choosing the Fixing Method", href: "/resources/rhinestone-iron-on-vs-hot-fix" },
        ],
      },
    ],
    faq: [
      {
        q: "Why are the stones falling off my rhinestone transfer?",
        a: "Three causes cover most cases: under-temperature pressing (adhesive never fully wet the fabric), incomplete adhesive coverage on individual stones, or care damage — bleach, high-heat drying or dry cleaning. Diagnose before repairing; each cause needs a different fix.",
      },
      {
        q: "How do I re-attach rhinestones that have fallen off?",
        a: "Place a matching SS-size stone glue-back down in the empty position, cover with a pressing cloth, and press at the fabric baseline — 160°C/15 s cotton, 150°C/12 s polyester, 140°C/10 s nylon. Let the garment cool flat before handling.",
      },
      {
        q: "Can I re-press a rhinestone transfer to fix lifting stones?",
        a: "Yes, when the cause is under-temperature pressing: re-pressing at the correct fabric-specific setting re-activates the adhesive and restores the bond. If a re-press does not hold, the stone's adhesive coverage was incomplete and it needs replacement instead.",
      },
      {
        q: "How do I stop rhinestone transfer stones from falling off again?",
        a: "Fix the routine: wash cold with mild detergent, inside out, and avoid bleach, high-heat tumble drying and dry cleaning — these cause most stone loss after a correct application. For recurring loss across a batch, the press run or transfer itself is out of spec.",
      },
      {
        q: "When should a rhinestone batch be re-run instead of repaired?",
        a: "When failure is systematic — every garment losing the same stones, loss continuing after re-press, or visible density thinning. Patching out-of-spec batches repeats forever; re-running with corrected press parameters and verified adhesive coverage ends it.",
      },
    ],
  },
};

export function generateStaticParams() {
  return RESOURCES.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource) return {};
  return {
    title: `${resource.name} | ChinaRhinestone`,
    description: `${resource.tagline} Guidance for garment manufacturers sourcing custom heat transfers from China.`,
    keywords:
      resource.slug === "custom-rhinestone-transfer-pricing-guide"
        ? [
            "custom rhinestone transfer cost",
            "rhinestone transfer pricing",
            "how much do rhinestone transfers cost",
            "rhinestone transfer MOQ",
            "rhinestone heat transfer price per piece",
            "custom rhinestone transfer manufacturer",
            "rhinestone transfer wholesale price",
            "stone count pricing rhinestone",
            "custom heat transfer manufacturer China",
          ]
        : resource.slug === "heat-press-temperature-chart"
        ? [
            "heat press temperature chart",
            "heat press time and temperature for cotton",
            "heat press settings for polyester",
            "heat press temperature for nylon",
            "heat press time and pressure chart",
            "heat press settings per material",
            "how to apply heat transfers",
            "heat press PSI by fabric",
            "custom heat transfer manufacturer China",
          ]
        : resource.slug === "rhinestone-sizes-chart"
          ? [
              "rhinestone sizes chart",
              "ss6 size rhinestone",
              "ss8 ss10 ss12 size comparison",
              "rhinestone size in mm",
              "what is ss10 rhinestone",
              "ss rhinestone size chart",
              "rhinestone iron on size",
              "hot fix rhinestone size",
              "rhinestone size in inches",
              "rhinestone size guide for apparel",
              "custom rhinestone transfer manufacturer",
            ]
          : resource.slug === "how-to-make-custom-rhinestone-transfers"
            ? [
                "how to make custom rhinestone transfers",
                "custom rhinestone design online",
                "design your own rhinestone transfer",
                "rhinestone transfer maker",
                "rhinestone logo design tool",
                "custom rhinestone heat transfers wholesale",
                "rhinestone transfer design online free",
                "make custom rhinestone heat transfers",
                "rhinestone transfer design process",
                "custom rhinestone transfer workflow",
                "rhinestone transfer manufacturer China",
              ]
            : resource.slug === "screen-printing-vs-heat-transfer"
              ? [
                  "screen printing vs heat transfer",
                  "screen print vs heat transfer",
                  "heat transfer vs screen printing",
                  "dtf vs heat transfer vs screen printing",
                  "embroidery vs screen printing",
                  "screen printing vs embroidery",
                  "which printing method is best for garments",
                  "cheapest way to print logos on shirts",
                  "screen printing minimum order quantity",
                  "heat transfer vs embroidery for hats",
                  "dtf transfers vs screen printing",
                  "garment decoration method comparison",
                  "custom heat transfer manufacturer China",
                ]
              : resource.slug === "custom-silicone-heat-transfers-guide"
                ? [
                    "custom silicone heat transfers",
                    "silicone heat transfer types",
                    "3D silicone transfers",
                    "high density silicone transfer",
                    "standard silicone thickness",
                    "silicone transfers for sportswear",
                    "multi color silicone transfer",
                    "gradient silicone heat transfer",
                    "silicone transfer manufacturer China",
                  ]
              : resource.slug === "heat-transfer-placement-guide"
                ? [
                    "heat transfer placement guide",
                    "t-shirt logo placement and size",
                    "heat transfer size chart",
                    "left chest logo placement",
                    "full back print size",
                    "sleeve print placement",
                    "cap logo placement size",
                    "youth shirt transfer size",
                    "dtf transfer placement",
                    "custom heat transfer manufacturer China",
                  ]
                : resource.slug === "reflective-heat-transfers-guide"
                  ? [
                      "reflective heat transfers",
                      "reflective heat transfer for workwear",
                      "silver reflective transfer",
                      "rainbow reflective transfer",
                      "multi color reflective transfer",
                      "high gloss reflective transfer",
                      "reflective logo transfer hi-vis",
                      "reflective transfers for running apparel",
                      "reflective transfer wash durability",
                      "custom reflective transfer manufacturer China",
                    ]
                  : resource.slug === "glitter-heat-transfers-guide"
                  ? [
                      "glitter heat transfers",
                      "glitter heat transfer vinyl",
                      "holographic glitter transfer",
                      "glitter transfer for sportswear",
                      "glitter logo heat transfer",
                      "glitter transfers for dance costumes",
                      "sparkle heat transfer",
                      "glitter transfer wash durability",
                      "custom glitter transfer manufacturer China",
                    ]
                  : [
                  `${resource.name.toLowerCase()}`,
                  "custom heat transfer guide",
                  "garment decoration guide",
                  "China heat transfer manufacturer",
                ],
    alternates: {
      canonical: `/resources/${resource.slug}`,
    },
    openGraph:
      resource.slug === "heat-press-temperature-chart"
        ? {
            type: "article",
            title: resource.name,
            description: resource.tagline,
            url: `${SITE_URL}/resources/${resource.slug}`,
            images: [
              {
                url: `${SITE_URL}/resources/heat-press-cover.jpg`,
                width: 1280,
                height: 720,
                alt: "Operator applying a custom heat transfer on a cotton t-shirt with a swing-away heat press set to 160 degrees celsius",
              },
            ],
          }
        : resource.slug === "rhinestone-sizes-chart"
          ? {
              type: "article",
              title: resource.name,
              description: resource.tagline,
              url: `${SITE_URL}/resources/${resource.slug}`,
              images: [
                {
                  url: `${SITE_URL}/resources/rhinestone-sizes-cover.jpg`,
                  width: 1280,
                  height: 720,
                  alt: "Scattered clear crystal rhinestones in various SS sizes from SS6 to SS20 next to a stainless steel ruler for scale, on a white marble surface",
                },
              ],
            }
          : resource.slug === "how-to-make-custom-rhinestone-transfers"
            ? {
                type: "article",
                title: resource.name,
                description: resource.tagline,
                url: `${SITE_URL}/resources/${resource.slug}`,
                images: [
                  {
                    url: `${SITE_URL}/resources/custom-rhinestone-cover.jpg`,
                    width: 1280,
                    height: 720,
                    alt: "Custom heart-shaped rhinestone transfer being lifted from a black fabric swatch on a white worktable, with scattered SS10 and SS16 clear crystal rhinestones and a stainless steel ruler for scale",
                },
              ],
            }
          : resource.slug === "screen-printing-vs-heat-transfer"
            ? {
                type: "article",
                title: resource.name,
                description: resource.tagline,
                url: `${SITE_URL}/resources/${resource.slug}`,
                images: [
                  {
                    url: `${SITE_URL}/resources/branding-methods-cover.jpg`,
                    width: 2560,
                    height: 1440,
                    alt: "Four folded garments laid flat side by side showing four branding methods: a flat screen-printed logo on a cream t-shirt, a glossy raised silicone badge on a black t-shirt, a full-colour photographic DTF print on a white t-shirt, and an embroidered crest on a grey polo shirt",
                  },
                ],
              }
          : resource.slug === "custom-silicone-heat-transfers-guide"
            ? {
                type: "article",
                title: resource.name,
                description: resource.tagline,
                url: `${SITE_URL}/resources/${resource.slug}`,
                images: [
                  {
                    url: `${SITE_URL}/images/tech-silicone.jpg`,
                    width: 2240,
                    height: 1680,
                    alt: "Close-up of a dark grey raised silicone letter B logo with crisp rounded edges applied to a charcoal ribbed knit garment",
                  },
                ],
              }
          : resource.slug === "heat-transfer-placement-guide"
            ? {
                type: "article",
                title: resource.name,
                description: resource.tagline,
                url: `${SITE_URL}/resources/${resource.slug}`,
                images: [
                  {
                    url: `${SITE_URL}/images/tech-rhinestone.jpg`,
                    width: 2240,
                    height: 1680,
                    alt: "Sparkling rhinestone heat transfer with precisely placed crystal stones applied to a garment — stone layout, placement and size are fixed before production",
                  },
                ],
              }
          : resource.slug === "reflective-heat-transfers-guide"
            ? {
                type: "article",
                title: resource.name,
                description: resource.tagline,
                url: `${SITE_URL}/resources/${resource.slug}`,
                images: [
                  {
                    url: `${SITE_URL}/images/tech-reflective.jpg`,
                    width: 2240,
                    height: 1680,
                    alt: "Close-up of navy blue workwear fabric carrying a silver reflective band across the seam and a silver reflective geometric logo, both returning a bright highlight under a directed light source",
                  },
                ],
              }
          : resource.slug === "custom-rhinestone-transfer-pricing-guide"
            ? {
                type: "article",
                title: resource.name,
                description: resource.tagline,
                url: `${SITE_URL}/resources/${resource.slug}`,
                images: [
                  {
                    url: `${SITE_URL}/images/tech-rhinestone.jpg`,
                    width: 2240,
                    height: 1680,
                    alt: "Sparkling rhinestone heat transfer with precisely placed crystal stones applied to a garment — stone layout, placement and size are fixed before production",
                  },
                ],
              }
          : resource.slug === "glitter-heat-transfers-guide"
            ? {
                type: "article",
                title: resource.name,
                description: resource.tagline,
                url: `${SITE_URL}/resources/${resource.slug}`,
                images: [
                  {
                    url: `${SITE_URL}/images/tech-glitter.jpg`,
                    width: 2240,
                    height: 1680,
                    alt: "Close-up of a silver glitter heat transfer cut in a rounded shield shape, applied to a black mesh sportswear fabric — thousands of metal flakes sealed under a clear binder sparkle against the dark knit",
                  },
                ],
              }
            : undefined,
  };
}

export default async function ResourcePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource) notFound();

  const article = ARTICLES[resource.slug];
  const related = RESOURCES.filter(
    (r) => r.category === resource.category && r.slug !== resource.slug
  );
  /* CTA-friendly product links: surface the most-used heat-transfer
   * technologies so the article drives traffic into the product funnel. */
  const relatedProducts = getRelatedProducts("rhinestone-heat-transfers", 4);

  /* Use the shared article schema builder (defined in lib/seo.ts) so
   * every page that emits an article follows the same shape and
   * Google only has to learn one format. */
  const articleSchema = buildArticleSchema({
    slug: resource.slug,
    headline: resource.name,
    description: resource.tagline,
    image:
      resource.slug === "custom-rhinestone-transfer-pricing-guide"
        ? "/images/tech-rhinestone.jpg"
        : resource.slug === "heat-press-temperature-chart"
        ? "/resources/heat-press-cover.jpg"
        : resource.slug === "rhinestone-sizes-chart"
          ? "/resources/rhinestone-sizes-cover.jpg"
          : resource.slug === "how-to-make-custom-rhinestone-transfers"
            ? "/resources/custom-rhinestone-cover.jpg"
            : resource.slug === "screen-printing-vs-heat-transfer"
              ? "/resources/branding-methods-cover.jpg"
              : resource.slug === "reflective-heat-transfers-guide"
                ? "/images/tech-reflective.jpg"
                : resource.slug === "glitter-heat-transfers-guide"
                  ? "/images/tech-glitter.jpg"
                  : undefined,
    authorName: "ChinaRhinestone Production Team",
    datePublished:
      resource.slug === "custom-rhinestone-transfer-pricing-guide"
        ? "2026-12-24"
        : resource.slug === "rhinestone-sizes-chart"
        ? "2026-10-13"
        : resource.slug === "how-to-make-custom-rhinestone-transfers"
          ? "2026-10-20"
          : resource.slug === "screen-printing-vs-heat-transfer"
            ? "2026-12-01"
            : resource.slug === "custom-silicone-heat-transfers-guide"
              ? "2026-12-10"
              : resource.slug === "heat-transfer-placement-guide"
                ? "2026-12-17"
                : resource.slug === "reflective-heat-transfers-guide"
                  ? "2026-12-22"
                  : resource.slug === "glitter-heat-transfers-guide"
                    ? "2026-12-28"
                    : resource.slug === "dtf-vs-rhinestone-sportswear"
                      ? "2026-12-30"
                      : resource.slug === "rhinestone-iron-on-vs-hot-fix"
                        ? "2027-01-01"
                        : resource.slug === "rhinestone-supplier-audit-checklist"
                          ? "2027-01-02"
                          : resource.slug === "fix-rhinestone-transfers-falling-stones-repair"
                            ? "2027-01-02"
                            : "2026-09-23",
    dateModified:
      resource.slug === "custom-rhinestone-transfer-pricing-guide"
        ? "2026-12-24"
        : resource.slug === "rhinestone-sizes-chart"
        ? "2026-10-13"
        : resource.slug === "how-to-make-custom-rhinestone-transfers"
          ? "2026-10-20"
          : resource.slug === "screen-printing-vs-heat-transfer"
            ? "2026-12-01"
            : resource.slug === "custom-silicone-heat-transfers-guide"
              ? "2026-12-10"
              : resource.slug === "heat-transfer-placement-guide"
                ? "2026-12-17"
                : resource.slug === "reflective-heat-transfers-guide"
                  ? "2026-12-22"
                  : resource.slug === "glitter-heat-transfers-guide"
                    ? "2026-12-28"
                    : resource.slug === "dtf-vs-rhinestone-sportswear"
                      ? "2026-12-30"
                      : resource.slug === "rhinestone-iron-on-vs-hot-fix"
                        ? "2027-01-01"
                        : resource.slug === "rhinestone-supplier-audit-checklist"
                          ? "2027-01-02"
                          : resource.slug === "fix-rhinestone-transfers-falling-stones-repair"
                            ? "2027-01-02"
                            : "2026-09-23",
  });

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Resources", item: `${SITE_URL}/resources` },
      { "@type": "ListItem", position: 3, name: resource.name, item: `${SITE_URL}/resources/${resource.slug}` },
    ],
  };

  /* FAQPage structured data — only emitted when the article actually
   * ships a FAQ block, so the markup always matches the visible copy. */
  const faqSchema = article?.faq?.length ? buildFAQSchema(article.faq) : null;

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <PageHero
        eyebrow={resource.category}
        title={resource.name}
        intro={resource.tagline}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: resource.name, href: `/resources/${resource.slug}` },
        ]}
      />

      {/* Article body */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-3 lg:px-8">
          <article className="lg:col-span-2">
            {article ? (
              <>
                <p className="text-lg leading-relaxed text-slate-700">
                  <RichText text={article.intro} />
                </p>
                <div className="mt-12 space-y-12">
                  {article.sections.map((s, i) => (
                    <div key={s.heading}>
                      <h2 className="flex items-baseline gap-3 text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
                        <span className="text-sm font-bold text-blue-700">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {s.heading}
                      </h2>
                      {s.image && (
                        <figure className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={s.image.src}
                            alt={s.image.alt}
                            loading="lazy"
                            decoding="async"
                            className="h-auto w-full"
                          />
                          {s.image.caption && (
                            <figcaption className="border-t border-slate-200 bg-white px-4 py-2.5 text-xs leading-relaxed text-slate-500">
                              {s.image.caption}
                            </figcaption>
                          )}
                        </figure>
                      )}
                      {s.paragraphs?.map((p) => (
                        <p key={p.slice(0, 40)} className="mt-4 leading-relaxed text-slate-600">
                          <RichText text={p} />
                        </p>
                      ))}
                      {s.bullets && (
                        <ul className="mt-4 space-y-2.5">
                          {s.bullets.map((b) => (
                            <li key={b} className="flex items-start gap-3">
                              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" />
                              <span className="leading-relaxed text-slate-600">
                                <RichText text={b} />
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {s.table && (
                        <div className="mt-6 overflow-x-auto">
                          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                            <caption className="mb-3 text-left text-xs font-bold uppercase tracking-[0.15em] text-slate-500">
                              {s.table.caption}
                            </caption>
                            <thead>
                              <tr className="border-b-2 border-slate-300">
                                {s.table.headers.map((h, hi) => (
                                  <th
                                    key={h}
                                    scope="col"
                                    className={`py-3 pr-4 align-bottom font-black tracking-tight text-slate-900 ${
                                      hi === 0 ? "w-[26%]" : "w-[18.5%]"
                                    }`}
                                  >
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {s.table.rows.map((row) => (
                                <tr
                                  key={row[0]}
                                  className="border-b border-slate-200 align-top even:bg-slate-50/60"
                                >
                                  {row.map((cell, ci) =>
                                    ci === 0 ? (
                                      <th
                                        key={cell}
                                        scope="row"
                                        className="py-3 pr-4 text-left font-bold text-slate-900"
                                      >
                                        <RichText text={cell} />
                                      </th>
                                    ) : (
                                      <td
                                        key={cell}
                                        className="py-3 pr-4 leading-relaxed text-slate-600"
                                      >
                                        <RichText text={cell} />
                                      </td>
                                    )
                                  )}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                      {s.links && s.links.length > 0 && (
                        <div className="mt-6 flex flex-wrap items-center gap-2">
                          <span className="mr-1 text-xs font-bold uppercase tracking-[0.15em] text-slate-400">
                            Related
                          </span>
                          {s.links.map((l) => (
                            <Link
                              key={l.href}
                              href={l.href}
                              className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-800 transition hover:border-blue-400 hover:bg-blue-100"
                            >
                              {l.label}
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                {article.faq && article.faq.length > 0 && (
                  <section className="mt-14 border-t border-slate-200 pt-10">
                    <h2 className="text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
                      Frequently Asked Questions
                    </h2>
                    <div className="mt-6 divide-y divide-slate-200 rounded-xl border border-slate-200">
                      {article.faq.map((f) => (
                        <details key={f.q} className="group px-5 py-4">
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-slate-900 [&::-webkit-details-marker]:hidden">
                            {f.q}
                            <span className="shrink-0 text-xl font-light text-blue-700 transition group-open:rotate-45">
                              +
                            </span>
                          </summary>
                          <div className="mt-3 text-sm leading-relaxed text-slate-600">
                            <RichText text={f.a} />
                          </div>
                        </details>
                      ))}
                    </div>
                  </section>
                )}
              </>
            ) : (
              <p className="text-lg leading-relaxed text-slate-600">{resource.tagline}</p>
            )}
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="lg:sticky lg:top-24">
              {related.length > 0 && (
                <>
                  <h2 className="text-sm font-bold uppercase tracking-[0.15em] text-slate-500">
                    Related {resource.category === "Guides" ? "Guides" : "Articles"}
                  </h2>
                  <ul className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200">
                    {related.map((r) => (
                      <li key={r.slug}>
                        <Link
                          href={`/resources/${r.slug}`}
                          className="flex items-start justify-between gap-3 px-5 py-4 transition hover:bg-slate-50"
                        >
                          <div>
                            <p className="text-sm font-bold text-slate-900">{r.name}</p>
                            <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                              {r.tagline}
                            </p>
                          </div>
                          <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-blue-700" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <div className="mt-6 rounded-xl bg-slate-900 p-6 text-white">
                <p className="text-sm font-bold">Have a production question?</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Talk to our team about your garment program — we answer with
                  specifications and samples, not brochures.
                </p>
                <Link
                  href="/get-a-quote"
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded bg-blue-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-800"
                >
                  Get a Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Cross-link to products — surfaces the editorial
               * content inside the product funnel and gives Google
               * reciprocal crawl paths between /resources/* and
               * /heat-transfers/*. */}
              <h2 className="mt-8 text-sm font-bold uppercase tracking-[0.15em] text-slate-500">
                Popular Technologies
              </h2>
              <ul className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200">
                {relatedProducts.map((t) => (
                  <li key={t.slug}>
                    <Link
                      href={`/heat-transfers/${t.slug}`}
                      className="flex items-start justify-between gap-3 px-5 py-4 transition hover:bg-slate-50"
                    >
                      <div>
                        <p className="text-sm font-bold text-slate-900">{t.name}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                          {t.shortName}
                        </p>
                      </div>
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-blue-700" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
