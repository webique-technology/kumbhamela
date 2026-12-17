import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import acNonAcBusesImg from "../../../../assets/images/ac-non-ac-bus.webp";
import ServiceDetailPage2 from "@/components/section/ServicesDetailPage2";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "AcNonAcBuses",
  });

  const keywordsString = t("meta.keywords");
  const keywordsArray = keywordsString
    ? keywordsString.split(",").map((k) => k.trim())
    : [];

  return buildPageMetadata({
    locale,
    pageSlug: "ac-non-ac-buses",
    title: t("meta.title") || "AC & Non-AC Buses Rental",
    description: t("meta.description") || "",
    keywords: keywordsArray,
  });
}

const AcNonAcBusesPage = async ({ params }) => {
  const { locale } = await params;
  return (
    <ServiceDetailPage2
      locale={locale}
      namespace="AcNonAcBuses"
      image={acNonAcBusesImg}
      statNum="56"
    />
  );
};

export default AcNonAcBusesPage;
