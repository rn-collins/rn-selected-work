// RN's rule: the site says "RN Collins", never her legal name. An email address kept in a Vercel env var can still
// contain it, so any address that does is never shown or put on the card (scripts/check-names.mjs uses the same test).
export const PRIVATE_NAME = /rayven|nikkita/i;
export const showable = (email: string) => !PRIVATE_NAME.test(email);
