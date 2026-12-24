import { permanentRedirect } from "next/navigation";

/**
 * The old single-page documentation now lives in the dedicated Veda Guide.
 * Keep /docs working forever by sending visitors to the new home of the guide.
 */
export default function DocsRedirectPage(): never {
  permanentRedirect("/guide");
}
