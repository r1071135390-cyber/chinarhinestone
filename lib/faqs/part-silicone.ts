/**
 * FAQ data — Silicone / Reflective / Specialty product lines.
 *
 * Keys are the exact page slugs from TECHNOLOGIES in lib/v2.ts:
 *  - Family pages:  silicone-heat-transfers, reflective-heat-transfers, specialty-heat-transfers
 *  - Variant pages: silicone-*, reflective-*, specialty-* (15 SKUs)
 *
 * Compliance rules (enforced on review):
 *  - No unit prices, payment terms, or free-sample promises.
 *  - No certification numbers or certified-standard claims.
 *  - No hot-peel / cold-peel terminology.
 *  - Wash durability stated only as a 30–50 wash baseline under correct wash
 *    conditions, never as a guaranteed count.
 */

export type ProductFaq = { q: string; a: string };

export const FAMILY_FAQS: Record<string, ProductFaq[]> = {
  "silicone-heat-transfers": [
    {
      q: "What is the minimum order quantity for custom silicone heat transfers?",
      a: "MOQ is 100–500 pieces depending on design complexity. Simple single-color logos sit at the lower end, while multi-color or gradient builds require the higher end because of extra tooling and layering steps. Send your artwork for a firm MOQ — we reply to every inquiry within 24 hours.",
    },
    {
      q: "How long do sampling and bulk production take?",
      a: "Pre-production samples take 5–10 days after artwork approval. Once the sample is confirmed, bulk production runs 10–25 days depending on quantity and design complexity. For first-time orders we recommend planning 2–3 weeks from artwork sign-off to shipment.",
    },
    {
      q: "What heat press settings should I use to apply silicone transfers?",
      a: "Recommended starting points: 160°C for 15 seconds on cotton, 150°C for 12 seconds on polyester, and 140°C for 10 seconds on nylon, with firm, even pressure. Always confirm settings on a test garment first — we include tested parameters with every approved sample.",
    },
    {
      q: "How durable are silicone transfers in washing?",
      a: "Under correct wash conditions — cold to 40°C, inside-out, mild detergent, no bleach — expect a 30–50 wash baseline before visible wear. Silicone's elasticity resists cracking far better than rigid plastisol prints. Tumble-dry low or hang-dry to maximize lifespan.",
    },
    {
      q: "What thickness options are available in your silicone line?",
      a: "The line covers four tiers: thin/flat for subtle branding, standard at 0.3–0.5mm, 3D thick at 0.8–1.2mm, and high-density (HD) at 1.5–2.5mm. Thicker builds deliver a bolder raised effect at higher material usage. Tell us your design and fabric and we will recommend the right tier.",
    },
  ],

  "reflective-heat-transfers": [
    {
      q: "What is the MOQ for custom reflective heat transfers?",
      a: "MOQ runs 100–500 pieces depending on design complexity — simple silver-grey logos at the lower end, multi-color or rainbow reflective at the higher end. Send your artwork and target quantity for a confirmed MOQ. We respond to every inquiry within 24 hours.",
    },
    {
      q: "What are the sampling and production lead times?",
      a: "Samples are ready in 5–10 days after we receive approved artwork. Bulk production takes 10–25 days based on order size and pattern complexity. For seasonal safety-wear programs we suggest booking production slots early ahead of peak demand.",
    },
    {
      q: "How do I apply reflective transfers — what press settings?",
      a: "Press at 160°C for 15 seconds on cotton, 150°C for 12 seconds on polyester, or 140°C for 10 seconds on nylon, with firm, even pressure. Reflective film is sensitive to overheating, so staying within these windows protects reflectivity. Confirm on a test garment before bulk application.",
    },
    {
      q: "How many washes can reflective transfers survive?",
      a: "Under correct wash conditions — cold to 40°C, inside-out, mild detergent, no bleach — our reflective transfers hold a 30–50 wash baseline with retained retro-reflective performance. Industrial laundering shortens this, so we recommend validating a garment-care cycle during sampling for uniform programs.",
    },
    {
      q: "Which reflective variant should I choose for my product?",
      a: "Silver-grey is the standard for safety and workwear; multi-color reflective keeps daytime brand colors while adding nighttime visibility; rainbow reflective suits fashion and streetwear statement pieces; high-gloss silver delivers maximum brightness for running and outdoor gear. All four share the same application process.",
    },
  ],

  "specialty-heat-transfers": [
    {
      q: "What is the MOQ for specialty transfers like foil, hologram or thermochromic?",
      a: "MOQ runs 100–500 pieces depending on the effect and design complexity. Foil and hologram designs usually sit at the lower end, while thermochromic and glow-in-the-dark involve specialty inks that push toward the higher end. Share your design for an exact MOQ — we reply within 24 hours.",
    },
    {
      q: "How long does sampling and bulk production take for specialty effects?",
      a: "Sampling takes 5–10 days because specialty effects often need extra formulation trials. Bulk production runs 10–25 days after sample approval, with thermochromic and glow effects typically toward the longer end. Plan roughly one extra week versus standard transfers for first-time specialty programs.",
    },
    {
      q: "What press settings work for specialty transfers?",
      a: "Start from 160°C for 15 seconds on cotton, 150°C for 12 seconds on polyester, and 140°C for 10 seconds on nylon. Thermochromic designs need the lower end of the range so the color-change chemistry is not damaged. A tested spec sheet ships with every sample.",
    },
    {
      q: "How durable are specialty effects in washing?",
      a: "Under correct wash conditions — cold to 40°C, inside-out, no bleach — expect a 30–50 wash baseline. Foil and hologram finishes are more abrasion-sensitive than silicone or PU, so inside-out washing matters most for these variants. Glow-in-the-dark pigments keep recharging through the garment's life.",
    },
    {
      q: "Which specialty effect fits my collection?",
      a: "Gold and silver hot-stamping suit premium and limited-edition branding; laser hologram targets streetwear and gaming drops; glow-in-the-dark works for kids wear and safety markings; thermochromic adds interactive color change for novelty and sportswear. Effects can be combined with different base films on request.",
    },
  ],
};

