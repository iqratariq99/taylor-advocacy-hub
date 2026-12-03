import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/site";

const TITLE = "Medicare Audit Defense for Physicians | Samuel J. Taylor Law Offices";
const DESC =
  "Medicare RAC, TPE, and UPIC audit defense, overpayment appeals, payment suspensions, and revocations for physicians and medical groups. Free consultation. Call (213) 700-7146.";

export const Route = createFileRoute("/medicare-audit-defense")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
    ],
  }),
  component: MedicarePage,
});

function MedicarePage() {
  return (
    <LandingPage
      eyebrow="For Physicians & Medical Groups"
      title="Medicare Audit Defense for Physicians"
      question="Got a Medicare audit, records request, overpayment demand, payment suspension, or revocation letter?"
      items={[
        { title: "Medicare Audits", text: "RAC, TPE, UPIC, and other audits and records requests" },
        { title: "Overpayment Demands & Appeals", text: "Overpayment demands, redeterminations, and reconsiderations" },
        { title: "Payment Suspensions", text: "Medicare payment suspension matters" },
        { title: "Enrollment Revocations", text: "Revocation and preclusion matters" },
        { title: "Fraud Investigations", text: "OIG and other enforcement actions" },
        { title: "Medi-Cal Audits", text: "Medi-Cal and managed care plan audits" },
      ]}
      whoTitle="Practices Sam works with"
      who="Physician practices and medical groups, including primary care, internal medicine, pediatrics, OB/GYN, cardiology, multi-specialty groups, urgent care, and community clinics."
    />
  );
}
