/**
 * South Asian place-value scale names, indexed the same way `groupsLowToHigh` indexes its
 * groups: index 0 (the units group) has no scale word of its own, index 1 is "Thousand", index 2
 * "Lakh", index 3 "Crore", and so on. Capped at "Kharab" (10^11) — large enough for any real
 * invoice or payout amount this library is meant for; `assembleWords` throws a clear error rather
 * than guess past this table (and JS's own safe-integer range runs out around here too).
 */
export const SOUTH_ASIAN_SCALE_NAMES = ["", "Thousand", "Lakh", "Crore", "Arab", "Kharab"] as const;
