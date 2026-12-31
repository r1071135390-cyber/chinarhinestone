/**
 * FAQ data — rhinestone group (partial file for the merged FAQ set).
 *
 * Keys must match the TECHNOLOGIES slugs in lib/v2.ts exactly:
 *  - FAMILY_FAQS: family overview pages (5 entries each)
 *  - VARIANT_FAQS: rhinestone variant pages (2-3 entries each)
 */

export type ProductFaq = { q: string; a: string };

export const FAMILY_FAQS: Record<string, ProductFaq[]> = {
  "rhinestone-heat-transfers": [
    {
      q: "What is your minimum order quantity for custom rhinestone transfers?",
      a: "Our MOQ starts at 100 pieces for simple single-color designs and goes up to around 500 pieces for larger multi-color layouts, depending on design complexity and stone size range. If you are testing a new program, we can quote a pilot run at the low end of that range. Send us your artwork and we will confirm the exact MOQ within 24 hours.",
    },
    {
      q: "Which stone sizes (SS sizes) are available?",
      a: "We stock SS6 (2.0mm), SS10 (2.7mm), SS16 (3.8mm), SS20 (4.6mm), SS30 (6.3mm) and SS34 (7.0mm). The larger the SS number, the larger the stone diameter. Most logo programs use SS10 and SS16 for lettering, with SS20 or above for accent stones.",
    },
    {
      q: "What are the correct heat-press settings for applying rhinestone transfers?",
      a: "Use 160°C for 15 seconds on cotton, 150°C for 12 seconds on polyester and 140°C for 10 seconds on nylon, with medium-firm pressure. Application parameters are included with every order. Always test on a fabric swatch from your actual production roll before running the full batch.",
    },
    {
      q: "How long do rhinestone transfers last in the wash?",
      a: "Under correct washing conditions — cold water, mild detergent, garment turned inside out — our transfers hold up for a baseline of 30-50 washes. Avoid bleach, high-heat tumble drying and dry cleaning, which are the main causes of stone loss. Care instructions are included with every order.",
    },
    {
      q: "What are your sampling and production lead times?",
      a: "Sampling takes 5-10 days after artwork approval, and bulk production takes 10-25 days depending on order volume and design complexity. We reply to all inquiries within 24 hours, so you can move quickly from quote to sample. Expedited schedules can be discussed for repeating programs.",
    },
  ],

  "3d-raised-heat-transfers": [
    {
      q: "What is included in the 3D & Raised family?",
      a: "This family covers every dimensional transfer technique we produce: standard silicone, thick silicone, high-density compounds, gradient silicone and PU foam. Typical thickness ranges from 0.3mm up to 2.5mm, so you can choose by visual impact, hand feel and budget. Each technique has its own product page with detailed specifications.",
    },
    {
      q: "What is the MOQ for 3D or raised-effect transfers?",
      a: "MOQ is typically 100-500 pieces depending on the technique, mold complexity and number of colors in your design. High-density silicone with multi-level molds sits at the upper end, while single-color PU foam sits at the lower end. Send your artwork and we will confirm the MOQ and quotation within 24 hours.",
    },
    {
      q: "How do I choose between silicone, PU foam and high-density compounds?",
      a: "Choose silicone for a soft, stretchable hand feel with excellent recovery; PU foam for lightweight raised logos at economical cost; high-density compounds when you need pronounced multi-level 3D depth. Thickness spans 0.3-2.5mm across the family. Our team can recommend the right material based on your fabric type and design artwork.",
    },
    {
      q: "What heat-press settings should I use for raised transfers?",
      a: "As a starting point: 160°C for 15 seconds on cotton, 150°C for 12 seconds on polyester and 140°C for 10 seconds on nylon. Thicker builds may need a second pressing cycle, which we specify in the application sheet included with your sample. Always run a test press on your actual garment fabric first.",
    },
    {
      q: "What are the lead times for sampling and bulk production?",
      a: "Sampling takes 5-10 days including mold or tooling preparation, and bulk production takes 10-25 days after sample approval. Complex multi-level 3D designs sit toward the upper end of both ranges. We confirm exact timelines with your quotation, and our team replies to inquiries within 24 hours.",
    },
  ],

  "luminous-heat-transfers": [
    {
      q: "How does the glow-in-the-dark effect work?",
      a: "Our luminous transfers use photo-luminescent pigment that charges under daylight or UV light and re-emits a visible glow for hours in darkness. Glow intensity depends on charge time and pigment density in the design. A few minutes of daylight exposure is enough for a strong after-dark effect.",
    },
    {
      q: "What is the MOQ for luminous transfers?",
      a: "MOQ is 100-500 pieces depending on design size, color count and whether the luminous pigment is combined with standard inks. Simple single-color glow logos start at the low end, while multi-color designs with glow accents sit at the higher end. Share your artwork and we will confirm within 24 hours.",
    },
    {
      q: "Which colors can be combined with the glow effect?",
      a: "The photoluminescent layer reads pale in daylight and glows green in darkness. It can be printed alongside our standard ink colors, so your design looks normal by day and glows at night. Two-tone layouts — daytime artwork plus glow accents — are the most popular configuration for novelty and kidswear programs.",
    },
    {
      q: "What are the application settings and wash durability?",
      a: "Press at 160°C for 15 seconds on cotton, 150°C for 12 seconds on polyester or 140°C for 10 seconds on nylon. Under correct washing conditions — cold water, inside out, mild detergent — expect a baseline of 30-50 washes while retaining both adhesion and glow performance. Include our care instructions with your garments for best results.",
    },
    {
      q: "What are the sampling and production lead times?",
      a: "Sampling takes 5-10 days after we receive your artwork, and bulk production takes 10-25 days depending on volume. Glow-pigment formulations are stocked for regular production, so lead times are comparable to our standard transfer lines. We respond to every inquiry within 24 hours with a quote and timeline.",
    },
  ],
};

