export type ProductFaq = { q: string; a: string };

export const FAMILY_FAQS: Record<string, ProductFaq[]> = {
  "dtf-heat-transfers": [
    {
      q: "What is your minimum order quantity for DTF heat transfers?",
      a: "Our DTF line starts at a MOQ of just 50 pieces per design — the lowest entry point among all our transfer technologies. This makes DTF the natural choice for sample runs, small test orders and quick-turn reorders, while larger quantities remain fully supported.",
    },
    {
      q: "How long do sampling and bulk production take?",
      a: "Sampling typically takes 5–10 days after artwork is confirmed, and bulk production runs 10–25 days depending on order size and season. If you have a fixed launch date, send us the timeline with your inquiry and we will confirm feasibility within 24 hours.",
    },
    {
      q: "What heat press settings should we use on different fabrics?",
      a: "Recommended press settings are 160°C for 15 seconds on cotton, 150°C for 12 seconds on polyester, and 140°C for 10 seconds on nylon. We ship each order with a press-parameter sheet, and our team can advise on blended-fabric settings before production begins.",
    },
    {
      q: "How durable are DTF transfers in the wash?",
      a: "Under correct washing conditions — inside-out, mild detergent, cold water, no tumble drying on high heat — DTF transfers are engineered to hold up through roughly 30–50 home laundry cycles. We can share the wash-test protocol we run on each production batch so your QA team can replicate it.",
    },
    {
      q: "Which fabrics work best with DTF transfers?",
      a: "DTF adheres well to cotton, polyester, cotton-poly blends and most common garment fabrics, which is why it is our go-to process for mixed-fabric programs. For 100% polyester or sublimation-dyed performance fabrics we recommend our polyester-specific DTF variant to prevent dye migration.",
    },
  ],
  "pu-heat-transfers": [
    {
      q: "What is the MOQ for PU heat transfers?",
      a: "PU transfers typically run with a MOQ between 100 and 500 pieces depending on design size, number of colors and film type. If your program volume is fixed, include it in your inquiry and we will confirm the applicable MOQ tier within 24 hours.",
    },
    {
      q: "How fast can you deliver samples and bulk orders?",
      a: "Sampling takes 5–10 days and bulk production 10–25 days from artwork approval. PU tooling is straightforward, so repeat reorders on an existing design usually move faster than the standard bulk lead time.",
    },
    {
      q: "What press settings do you recommend for PU transfers?",
      a: "Apply at 160°C for 15 seconds on cotton, 150°C for 12 seconds on polyester, and 140°C for 10 seconds on nylon, with even pressure. Because PU films are thin, consistent pressure across the platen matters more than with thicker materials.",
    },
    {
      q: "How many washes can PU transfers survive?",
      a: "With proper laundering — inside-out, cold water, mild detergent, low-heat drying — PU transfers typically perform through 30–50 wash cycles. PU film is also highly stretchable, so it holds up well on stretch garments such as activewear and team uniforms.",
    },
    {
      q: "Why should we choose PU over other transfer technologies?",
      a: "PU gives thin, clean edges with excellent stretchability, making it the cost-effective choice for logos, names and numbers at volume. It is our recommended process for garment branding where a smooth, flat finish matters more than photographic detail — for that, DTF is the better fit.",
    },
  ],
  "glitter-heat-transfers": [
    {
      q: "What is the minimum order for glitter heat transfers?",
      a: "Glitter transfers generally run between a 100 and 500 piece MOQ, depending on the design coverage and glitter colors involved. Small launch batches and reorders are both workable — send us your quantity and we will confirm the tier within 24 hours.",
    },
    {
      q: "What are the lead times for sampling and production?",
      a: "Expect 5–10 days for sampling and 10–25 days for bulk production after artwork sign-off. Glitter cutting and weeding time scales with the number of colors, so multi-color designs sit at the higher end of both ranges.",
    },
    {
      q: "Which press settings work for glitter transfers?",
      a: "Press at 160°C for 15 seconds on cotton, 150°C for 12 seconds on polyester, and 140°C for 10 seconds on nylon. Glitter film benefits from firm, even pressure, and we include a parameter card with every shipment.",
    },
    {
      q: "How does glitter hold up after repeated washing?",
      a: "Washed correctly — inside-out, cold water, mild detergent, air dry or low heat — glitter transfers typically maintain their sparkle through 30–50 wash cycles. Avoid ironing directly over the glitter surface to keep the finish intact.",
    },
    {
      q: "What is glitter best suited for in a garment program?",
      a: "Glitter delivers a dense, sparkling surface that reads strongly on dark fabrics — ideal for cheerwear, dancewear, teamwear and fashion graphics. If you want a color-shifting rainbow effect rather than a fixed glitter color, our holographic glitter variant is the better match.",
    },
  ],
  "flock-heat-transfers": [
    {
      q: "What MOQ applies to flock heat transfers?",
      a: "Flock transfers typically run with a MOQ in the 100–500 piece range, depending on design size and the number of flock colors. Tell us your target quantity in the inquiry and we will confirm the exact MOQ tier within 24 hours.",
    },
    {
      q: "How long do sampling and bulk production take?",
      a: "Sampling runs 5–10 days and bulk production 10–25 days from artwork approval. Multi-color flock builds each color as a separate layer, so color count influences both timelines — we flag this in the quotation before you commit.",
    },
    {
      q: "What heat press settings should we use for flock?",
      a: "Apply at 160°C for 15 seconds on cotton, 150°C for 12 seconds on polyester, and 140°C for 10 seconds on nylon, with firm even pressure. Flock benefits from a second short press after cooling for maximum edge adhesion — full instructions ship with the order.",
    },
    {
      q: "How wash-durable is flock material?",
      a: "Under correct care — inside-out, cold wash, mild detergent, low-heat drying — flock transfers typically hold their velvety surface through 30–50 wash cycles. Washing inside-out also protects the raised nap from abrasion in the drum.",
    },
    {
      q: "When is flock the right choice for our garments?",
      a: "Flock gives a soft, velvety touch with a premium matte look and strong opacity on dark fabrics — a great fit for streetwear, fashion branding and upscale logo programs. If you need multiple flock colors in a single design, see our multi-color flock variant page.",
    },
  ],
};

