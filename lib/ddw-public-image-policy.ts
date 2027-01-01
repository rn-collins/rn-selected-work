// Scope: direct delivery on the current deployment only. Originals remain in source history and old deployments.
// These exact originals were omitted from the public photo selection or superseded by face-free crops.
const omittedPhotoIds = [
  "D1-P-0066",
  "D1-P-0071",
  "D1-P-0072",
  "D1-P-0087",
  "D1-P-0135",
  "D1-P-0200",
  "D1-P-0203",
  "D1-P-0209",
  "D1-P-0217",
  "D1-P-0233",
  "D1-P-0234",
  "D1-P-0239",
  "D1-P-0244",
  "D1-P-0252",
  "D1-P-0256",
  "D1-P-0280",
  "D1-P-0310",
  "D1-P-0400",
  "D1-P-0435",
  "D1-P-0444",
  "D1-P-0460",
  "D1-P-0462",
  "D1-P-0466",
  "D1-P-0467",
  "D1-P-0471",
  "D1-P-0474",
  "D1-P-0507",
  "D1-P-0510",
  "D1-P-0533",
  "D1-P-0553",
  "D1-P-0562",
  "D1-P-0585",
  "D1-P-0595",
  "D1-P-0622",
  "D1-P-0628",
  "D1-P-0631",
  "D1-P-0644",
  "D1-P-0650",
  "D2-P-0138",
  "D2-P-0150",
  "D2-P-0156",
  "D2-P-0168",
  "D2-P-0359",
  "D2-P-0368",
];
const base = "/field-kits/ddw-2026";
const withheld = new Set([
  ...omittedPhotoIds.flatMap(id => [`${base}/${id}.webp`, `${base}/t/${id}.webp`]),
  "/work/ddw-2026/biodesign-warehouse.jpg",
  "/work/ddw-2026/eline-laauwen-glass-brace.jpg",
]);

export function isWithheldDdwPath(pathname: string): boolean {
  // Match normalized path spellings; do not broaden to unrelated assets.
  try { return withheld.has(decodeURIComponent(pathname).replace(/\/+/g, "/").replace(/\/$/, "")); }
  catch { return false; }
}

export function isWithheldDdwRequest(requestUrl: string): boolean {
  const request = new URL(requestUrl);
  if (isWithheldDdwPath(request.pathname)) return true;
  if (request.pathname !== "/_next/image") return false;
  // The optimizer accepts a URL query parameter. Inspect relative and same-site absolute paths.
  for (const raw of request.searchParams.getAll("url")) {
    try {
      const image = new URL(raw, request.origin);
      if ((image.origin === request.origin || image.hostname === "rn-selected-work.vercel.app")
        && isWithheldDdwPath(image.pathname)) return true;
    } catch { /* Invalid optimizer sources are rejected by Next itself. */ }
  }
  return false;
}
