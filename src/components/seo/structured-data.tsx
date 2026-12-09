import { company } from "@/data/company";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp";

/*
 * Dados estruturados da empresa (schema.org). Somente informações confirmadas:
 * endereço, horário e redes sociais entram quando forem confirmados.
 */
const StructuredData = () => {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: company.legalName,
    url: company.website.url,
    logo: `${company.website.url}/images/brand/logo-header.png`,
    ...(company.address
      ? { address: { "@type": "PostalAddress", streetAddress: company.address } }
      : {}),
    telephone: [`+${company.phone.href.replace("tel:+", "")}`, `+${WHATSAPP_NUMBER}`],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
};

export default StructuredData;
