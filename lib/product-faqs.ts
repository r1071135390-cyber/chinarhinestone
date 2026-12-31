/**
 * Merged FAQ dataset for /heat-transfers/* product pages.
 *
 * Content lives in three partial files split by technology group
 * (written from v2.ts facts, B2B buyer copy). This module merges them
 * and resolves the FAQ list for a page slug:
 *  - Family pages ("rhinestone-heat-transfers") → the 5 family FAQs.
 *  - Variant pages ("rhinestone-iron-on") → first 3 family FAQs
 *    (shared sourcing questions) + the variant's own FAQs.
 */
import {
  FAMILY_FAQS as rhinestoneFamily,
  VARIANT_FAQS as rhinestoneVariant,
  type ProductFaq,
} from "./faqs/part-rhinestone";
import {
  FAMILY_FAQS as siliconeFamily,
  VARIANT_FAQS as siliconeVariant,
} from "./faqs/part-silicone";
import {
  FAMILY_FAQS as dtfFamily,
  VARIANT_FAQS as dtfVariant,
} from "./faqs/part-dtf";

export type { ProductFaq };

export const FAMILY_FAQS: Record<string, ProductFaq[]> = {
  ...rhinestoneFamily,
  ...siliconeFamily,
  ...dtfFamily,
};

export const VARIANT_FAQS: Record<string, ProductFaq[]> = {
  ...rhinestoneVariant,
  ...siliconeVariant,
  ...dtfVariant,
};

/** Variant slug → its family page slug (keys must match lib/v2.ts). */
const FAMILY_OF_VARIANT: Record<string, string> = {
  "rhinestone-china-grade-a": "rhinestone-heat-transfers",
  "rhinestone-china-grade-b": "rhinestone-heat-transfers",
  "rhinestone-custom-designs": "rhinestone-heat-transfers",
  "rhinestone-multi-color": "rhinestone-heat-transfers",
  "rhinestone-iron-on": "rhinestone-heat-transfers",
  "rhinestone-hot-fix": "rhinestone-heat-transfers",
  "silicone-3d-thick": "silicone-heat-transfers",
  "silicone-3d-density": "silicone-heat-transfers",
  "silicone-thin-flat": "silicone-heat-transfers",
  "silicone-multi-color": "silicone-heat-transfers",
  "silicone-gradient": "silicone-heat-transfers",
  "silicone-metallic-look": "silicone-heat-transfers",
  "reflective-silver-grey": "reflective-heat-transfers",
  "reflective-rainbow": "reflective-heat-transfers",
  "reflective-multi-color": "reflective-heat-transfers",
  "reflective-high-gloss": "reflective-heat-transfers",
  "dtf-universal": "dtf-heat-transfers",
  "dtf-pet-polyester": "dtf-heat-transfers",
  "dtf-cotton": "dtf-heat-transfers",
  "dtf-gold-silver": "dtf-heat-transfers",
  "specialty-hot-stamping-gold": "specialty-heat-transfers",
  "specialty-hot-stamping-silver": "specialty-heat-transfers",
  "specialty-laser-hologram": "specialty-heat-transfers",
  "specialty-glow-dark": "specialty-heat-transfers",
  "specialty-thermochromic": "specialty-heat-transfers",
  "pu-matte-glossy": "pu-heat-transfers",
  "glitter-holographic": "glitter-heat-transfers",
  "flock-multi-color": "flock-heat-transfers",
};

/** FAQs for a technology page slug; undefined when no FAQ copy exists yet. */
export function getProductFaqs(slug: string): ProductFaq[] | undefined {
  const family = FAMILY_FAQS[slug];
  if (family) return family;
  const variant = VARIANT_FAQS[slug];
  const familySlug = FAMILY_OF_VARIANT[slug];
  if (variant && familySlug && FAMILY_FAQS[familySlug]) {
    return [...FAMILY_FAQS[familySlug].slice(0, 3), ...variant];
  }
  return variant;
}
