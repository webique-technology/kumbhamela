import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import ServiceDetailPage2 from "@/components/section/ServicesDetailPage2";
import flightTicket from "../../../../assets/images/flight-ticketing.jpg";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "FlightTicketing" });

  const keywordsString = t("meta.keywords");
  const keywordsArray = keywordsString
    ? keywordsString.split(",").map((k) => k.trim())
    : [];

  return buildPageMetadata({
    locale,
    pageSlug: "flight-ticketing",
    title: t("meta.title") || "Flight Ticketing",
    description:
      t("meta.description") ||
      "Book domestic & international flight tickets to Nashik, Mumbai, and Shirdi.",
    keywords: keywordsArray,
  });
}

const FlightTicketingPage = async ({ params }) => {
  const { locale } = await params;

  return (
    <ServiceDetailPage2
      locale={locale}
      namespace="FlightTicketing"
      image={flightTicket}
      statNum="BEST"
      badgeKey="whatWeProvide"
    />
  );
};

export default FlightTicketingPage;
