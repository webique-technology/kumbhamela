import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import ServiceDetailPage2 from "@/components/section/ServicesDetailPage2";
import visaService from "../../../../assets/images/visa-service.webp";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "VisaServices" });

  const keywordsString = t("meta.keywords");
  const keywordsArray = keywordsString
    ? keywordsString.split(",").map((k) => k.trim())
    : [];

  return buildPageMetadata({
    locale,
    pageSlug: "visa-services",
    title: t("meta.title") || "Visa Services",
    description:
      t("meta.description") ||
      "Expert tourist visa processing and NRI travel assistance services in Nashik.",
    keywords: keywordsArray,
  });
}

const VisaServicesPage = async ({ params }) => {
  const { locale } = await params;

  return (
    <ServiceDetailPage2
      locale={locale}
      namespace="VisaServices"
      image={visaService}
      statNum="PASSPORT"
      badgeKey="guidanceFor"
    />
  );
};

export default VisaServicesPage;
