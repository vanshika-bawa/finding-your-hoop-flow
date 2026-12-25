import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LegalLink, LegalPage, LegalSection, OwnerAddress, OwnerContact } from "@/components/LegalPage";
import { studioMailto } from "@/lib/booking";
import { berlinTime, sendWithdrawal, withdrawalStatement } from "@/lib/withdrawal";

const PAGE_ADDRESS = "https://findingyourflow.de/#/withdraw";

const WithdrawalForm = () => {
  const [withdrawal, setWithdrawal] = useState({ name: "", email: "", order: "New Year offer, 4 hula hoop classes" });
  const [status, setStatus] = useState<"editing" | "sending" | "sent" | "failed">("editing");
  const [sentAt, setSentAt] = useState("");

  const update = (e: React.ChangeEvent<HTMLInputElement>) =>
    setWithdrawal((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const now = berlinTime();
    setSentAt(now);
    setStatus("sending");
    try {
      await sendWithdrawal(withdrawal, now);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="rounded-md border border-primary/40 p-5 space-y-2 text-foreground">
        <p className="font-semibold">Widerruf eingegangen / Withdrawal received</p>
        <p>{withdrawalStatement(withdrawal)}</p>
        <p>{sentAt}</p>
        <p className="text-muted-foreground">A copy is on its way to {withdrawal.email}.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-foreground">
      <div>
        <Label htmlFor="withdraw-name">Name</Label>
        <Input id="withdraw-name" name="name" value={withdrawal.name} onChange={update} autoComplete="name" required className="mt-1.5" />
      </div>
      <div>
        <Label htmlFor="withdraw-email">E-Mail für die Eingangsbestätigung / Email for the confirmation</Label>
        <Input id="withdraw-email" name="email" type="email" value={withdrawal.email} onChange={update} autoComplete="email" required className="mt-1.5" />
      </div>
      <div>
        <Label htmlFor="withdraw-order">Vertrag / What you ordered</Label>
        <Input id="withdraw-order" name="order" value={withdrawal.order} onChange={update} required className="mt-1.5" />
      </div>
      <Button type="submit" variant="flow" size="lg" className="w-full h-auto py-3 whitespace-normal" disabled={status === "sending"}>
        Widerruf bestätigen / Confirm withdrawal
      </Button>
      {status === "failed" && (
        <p role="alert" className="text-sm">
          This could not be sent. Please{" "}
          <LegalLink href={studioMailto("Widerruf / Withdrawal", [withdrawalStatement(withdrawal), "", `Email: ${withdrawal.email}`])}>
            send it by email
          </LegalLink>{" "}
          instead. That counts just the same.
        </p>
      )}
    </form>
  );
};

/** Withdrawal function (§ 356a BGB) and the statutory model instruction for services. */
export default function Withdraw() {
  return (
    <LegalPage title="Vertrag widerrufen / Withdraw from contract">
      <LegalSection heading="Online widerrufen / Withdraw online">
        <WithdrawalForm />
      </LegalSection>

      <LegalSection heading="Right of withdrawal">
        <p>You have the right to withdraw from this contract within 14 days without giving any reason.</p>
        <p>The withdrawal period will expire after 14 days from the day of the conclusion of the contract.</p>
        <p>To exercise the right of withdrawal, you must inform us</p>
        <OwnerAddress />
        <OwnerContact />
        <p>
          of your decision to withdraw from this contract by an unequivocal statement (e.g. a letter sent by post or
          email). You may use the model withdrawal form below, but it is not obligatory.
        </p>
        <p>
          You can also exercise your right of withdrawal online at <LegalLink href={PAGE_ADDRESS}>{PAGE_ADDRESS}</LegalLink>.
          If you use this online function, we will send you without undue delay an acknowledgement of receipt on a durable
          medium (e.g. by email), including its content and the date and time of its submission.
        </p>
        <p>
          To meet the withdrawal deadline, it is sufficient for you to send your communication concerning your exercise of
          the right of withdrawal before the withdrawal period has expired.
        </p>
      </LegalSection>

      <LegalSection heading="Effects of withdrawal">
        <p>
          If you withdraw from this contract, we shall reimburse to you all payments received from you, without undue delay
          and in any event not later than 14 days from the day on which we are informed about your decision to withdraw from
          this contract. We will carry out such reimbursement using the same means of payment as you used for the initial
          transaction, unless you have expressly agreed otherwise; in any event, you will not incur any fees as a result of
          such reimbursement.
        </p>
        <p>
          If you requested to begin the performance of services during the withdrawal period, you shall pay us an amount
          which is in proportion to what has been provided until you have communicated to us your withdrawal from this
          contract, in comparison with the full coverage of the contract.
        </p>
      </LegalSection>

      <section lang="de" className="space-y-8">
        <LegalSection heading="Widerrufsrecht">
          <p>Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen.</p>
          <p>Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag des Vertragsabschlusses.</p>
          <p>Um Ihr Widerrufsrecht auszuüben, müssen Sie uns</p>
          <OwnerAddress />
          <OwnerContact />
          <p>
            mittels einer eindeutigen Erklärung (z. B. ein mit der Post versandter Brief oder eine E-Mail) über Ihren
            Entschluss, diesen Vertrag zu widerrufen, informieren. Sie können dafür das unten stehende
            Muster-Widerrufsformular verwenden, das jedoch nicht vorgeschrieben ist.
          </p>
          <p>
            Sie können Ihr Widerrufsrecht auch online unter <LegalLink href={PAGE_ADDRESS}>{PAGE_ADDRESS}</LegalLink> ausüben.
            Wenn Sie diese Online-Funktion nutzen, übermitteln wir Ihnen unverzüglich auf einem dauerhaften Datenträger
            (z. B. per E-Mail) eine Eingangsbestätigung mit dem Inhalt der Widerrufserklärung sowie dem Datum und der
            Uhrzeit ihres Eingangs.
          </p>
          <p>
            Zur Wahrung der Widerrufsfrist reicht es aus, dass Sie die Mitteilung über die Ausübung des Widerrufsrechts vor
            Ablauf der Widerrufsfrist absenden.
          </p>
        </LegalSection>

        <LegalSection heading="Folgen des Widerrufs">
          <p>
            Wenn Sie diesen Vertrag widerrufen, haben wir Ihnen alle Zahlungen, die wir von Ihnen erhalten haben,
            unverzüglich und spätestens binnen vierzehn Tagen ab dem Tag zurückzuzahlen, an dem die Mitteilung über Ihren
            Widerruf dieses Vertrags bei uns eingegangen ist. Für diese Rückzahlung verwenden wir dasselbe Zahlungsmittel,
            das Sie bei der ursprünglichen Transaktion eingesetzt haben, es sei denn, mit Ihnen wurde ausdrücklich etwas
            anderes vereinbart; in keinem Fall werden Ihnen wegen dieser Rückzahlung Entgelte berechnet.
          </p>
          <p>
            Haben Sie verlangt, dass die Dienstleistungen während der Widerrufsfrist beginnen sollen, so haben Sie uns einen
            angemessenen Betrag zu zahlen, der dem Anteil der bis zu dem Zeitpunkt, zu dem Sie uns von der Ausübung des
            Widerrufsrechts hinsichtlich dieses Vertrags unterrichten, bereits erbrachten Dienstleistungen im Vergleich zum
            Gesamtumfang der im Vertrag vorgesehenen Dienstleistungen entspricht.
          </p>
        </LegalSection>
      </section>

      <LegalSection heading="Muster-Widerrufsformular / Model withdrawal form">
        <p>(Complete and return this form only if you wish to withdraw from the contract.)</p>
        <p>An / To:</p>
        <OwnerAddress />
        <OwnerContact />
        <ul className="list-disc pl-5 space-y-1">
          <li>Hiermit widerrufe ich den von mir abgeschlossenen Vertrag über die Erbringung der folgenden Dienstleistung / I hereby give notice that I withdraw from my contract for the provision of the following service:</li>
          <li>Bestellt am / Ordered on:</li>
          <li>Name:</li>
          <li>Anschrift / Address:</li>
          <li>Unterschrift (nur bei Mitteilung auf Papier) / Signature (only if on paper):</li>
          <li>Datum / Date:</li>
        </ul>
      </LegalSection>
    </LegalPage>
  );
}
