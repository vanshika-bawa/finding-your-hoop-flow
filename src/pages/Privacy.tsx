import { LegalLink, LegalPage, LegalSection, OwnerAddress, OwnerContact } from "@/components/LegalPage";

export default function Privacy() {
  return (
    <LegalPage title="Datenschutz / Privacy policy">
      <LegalSection heading="Who is responsible">
        <OwnerAddress />
        <OwnerContact />
      </LegalSection>

      <LegalSection heading="Visiting this website">
        <p>
          This website is hosted on GitHub Pages, a service of GitHub, Inc., USA. When you open a page, GitHub logs and
          stores your IP address for security purposes. This is needed to show you the website and keep it safe. The
          legal basis is our legitimate interest in a working and secure website (Art. 6(1)(f) GDPR). Your data may be
          processed in the USA. Details are in the{" "}
          <LegalLink href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub privacy statement</LegalLink>.
        </p>
        <p>This website uses no analytics and no advertising, and sets no cookies of its own. Fonts are loaded from this website.</p>
      </LegalSection>

      <LegalSection heading="Class requests and messages">
        <p>
          The class request and contact forms on this website don't store anything. They open your own email app with your text filled in, and
          nothing is sent until you press send. When you write to us, we use your name, your email address and what you
          tell us to answer you and to organise your class. The legal basis is Art. 6(1)(b) GDPR (steps before a contract
          and the contract itself), or our legitimate interest in answering you (Art. 6(1)(f) GDPR). Our email is hosted
          by Hostinger.
        </p>
        <p>
          If you join a class, we add you to our class list in the studio software Magicline. If you book through Urban
          Sports Club or Wellhub, their own privacy policies apply to your booking there.
        </p>
      </LegalSection>

      <LegalSection heading="Paying with PayPal">
        <p>
          The button on the order page is a link to PayPal (Europe) S.à r.l. et Cie, S.C.A., Luxembourg. PayPal receives
          data only once you open the link, and is itself responsible for the data you enter there. After your payment,
          PayPal tells us your name, your email address, what you paid for and the amount. We use this to send your
          voucher, organise your classes and keep our accounts (Art. 6(1)(b) and (c) GDPR). See the{" "}
          <LegalLink href="https://www.paypal.com/de/legalhub/paypal/privacy-full">PayPal privacy statement</LegalLink>.
        </p>
      </LegalSection>

      <LegalSection heading="Withdrawing from a contract">
        <p>
          The withdrawal form sends your name, your email address, your order and the time to the form service FormSubmit
          (formsubmit.co), which emails them to us and sends you a copy. FormSubmit says it keeps submissions for 30 days,
          and may process them outside the EU. We need this data to handle your withdrawal (Art. 6(1)(b) and (c) GDPR).
          You can also withdraw by email or post instead.
        </p>
      </LegalSection>

      <LegalSection heading="Private sessions with Calendly">
        <p>
          The buttons for private sessions are links to Calendly, LLC, USA. Calendly receives data only once you open the
          link. What you enter there, such as your name, email address and appointment, is used to arrange your session
          (Art. 6(1)(b) GDPR) and may be processed in the USA. See the{" "}
          <LegalLink href="https://calendly.com/legal/privacy-notice">Calendly privacy notice</LegalLink>.
        </p>
      </LegalSection>

      <LegalSection heading="Instagram videos">
        <p>
          Videos from Instagram (Meta Platforms Ireland Ltd.) load only after you click "Load videos". Instagram then
          receives data such as your IP address, may set cookies, and may process your data in the USA. The legal basis is
          your consent (Art. 6(1)(a) GDPR, § 25(1) TDDDG). The choice isn't saved: reload the page and the videos are off
          again, which withdraws your consent for the future. See the{" "}
          <LegalLink href="https://privacycenter.instagram.com/policy">Instagram privacy policy</LegalLink>.
        </p>
      </LegalSection>

      <LegalSection heading="How long we keep your data">
        <p>
          We delete messages and booking data when they are no longer needed. Invoices and business records are kept for as
          long as German tax and commercial law requires (Art. 6(1)(c) GDPR).
        </p>
      </LegalSection>

      <LegalSection heading="Your rights">
        <p>
          You can ask for access to your data, and for its correction, deletion, restriction or transfer. You can object to
          processing that is based on our legitimate interest, and withdraw consent at any time for the future. An email
          is enough. You don't have to give us any data, but we can't book a class without a way to contact you.
        </p>
        <p>
          You can also complain to a data protection authority. In Berlin this is the{" "}
          <LegalLink href="https://www.datenschutz-berlin.de">Berliner Beauftragte für Datenschutz und Informationsfreiheit</LegalLink>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