export const VARIANT_FAQS: Record<string, ProductFaq[]> = {
  "rhinestone-china-grade-a": [
    {
      q: "What is the difference between A-grade and B-grade stones?",
      a: "A-grade stones offer better clarity, more consistent cutting and higher surface polish, making them the right choice for sportswear, teamwear and mid-tier fashion programs where the logo is a visible selling point. B-grade stones deliver bright sparkle at a lower cost but with slightly more variation between stones. Both grades apply with the same heat-press parameters.",
    },
    {
      q: "Which stone sizes work best for A-grade rhinestone transfers?",
      a: "We produce A-grade transfers in SS6 (2.0mm), SS10 (2.7mm), SS16 (3.8mm), SS20 (4.6mm), SS30 (6.3mm) and SS34 (7.0mm). SS10 and SS16 are the most common for lettering and mascot outlines because they balance detail with sparkle. Larger stones such as SS30 add impact in accent positions.",
    },
    {
      q: "What is the MOQ for A-grade rhinestone programs?",
      a: "MOQ is 100-500 pieces depending on design complexity and stone size mix. Sportswear and teamwear programs with repeating logos usually sit at the lower end since the artwork is reused across orders. Send your design for a confirmed MOQ and quotation — we reply to inquiries within 24 hours.",
    },
  ],

  "rhinestone-china-grade-b": [
    {
      q: "When should I choose B-grade rhinestones?",
      a: "B-grade stones are the budget-friendly option for kids wear, promotional apparel and high-volume programs where lowest cost per unit matters more than stone-to-stone perfection. They still deliver bright sparkle and color, and they apply with the same parameters as A-grade. For premium retail programs we recommend our A-grade line instead.",
    },
    {
      q: "What is the MOQ for B-grade transfers?",
      a: "MOQ starts at 100 pieces for simple designs and extends toward 500 pieces for larger multi-color layouts. Because B-grade targets high-volume programs, the per-unit economics improve further at higher quantities. Send us your artwork and target quantity for a quotation within 24 hours.",
    },
    {
      q: "Do B-grade stones wash as well as A-grade?",
      a: "Under correct washing conditions — cold water, mild detergent, garments turned inside out — B-grade transfers meet the same 30-50 wash baseline as our other rhinestone lines. The main difference versus A-grade is optical consistency, not durability. Following the included care instructions is the biggest factor in stone retention.",
    },
  ],

  "rhinestone-custom-designs": [
    {
      q: "What kinds of custom designs can you produce?",
      a: "We produce custom rhinestone transfers in hearts, stars, animals, letters, numbers, logos and any bespoke motif from your artwork. Our free online design tool lets you preview the layout before ordering, backed by a 32-color stone library. Vector files such as AI, EPS or PDF give the sharpest stone placement.",
    },
    {
      q: "How does the sampling process work for a custom motif?",
      a: "Send your artwork and we return a digital layout proof for approval, followed by a physical sample in 5-10 days. Once you approve the sample, bulk production takes 10-25 days depending on quantity. MOQ for custom motifs is typically 100-500 pieces based on design complexity.",
    },
    {
      q: "Can I mix stone sizes within one custom design?",
      a: "Yes — combining SS10 (2.7mm) and SS16 (3.8mm) for lettering with SS20 (4.6mm) or larger accent stones is a common approach that adds depth to a motif. Our layout team handles mixed-size placement automatically. SS6 (2.0mm) is our smallest stock size, reserved for fine detail work.",
    },
  ],

  "rhinestone-multi-color": [
    {
      q: "How many colors can one rhinestone design contain?",
      a: "Up to 32 colors per design from our universal stone library, with each stone color placed on its own layer during production. This makes multi-color mascots, character art and vibrant decorative layouts possible. Send your artwork and we will provide a color breakdown with your quotation.",
    },
    {
      q: "Does multi-color affect MOQ or lead time?",
      a: "MOQ stays in the 100-500 piece range, but designs with many stone colors sit toward the upper end because production involves more placement templates. Sampling takes 5-10 days and bulk production 10-25 days, with complex color layouts toward the longer end of both ranges. We confirm the exact schedule with your quote, and we reply to inquiries within 24 hours.",
    },
    {
      q: "Which stone sizes are used in multi-color layouts?",
      a: "Multi-color designs commonly combine SS10 (2.7mm) and SS16 (3.8mm) for detail areas with SS20 (4.6mm) and SS30 (6.3mm) for high-impact accents. All sizes come from the same stone library, so colors stay consistent across sizes. Remember that the larger the SS number, the larger the stone.",
    },
  ],

  "rhinestone-iron-on": [
    {
      q: "Can I apply iron-on rhinestone transfers with a household iron?",
      a: "Yes. Iron-on transfers use glue-backed stones sized SS6-SS20 and can be applied at home with a household iron at 165°C for 15 seconds under firm, even pressure. A heat press gives more consistent results for production runs. We recommend a protective cloth between the iron and the transfer.",
    },
    {
      q: "Which stone sizes work with iron-on application?",
      a: "Iron-on application suits stones from SS6 (2.0mm) up to SS20 (4.6mm). Larger stones such as SS30 (6.3mm) and SS34 (7.0mm) carry more weight and need the stronger, more even pressure of a professional heat press or hot-fix equipment. We flag any size concerns when reviewing your artwork.",
    },
    {
      q: "What is the MOQ and lead time for iron-on designs?",
      a: "MOQ is 100-500 pieces depending on the design, and every order ships pre-cut with application instructions. Sampling takes 5-10 days and bulk production 10-25 days after artwork approval. Send your inquiry for a confirmed quotation and schedule within 24 hours.",
    },
  ],

  "rhinestone-hot-fix": [
    {
      q: "What is the difference between hot-fix rolls and iron-on transfers?",
      a: "Hot-fix rhinestones come pre-spaced on rolls with a pre-coated hot-melt adhesive behind each stone, designed for automated hot-fix applicator machines in high-volume production. Standard iron-on transfers use a transfer film with glue-backed stones and apply with a heat press or household iron. Choose hot-fix when you are setting stones by machine at volume.",
    },
    {
      q: "What equipment do I need to apply hot-fix rhinestones?",
      a: "You need a professional hot-fix applicator (setting machine) that heats each stone and activates its pre-coated hot-melt adhesive. Household irons are not suitable for roll-format hot-fix production because temperature and pressure control are not consistent enough. Application guidance for your machine model and fabric is provided with your order.",
    },
    {
      q: "What is the MOQ for hot-fix rhinestone rolls?",
      a: "MOQ is 100-500 pieces depending on stone size and spacing density. SS10 (2.7mm) and SS16 (3.8mm) are the most common sizes for machine setting. Contact us with your machine type and stone size for a confirmed quotation within 24 hours.",
    },
  ],
};
