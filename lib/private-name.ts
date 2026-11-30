// RN's rule: the site says "RN Collins", never her legal name. An email address kept in a Vercel env var can still
// contain it, so any address that does is never shown or put on the card (scripts/check-names.mjs uses the same test).
// One exception, RN's own choice (Nov 28, 2026: "I need a fourth email" with her legal name in it): the general
// address she saves in RN_GENERAL_EMAIL is shown as it is. The address itself never goes in git.
export const PRIVATE_NAME = /rayven|nikkita/i;
const general = () => (process.env.RN_GENERAL_EMAIL ?? "").trim().toLowerCase();
export const showable = (email: string) => !PRIVATE_NAME.test(email) || (!!general() && email.trim().toLowerCase() === general());
