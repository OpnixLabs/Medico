import { contactMetadata } from "@/metadata";
import { Contact } from "@/modules/Contact/Contact";

export const metadata = contactMetadata;

export default function Page() {
  return <Contact />;
}
