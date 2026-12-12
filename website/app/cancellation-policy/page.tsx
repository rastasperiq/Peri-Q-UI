import type { Metadata } from "next";
import Link from "next/link";
import { CircleX } from "lucide-react";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Cancellation Policy",
  description: "When and how a RastasperiQ order can be cancelled.",
  alternates: { canonical: "/cancellation-policy/" },
};

export default function CancellationPolicyPage() {
  return (
    <LegalPage
      title="Cancellation policy"
      href="/cancellation-policy/"
      icon={CircleX}
      intro="When you can cancel an order, when we may cancel it, and what happens to your payment."
    >
      <h2>1. Before you pay</h2>
      <p>
        You can change or leave your cart at any time before you complete the payment. Nothing is ordered
        and nothing is charged until the payment is confirmed.
      </p>

      <h2>2. Cancelling a paid order</h2>
      <ul>
        <li>
          Contact us as soon as possible by phone or WhatsApp, with your order number. You cannot yet
          cancel a paid order yourself in the app or on the website.
        </li>
        <li>
          While your order is still <strong>pending</strong> (we have not started preparing it):{" "}
          you can cancel for a full refund.
        </li>
        <li>
          Once your order is <strong>being prepared</strong>, the food is made to order and is perishable:{" "}
          we usually cannot cancel it. If we agree to a cancellation at this stage, we may refund only the items not yet prepared.
        </li>
      </ul>

      <h2>3. When we may cancel</h2>
      <p>We may cancel a paid order if, for example:</p>
      <ul>
        <li>an item sold out after you paid;</li>
        <li>we cannot deliver to your address or cannot reach you; or</li>
        <li>the store had to close unexpectedly.</li>
      </ul>
      <p>
        If we cancel your order, we tell you and refund the full amount to your card. See our{" "}
        <Link href="/refund-policy/">refund policy</Link>.
      </p>

      <h2>4. Orders that are not collected</h2>
      <p>
        For food safety, we keep an uncollected order for up to 2 hours after it is marked ready, and then
        dispose of it. Because the food was prepared for you, an uncollected order is not refunded. Contact
        us if you are running late and we will try to help.
      </p>
    </LegalPage>
  );
}
