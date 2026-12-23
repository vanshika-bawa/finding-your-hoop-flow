import { LegalPage, LegalSection, OwnerAddress, OwnerContact } from "@/components/LegalPage";
import { LEGAL } from "@/lib/legal";

export default function Impressum() {
  return (
    <LegalPage title="Impressum">
      <LegalSection heading="Angaben gemäß § 5 DDG / Legal notice">
        <OwnerAddress />
      </LegalSection>

      <LegalSection heading="Kontakt / Contact">
        <OwnerContact />
      </LegalSection>

      {LEGAL.vatId && (
        <LegalSection heading="Umsatzsteuer-ID / VAT ID">
          <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: {LEGAL.vatId}</p>
        </LegalSection>
      )}

      {LEGAL.businessId && (
        <LegalSection heading="Wirtschafts-ID / Business ID">
          <p>Wirtschafts-Identifikationsnummer gemäß § 139c AO: {LEGAL.businessId}</p>
        </LegalSection>
      )}
    </LegalPage>
  );
}
