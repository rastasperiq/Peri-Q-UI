import type { Metadata } from "next";
import Link from "next/link";
import { Info } from "lucide-react";
import { LegalPage } from "@/components/legal-page";
import { business } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Website Disclaimer",
  description:
    "The limits of the information on the RastasperiQ website and app: photos, prices, allergens, delivery estimates and links.",
  alternates: { canonical: "/disclaimer/" },
};

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Website disclaimer"
      href="/disclaimer/"
      icon={Info}
      intro="What you can, and cannot, rely on in the information shown on the RastasperiQ website and Android app."
    >
      <p>
        This website and app are operated by {business.legalName}, trading as {business.tradingName}.
        This disclaimer forms part of our <Link href="/terms-and-conditions/">terms and conditions</Link>.
        Nothing in it limits any right you have under the Consumer Protection Act or the Electronic
        Communications and Transactions Act that cannot legally be limited.
      </p>

      <h2>1. Menu photos and descriptions</h2>
      <p>
        Photos are for illustration. Portion sizes, garnishes, packaging and presentation may differ from
        what is shown. Descriptions are a guide to what each item contains.
      </p>

      <h2>2. Prices and availability</h2>
      <p>
        We work to keep prices and availability correct, but mistakes and changes can happen. The price
        that applies is the total shown at checkout immediately before you pay. If a price on the menu is
        clearly wrong, we are not bound by it, and checkout will show you the correct total before you pay.
      </p>

      <h2>3. Allergens and dietary needs</h2>
      <p>
        Our kitchen handles many ingredients, including common allergens, so we cannot guarantee that any
        item is free from a particular allergen or suitable for a specific diet. Do not rely only on the
        website or app if you have an allergy or medical dietary need: contact us before you order.
      </p>

      <h2>4. Delivery fees, times and distances</h2>
      <p>
        Delivery fees are based on the driving distance from our store to the address you enter, calculated
        by Google Maps at the time of your order. Preparation and delivery times are estimates, not
        guarantees, and can change with demand, traffic, weather and load-shedding. If we cannot calculate
        a distance, checkout will tell you and will not charge an estimated fee.
      </p>

      <h2>5. Opening hours and service availability</h2>
      <p>
        Opening hours shown on the site may change, for example on public holidays. We aim to keep the
        website and app available, but we do not guarantee that they will always work without interruption
        or errors.
      </p>

      <h2>6. Links to other websites</h2>
      <p>
        Our site links to services run by others, such as Yoco&rsquo;s payment page, Google Maps, WhatsApp,
        Google Play and social media. We do not control those services and are not responsible for their
        content or how they handle your information. Read their own terms and privacy policies.
      </p>

      <h2>7. Our content</h2>
      <p>
        The RastasperiQ name, logo, photos and text on this site belong to us or are used with permission.
        You may not copy or reuse them for commercial purposes without our written consent.
      </p>

      <h2>8. Our responsibility</h2>
      <p>
        The information on this site is provided for general information about our food and ordering
        service. To the extent the law allows, we are not responsible for loss caused by relying on
        information on the site that was out of date or clearly mistaken. This does not limit our
        responsibility for gross negligence, for unsafe goods under section 61 of the Consumer Protection
        Act, or anything else the law does not allow us to limit.
      </p>
    </LegalPage>
  );
}
