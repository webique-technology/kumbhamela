import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import ServiceDetailPage2 from "@/components/section/ServicesDetailPage2";
import travleBus from "../../../../assets/images/luxury-urbania.jpg";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "TravellerAndBus" });

  const keywordsString = t("meta.keywords");
  const keywordsArray = keywordsString
    ? keywordsString.split(",").map((k) => k.trim())
    : [];

  return buildPageMetadata({
    locale,
    pageSlug: "traveller-bus-rental",
    title: t("meta.title") || "Tempo Traveller, Bus & Luxury Urbania Rental",
    description:
      t("meta.description") ||
      "Rent flagship Force Luxury Urbania, Tempo Travellers, and mini buses in Nashik.",
    keywords: keywordsArray,
  });
}

const TravellerAndBusPage = async ({ params }) => {
  const { locale } = await params;

  return (
    <ServiceDetailPage2
      locale={locale}
      namespace="TravellerAndBus"
      image={travleBus}
      statNum="URBANIA"
      badgeKey="availableVehicles"
    />
  );
};

export default TravellerAndBusPage;