export const VARIANT_FAQS: Record<string, ProductFaq[]> = {
  "dtf-universal": [
    {
      q: "How is Universal DTF different from fabric-specific DTF?",
      a: "Universal DTF uses an adhesive formulation that bonds across cotton, polyester and blends, so one artwork can run on mixed-fabric orders without switching films. For dedicated 100% polyester or pure-cotton programs, our fabric-specific variants give the best possible adhesion and hand feel.",
    },
    {
      q: "Can we start with a small run to test the market?",
      a: "Yes — Universal DTF starts at a MOQ of 50 pieces, the lowest across our technologies. With 5–10 day sampling and 10–25 day bulk lead times, it is well suited to drop testing and quick-turn replenishment.",
    },
    {
      q: "What wash performance can we expect on mixed-fabric orders?",
      a: "Washed inside-out in cold water with mild detergent, Universal DTF typically performs through 30–50 laundry cycles on all supported fabrics. We can provide wash-test data per fabric type before you scale the order.",
    },
  ],
  "dtf-pet-polyester": [
    {
      q: "How does this variant prevent dye migration on polyester?",
      a: "Polyester DTF uses an anti-sublimation formula engineered to stop sublimation-dyed polyester dyes from bleeding into the print, keeping colors sharp after pressing. This is the variant we specify for PET, performance fabrics and sportswear made from dyed polyester.",
    },
    {
      q: "What press settings apply to polyester fabrics?",
      a: "Press at 150°C for 12 seconds with even pressure — the lower temperature protects heat-sensitive polyester while still activating the anti-sublimation adhesive. Full parameter guidance is included with every order, and our team responds to technical questions within 24 hours.",
    },
    {
      q: "Is the MOQ different for polyester DTF?",
      a: "No — polyester DTF follows the same 50-piece MOQ as the rest of the DTF line. Sampling runs 5–10 days and bulk production 10–25 days, so performance-fabric programs can move on the same schedule as standard cotton orders.",
    },
  ],
  "dtf-cotton": [
    {
      q: "Why choose cotton-specific DTF over Universal DTF?",
      a: "The cotton variant uses an adhesive optimized for natural fibers, delivering stronger adhesion and a softer hand feel on 100% cotton and cotton-rich blends. If your program is dedicated cotton — such as basic tees or fleece — this variant gives the best finish; mixed-fabric programs are better on Universal DTF.",
    },
    {
      q: "What press settings do you recommend for cotton garments?",
      a: "Apply at 160°C for 15 seconds with firm, even pressure — cotton tolerates the higher temperature, which fully activates the cotton-optimized adhesive. A parameter sheet ships with every order so your production team can set up the press correctly.",
    },
    {
      q: "Can we order small test batches first?",
      a: "Yes, cotton DTF runs from a 50-piece MOQ with 5–10 day sampling and 10–25 day bulk lead times. Many buyers start with a small batch to validate hand feel and wash performance before committing to volume.",
    },
  ],
  "dtf-gold-silver": [
    {
      q: "How is Metallic DTF different from traditional foil application?",
      a: "Metallic DTF prints the gold or silver effect digitally, so there is no separate foil-stamping step — one press applies the full design. That makes it faster to produce and usually more cost-effective, especially on designs that mix metallic and standard colors.",
    },
    {
      q: "What is the MOQ and lead time for metallic designs?",
      a: "Metallic DTF follows the DTF line's 50-piece MOQ, so small metallic runs and add-ons to existing programs are practical. Sampling takes 5–10 days and bulk production 10–25 days from artwork approval.",
    },
    {
      q: "Does the metallic finish survive normal laundering?",
      a: "With correct care — inside-out, cold water, mild detergent, low-heat drying — the metallic layer typically holds its shine through 30–50 wash cycles. Advise end consumers not to iron directly over the metallic area, and share that care note on your garment labels.",
    },
  ],
  "pu-matte-glossy": [
    {
      q: "When should we pick matte versus glossy PU?",
      a: "Matte PU suits premium, understated branding and reads cleanly on tonal designs, while glossy PU delivers a brighter, higher-contrast finish that pops on sportswear and streetwear. Both share the same thin edges and stretchability — you can request both finishes as samples and compare on your own fabric.",
    },
    {
      q: "What MOQ applies to PU matte and glossy transfers?",
      a: "PU transfers typically run between 100 and 500 pieces MOQ depending on design size and finish. Send your quantity and artwork with the inquiry and we will confirm the tier and lead time within 24 hours.",
    },
    {
      q: "How durable is PU on stretch garments?",
      a: "PU film is highly stretchable, so it moves with the garment without cracking — a key reason it is used on activewear and fitted uniforms. Washed inside-out in cold water with mild detergent, it typically performs through 30–50 wash cycles.",
    },
  ],
  "glitter-holographic": [
    {
      q: "What makes holographic glitter different from standard glitter?",
      a: "Holographic glitter shifts color as the viewing angle changes, producing a rainbow sparkle effect that standard fixed-color glitter cannot match. It is our recommended finish for statement pieces, dancewear and limited-edition fashion drops.",
    },
    {
      q: "What is the MOQ and turnaround for holographic designs?",
      a: "Holographic glitter typically runs with a 100–500 piece MOQ depending on design coverage. Sampling takes 5–10 days and bulk production 10–25 days; because the effect is film-based rather than multi-layer cut, lead times stay close to standard glitter.",
    },
    {
      q: "How should holographic glitter be washed and pressed?",
      a: "Press at 160°C for 15 seconds on cotton or 150°C for 12 seconds on polyester, and wash inside-out in cold water with mild detergent. Under that care the color-shift effect typically stays vivid through 30–50 wash cycles.",
    },
  ],
  "flock-multi-color": [
    {
      q: "Can we combine multiple flock colors in one design?",
      a: "Yes — multi-color flock layers each color as a separate element within a single transfer, so one press applies the whole design. Color count affects both tooling time and pricing, so include a color-broken artwork with your inquiry for an accurate quotation.",
    },
    {
      q: "What MOQ and lead times apply to multi-color flock?",
      a: "Multi-color flock typically runs with a 100–500 piece MOQ depending on design size and color count. Sampling takes 5–10 days and bulk production 10–25 days; designs with more colors sit toward the upper end of both ranges.",
    },
    {
      q: "Does the velvety texture hold up on dark garments?",
      a: "Flock has strong opacity on dark fabrics, and the soft matte nap gives a premium look that resists fading. Washed inside-out in cold water with mild detergent, the texture typically holds through 30–50 wash cycles — advise end users to avoid high-heat drying to protect the nap.",
    },
  ],
};
