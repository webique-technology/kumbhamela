import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import corporateCarImg from "../../../../assets/images/corporate-transport.jpg";
import ServiceDetailPage2 from "@/components/section/ServicesDetailPage2";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "CorporateCarRental" });

  const keywordsString = t("meta.keywords");
  const keywordsArray = keywordsString
    ? keywordsString.split(",").map((k) => k.trim())
    : [];

  return buildPageMetadata({
    locale,
    pageSlug: "corporate-car-rental",
    title: t("meta.title") || "Corporate Car Rental",
    description: t("meta.description") || "",
    keywords: keywordsArray,
  });
}

const CorporateCarRentalPage = async ({ params }) => {
  const { locale } = await params;
  return (
    <ServiceDetailPage2
      locale={locale}
      namespace="CorporateCarRental"
      image={corporateCarImg}
      statNum="B2B"
    />
  );
};

export default CorporateCarRentalPage;