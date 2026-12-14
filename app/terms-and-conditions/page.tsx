import { LegalTemplate, legalMetadata } from "@/components/sections/LegalTemplate";

export const metadata = legalMetadata("terms-and-conditions");

export default function Page() {
  return <LegalTemplate slug="terms-and-conditions" />;
}
