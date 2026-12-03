import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/site";

const TITLE = "Medi-Cal Dental Audit Defense | Samuel J. Taylor Law Offices";
const DESC =
  "Medi-Cal Dental, DentaQuest, and Liberty Dental audit and overpayment defense for California dentists. Free consultation. Call or text (213) 700-7146.";

export const Route = createFileRoute("/dental-audit-defense")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
    ],
  }),
  component: DentalPage,
});

function DentalPage() {
  return (
    <LandingPage
      eyebrow="For Dentists · California"
      title="Medi-Cal Dental Audit Defense for Dentists"
      question="Got a Medi-Cal Dental, DentaQuest, or Liberty Dental audit, overpayment demand, or payment hold letter?"
      items={[
        { title: "Medi-Cal Dental Audits", text: "Medi-Cal Dental (Denti-Cal) audits and record reviews" },
        { title: "Dental Plan Audits", text: "DentaQuest, Liberty Dental, and other managed care plan audits" },
        { title: "Overpayment Demands", text: "Repayment and recoupment demands" },
        { title: "Payment Suspensions", text: "Payment holds and suspension matters" },
        { title: "Enrollment Revocations", text: "Revocation and preclusion matters" },
        { title: "Credentialing", text: "Medi-Cal and payer enrollment for dental practices" },
      ]}
      whoTitle="Dental practices Sam works with"
      who="Pediatric dentists, general dentists, and group practices and DSOs with Medi-Cal patients."
    />
  );
}
