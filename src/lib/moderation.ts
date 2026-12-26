import { Listing } from "./types";

/**
 * Moderation configuration.
 * Set AUTO_PUBLISH_CLEAN_ADS = false to force ALL new ads into "pending" review.
 */
export const MODERATION_CONFIG = {
  AUTO_PUBLISH_CLEAN_ADS: true,
  AD_EXPIRY_DAYS: 30,
  FLAGGED_WORDS: [
    "advance payment",
    "pay first",
    "lottery",
    "crypto",
    "investment guaranteed",
    "double money",
    "loan instant",
    "casino",
    "betting",
    "escort",
    "adult",
    "free iphone",
    "click here",
    "telegram channel",
    "whatsapp group link",
  ],
};

export interface ModerationCheckResult {
  status: "approved" | "pending";
  note?: string;
}

export function evaluateListingModeration(
  candidate: { title: string; description: string; phone: string },
  existingListings: Listing[]
): ModerationCheckResult {
  if (!MODERATION_CONFIG.AUTO_PUBLISH_CLEAN_ADS) {
    return { status: "pending", note: "Manual review enabled by config" };
  }

  const haystack = `${candidate.title} ${candidate.description}`.toLowerCase();
  const matchedWord = MODERATION_CONFIG.FLAGGED_WORDS.find((w) =>
    haystack.includes(w.toLowerCase())
  );
  if (matchedWord) {
    return {
      status: "pending",
      note: `Flagged keyword detected: "${matchedWord}"`,
    };
  }

  const normPhone = candidate.phone.replace(/\D/g, "").slice(-10);
  const normTitle = candidate.title.trim().toLowerCase();
  const duplicate = existingListings.find(
    (l) =>
      l.status !== "rejected" &&
      l.phone.replace(/\D/g, "").slice(-10) === normPhone &&
      l.title.trim().toLowerCase() === normTitle
  );
  if (duplicate) {
    return {
      status: "pending",
      note: "Possible duplicate (same phone & title)",
    };
  }

  return { status: "approved" };
}
