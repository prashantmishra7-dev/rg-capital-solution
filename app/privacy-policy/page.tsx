import { LegalTemplate, legalMetadata } from "@/components/sections/LegalTemplate";

export const metadata = legalMetadata("privacy-policy");

export default function Page() {
  return <LegalTemplate slug="privacy-policy" />;
}
