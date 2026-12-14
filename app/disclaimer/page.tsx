import { LegalTemplate, legalMetadata } from "@/components/sections/LegalTemplate";

export const metadata = legalMetadata("disclaimer");

export default function Page() {
  return <LegalTemplate slug="disclaimer" />;
}
