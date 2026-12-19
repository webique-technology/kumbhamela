import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import ServiceDetailPage2 from "@/components/section/ServicesDetailPage2";
import luxuryMarraige from "../../../../assets/images/luxury-car-marriage.jpg";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "LuxuryCarWeddingCorporate",
  });

  const keywordsString = t("meta.keywords");
  const keywordsArray = keywordsString
    ? keywordsString.split(",").map((k) => k.trim())
    : [];

  return buildPageMetadata({
    locale,
    pageSlug: "luxury-car-wedding-corporate",
    title: t("meta.title") || "Luxury Car Hire",
    description:
      t("meta.description") ||
      "Rent premium luxury cars for weddings, corporate events, and executive travel in Nashik.",
    keywords: keywordsArray,
  });
}

const LuxuryCarMarriageCorporatePage = async ({ params }) => {
  const { locale } = await params;

  return (
    <ServiceDetailPage2
      locale={locale}
      namespace="LuxuryCarWeddingCorporate"
      image={luxuryMarraige}
      statNum="VVIP"
      badgeKey="suitableFor"
    />
  );
};

export default LuxuryCarMarriageCorporatePage;