export const VARIANT_FAQS: Record<string, ProductFaq[]> = {
  /* ── Silicone variants (6 SKUs) ─────────────────────── */
  "silicone-3d-thick": [
    {
      q: "How thick is 3D Thick Silicone compared to standard?",
      a: "3D Thick Silicone runs 0.8–1.2mm, roughly twice the 0.3–0.5mm standard tier. The result is a clearly visible raised edge that still stays soft to the touch. It sits between standard silicone and HD (1.5–2.5mm) in both visual impact and material usage.",
    },
    {
      q: "What designs suit 3D Thick Silicone best?",
      a: "Bold logos, chest badges, cap fronts and team lettering where the raise must read from a distance. Fine detail under roughly 1mm line width is better served by standard silicone. We review your artwork and flag any lines that would lose crispness at this thickness.",
    },
    {
      q: "What is the MOQ and lead time for 3D Thick Silicone?",
      a: "MOQ is 100–500 pieces depending on artwork complexity, and the extra press passes of thicker builds can push bulk runs toward the 25-day end. Sampling takes 5–10 days. Send your artwork for a firm quote — we reply within 24 hours.",
    },
  ],

  "silicone-3d-density": [
    {
      q: "How thick is HD 3D Silicone?",
      a: "HD 3D Silicone is our thickest option at 1.5–2.5mm, producing the most dramatic raised effect and a substantial hand feel — the look seen on premium athletic wear and luxury streetwear labels. Expect higher material usage than the 0.8–1.2mm 3D tier.",
    },
    {
      q: "Is HD 3D Silicone suitable for stretch fabrics?",
      a: "Yes — the silicone base keeps its elasticity, so it performs on the jersey and stretch panels used in athletic wear. Placement in high-movement zones such as shoulders should be reviewed during sampling. We test-stretch every sample before bulk approval.",
    },
    {
      q: "What are MOQ and lead times for HD 3D Silicone?",
      a: "MOQ starts at 100–500 pieces depending on design size and complexity. Sampling runs 5–10 days and bulk production 10–25 days, with HD builds typically in the upper half of that window due to layering time.",
    },
  ],

  "silicone-thin-flat": [
    {
      q: "What is the difference between Thin Flat Silicone and standard silicone?",
      a: "Thin Flat Silicone is our thinnest tier with a smooth, non-raised surface, while standard silicone sits at 0.3–0.5mm with a subtle raise. Choose thin/flat when you want the silicone hand feel and durability without a visible profile — for example inner-neck labels or minimalist chest marks.",
    },
    {
      q: "Does thin flat silicone still stretch and wash well?",
      a: "Yes — the silicone base keeps full elasticity, and under correct wash conditions (cold to 40°C, inside-out) you can expect a 30–50 wash baseline. The thin profile also reduces edge-lift risk on stretch fabrics.",
    },
    {
      q: "What MOQ applies to thin flat silicone transfers?",
      a: "MOQ is 100–500 pieces depending on design complexity, with flat single-color designs usually at the lower end. Sampling takes 5–10 days and bulk production 10–25 days. Inquire with your artwork and we respond within 24 hours.",
    },
  ],

  "silicone-multi-color": [
    {
      q: "How many colors can one silicone transfer hold?",
      a: "Multi-color silicone transfers layer separate silicone colors in a single transfer, covering most logo, character and mascot palettes. Each added color increases tooling complexity, which affects MOQ (100–500 pieces) and lead time. We confirm color-count feasibility from your vector artwork.",
    },
    {
      q: "Can multi-color silicone match my brand colors?",
      a: "We color-match against your Pantone references during sampling, with the 5–10 day sample window covering one adjustment round. Silicone pigments achieve strong coverage on most brand colors; highly fluorescent shades are reviewed case by case.",
    },
    {
      q: "Does multi-color layering affect wash durability?",
      a: "No — the layers cure as one bonded piece, and under correct wash conditions (cold to 40°C, inside-out, no bleach) the 30–50 wash baseline holds. Layer adhesion is checked as part of sample testing before bulk runs.",
    },
  ],

  "silicone-gradient": [
    {
      q: "What thicknesses can gradient silicone be made in?",
      a: "Gradient is a color treatment, not a thickness tier — it can be produced at standard (0.3–0.5mm), 3D thick (0.8–1.2mm) or HD (1.5–2.5mm). Pairing gradient color with a 3D raise is popular for limited drops and collaborations. Thickness affects cost and hand feel, not the ombre effect.",
    },
    {
      q: "How smooth is the color transition in gradient silicone?",
      a: "The transition blends gradually within a single logo, producing a continuous ombre that flat-color silicone cannot achieve. Transition smoothness improves with design size — larger areas blend more gradually. The gradient is validated on the physical sample before bulk.",
    },
    {
      q: "What are MOQ and lead times for gradient silicone?",
      a: "MOQ runs 100–500 pieces depending on design complexity, with gradient tinting adding a step versus solid-color silicone. Sampling takes 5–10 days and bulk production 10–25 days.",
    },
  ],

  "silicone-metallic-look": [
    {
      q: "Does metallic-look silicone keep the soft silicone hand feel?",
      a: "Yes — the metallic effect is an in-silicone finish rather than a surface foil layer, so the transfer keeps the soft, elastic hand of the silicone base and stretches with the fabric. That makes it suitable for stretch garment panels where foil would crack.",
    },
    {
      q: "Which metallic colors are available?",
      a: "Gold, silver and copper tones are standard, and custom metallic colors can be matched during the 5–10 day sampling window. Provide a Pantone or physical reference and we confirm feasibility before sampling, including opacity at your design size.",
    },
    {
      q: "How durable is the metallic finish in washing?",
      a: "Under correct wash conditions (cold to 40°C, inside-out, no bleach), expect the 30–50 wash baseline. Because the metallic effect is embedded in the silicone rather than applied as a foil layer, it resists abrasion better than hot-stamping finishes. Turn garments inside-out for longest life.",
    },
  ],

  /* ── Reflective variants (4 SKUs) ───────────────────── */
  "reflective-silver-grey": [
    {
      q: "Is silver-grey reflective suitable for workwear and safety programs?",
      a: "Yes — silver-grey is the standard reflective color for workwear, safety apparel and high-visibility garments, with strong retro-reflective return in low light. For regulated hi-vis programs, evaluate a pre-production sample against your garment specification before bulk. We support laundering-cycle validation during sampling.",
    },
    {
      q: "What MOQ and lead time apply for silver-grey reflective transfers?",
      a: "MOQ is 100–500 pieces depending on design complexity — simple logos and strip text sit at the lower end. Sampling takes 5–10 days and bulk production 10–25 days. Inquiries are answered within 24 hours with a firm quote.",
    },
    {
      q: "How should silver-grey reflective transfers be washed?",
      a: "Under correct wash conditions — cold to 40°C, inside-out, mild detergent, no bleach — expect a 30–50 wash baseline with retained reflectivity. Avoid aggressive industrial cycles unless the program was sampled and validated for them.",
    },
  ],

  "reflective-rainbow": [
    {
      q: "What makes rainbow reflective different from silver reflective?",
      a: "Rainbow reflective shifts through multiple colors as the viewing or light angle changes, while silver-grey returns a white glow. It is chosen for fashion, streetwear and statement pieces rather than regulated safety use. The effect is strongest under direct light such as headlights or camera flash.",
    },
    {
      q: "Can rainbow reflective be combined with brand colors?",
      a: "Yes — the rainbow layer works under your logo shapes, and daytime-printed elements can be combined in the same transfer. Sampling within the 5–10 day window shows exactly how the artwork reads in daylight and under flash. Multi-element designs affect MOQ (100–500 pieces).",
    },
    {
      q: "What wash durability does rainbow reflective offer?",
      a: "Under correct wash conditions (cold to 40°C, inside-out, no bleach), the 30–50 wash baseline applies. The prismatic layer is more abrasion-sensitive than silver-grey, so inside-out washing and low-heat drying matter most for this variant.",
    },
  ],

  "reflective-multi-color": [
    {
      q: "Does multi-color reflective keep its daytime color?",
      a: "Yes — logos and graphics retain their daytime colors while gaining retro-reflective visibility at night, which is why it suits sportswear, workwear and teamwear where brand color must stay visible. The colored reflective effect is built into the film layers, not printed on top.",
    },
    {
      q: "How many reflective colors can one transfer carry?",
      a: "Multiple colored reflective zones can be combined in a single transfer; the practical count depends on artwork complexity and affects MOQ (100–500 pieces) and lead time. Send your vector artwork and we confirm the layout within 24 hours, with 5–10 days of sampling to validate color separation.",
    },
    {
      q: "What are the press settings for multi-color reflective?",
      a: "Start from 160°C for 15 seconds on cotton, 150°C for 12 seconds on polyester, or 140°C for 10 seconds on nylon, with firm, even pressure. Overheating dulls the reflective layer, so stay within the window for your fabric. Tested settings are included with every approved sample.",
    },
  ],

  "reflective-high-gloss": [
    {
      q: "How bright is high-gloss reflective compared to standard silver-grey?",
      a: "High-gloss reflective delivers our maximum brightness with a smoother, more premium surface finish than standard silver-grey. It targets performance sportswear, running apparel and outdoor gear where visibility and a clean look both matter. Side-by-side samples make the brightness difference easy to judge.",
    },
    {
      q: "Is the high-gloss surface durable in wash?",
      a: "Under correct wash conditions — cold to 40°C, inside-out, no bleach — expect the 30–50 wash baseline. The gloss layer benefits from gentle cycles and low-heat drying. We recommend a garment-care label review for retail programs.",
    },
    {
      q: "What MOQ and lead time apply?",
      a: "MOQ is 100–500 pieces depending on design complexity. Sampling takes 5–10 days and bulk production 10–25 days. Contact us with artwork and target quantity — we reply within 24 hours.",
    },
  ],

  /* ── Specialty variants (5 SKUs) ────────────────────── */
  "specialty-hot-stamping-gold": [
    {
      q: "What does gold hot-stamping look like on garments?",
      a: "Gold hot-stamping produces a bright, mirror-like metallic gold finish that reads as premium branding on luxury apparel, fashion collections and limited-edition programs. The foil forms a thin metallic layer over your logo shapes. Sampling shows the exact tone and brightness before bulk.",
    },
    {
      q: "Is gold foil as durable as silicone transfers?",
      a: "Foil finishes are more abrasion-sensitive than silicone, so under correct wash conditions (cold to 40°C, inside-out, no bleach) expect a 30–50 wash baseline with careful garment handling. Placing foil marks away from high-friction zones and washing inside-out extends life.",
    },
    {
      q: "What MOQ and lead time apply for gold hot-stamping?",
      a: "MOQ runs 100–500 pieces depending on design complexity. Sampling takes 5–10 days and bulk production 10–25 days, with foil programs usually sitting mid-window. Inquiries receive a reply within 24 hours.",
    },
  ],

  "specialty-hot-stamping-silver": [
    {
      q: "Where does silver hot-stamping fit best?",
      a: "The bright, mirror-like silver finish suits streetwear, sportswear and techwear collections that want a sporty, modern metallic accent. It reads especially sharply on dark garment bases. Sampling in 5–10 days confirms the tone against your actual fabric color.",
    },
    {
      q: "How should silver foil transfers be washed?",
      a: "Follow the correct wash baseline — cold to 40°C, inside-out, mild detergent, no bleach — for a 30–50 wash expectation. Foil is more sensitive to abrasion than silicone or PU, so care labels matter. Avoid high-heat tumble drying.",
    },
    {
      q: "What are MOQ and lead times for silver hot-stamping transfers?",
      a: "MOQ is 100–500 pieces depending on artwork complexity. Sampling runs 5–10 days and bulk production 10–25 days. We confirm MOQ and timing within 24 hours of receiving your inquiry.",
    },
  ],

  "specialty-laser-hologram": [
    {
      q: "What effect does laser hologram create?",
      a: "Laser hologram transfers show a rainbow diffraction effect that shifts with viewing angle — a futuristic, tech-inspired finish for streetwear, gaming apparel and limited-edition drops. The effect is most dramatic under direct light and camera flash. Sampling previews the exact diffraction pattern on your artwork.",
    },
    {
      q: "Can hologram patterns be customized to my brand?",
      a: "Yes — diffraction patterns can be selected and your logo shapes cut into the holographic layer, with combinations validated during the 5–10 day sampling window. Pattern choice affects tooling and MOQ (100–500 pieces). We confirm feasibility from vector artwork within 24 hours.",
    },
    {
      q: "How durable is the hologram layer in washing?",
      a: "Under correct wash conditions (cold to 40°C, inside-out, no bleach), expect the 30–50 wash baseline. The diffraction surface is abrasion-sensitive, so inside-out washing and avoiding high-heat drying protect the effect longest.",
    },
  ],

  "specialty-glow-dark": [
    {
      q: "How does glow-in-the-dark transfer work?",
      a: "The photoluminescent layer charges under normal light and re-emits a visible glow in darkness, recharging repeatedly through the garment's life. It suits safety markings, novelty apparel and kids wear. Glow brightness depends on pigment loading, which we demonstrate in the physical sample.",
    },
    {
      q: "What glow duration should I expect?",
      a: "After a light charge the glow is brightest in the first minutes and fades over a longer dim tail; exact duration depends on pigment density and design area. Charged samples are provided during the 5–10 day sampling window so you can judge the effect directly. Higher pigment loading affects MOQ (100–500 pieces) and material usage.",
    },
    {
      q: "Is glow-in-the-dark suitable and washable for kids wear?",
      a: "Yes — the glow layer sits within the transfer film and the surface stays smooth, making it a common choice for children's garments. Under correct wash conditions (cold to 40°C, inside-out, no bleach), the 30–50 wash baseline applies. Review a pre-production sample to confirm hand feel.",
    },
  ],

  "specialty-thermochromic": [
    {
      q: "How does thermochromic color change work?",
      a: "Thermochromic inks shift color with temperature and reverse when the garment cools, creating an interactive effect for novelty apparel, kids wear and sportswear heat mapping. The activation temperature is chosen during formulation. Sampling within 5–10 days demonstrates the transition range on your design.",
    },
    {
      q: "What press settings apply for thermochromic transfers?",
      a: "Use the lower end of the range — 140°C for 10 seconds on nylon or 150°C for 12 seconds on polyester — so the color-change chemistry is not degraded. Higher-temperature cotton settings must be validated during sampling. A tested spec sheet ships with every sample.",
    },
    {
      q: "How durable is the thermochromic effect?",
      a: "Under correct wash conditions (cold to 40°C, inside-out, no bleach), expect a 30–50 wash baseline. Thermochromic chemistry is the most sensitive specialty effect, so hot wash cycles and high-heat drying should be avoided. MOQ runs 100–500 pieces depending on design complexity.",
    },
  ],
};
