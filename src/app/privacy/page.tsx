import { privacyMetadata } from "@/metadata";
import { Privacy } from "@/modules/Privacy/Privacy";

export const metadata = privacyMetadata;

export default function Page() {
  return <Privacy />;
}
