import { vcardResponse } from "../../lib/vcard";

// The vCard (lib/vcard.ts): RN Collins, the site URL and the account links. No email.
export const dynamic = "force-dynamic";
export function GET() {
  return vcardResponse();
}
