import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import airportPickupImg from "../../../../assets/images/aiport-transfer.webp";
import ServiceDetailPage2 from "@/components/section/ServicesDetailPage2";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "AirportPickup" });

  const keywordsString = t("meta.keywords");
  const keywordsArray = keywordsString
    ? keywordsString.split(",").map((k) => k.trim())
    : [];

  return buildPageMetadata({
    locale,
    pageSlug: "airport-pickup",
    title: t("meta.title") || "Airport Pickup Service",
    description: t("meta.description") || "",
    keywords: keywordsArray,
  });
}

const AirportPickupPage = async ({ params }) => {
  const { locale } = await params;
  return (
    <ServiceDetailPage2
      locale={locale}
      namespace="AirportPickup"
      image={airportPickupImg}
      statNum="PICKUP"
    />
  );
};

export default AirportPickupPage;