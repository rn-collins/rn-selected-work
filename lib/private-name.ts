// RN's rule: the site says "RN Collins", never her legal name (scripts/check-names.mjs uses the same test).
export const PRIVATE_NAME = /rayven|nikkita/i;
export const showable = (text: string) => !PRIVATE_NAME.test(text);
