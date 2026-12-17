import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import corporateEventsImg from "../../../../assets/images/corporate-transport.jpg";
import ServiceDetailPage2 from "@/components/section/ServicesDetailPage2";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "CorporateEvents" });

  const keywordsString = t("meta.keywords");
  const keywordsArray = keywordsString
    ? keywordsString.split(",").map((k) => k.trim())
    : [];

  return buildPageMetadata({
    locale,
    pageSlug: "corporate-events",
    title: t("meta.title") || "Corporate Events Transportation",
    description: t("meta.description") || "",
    keywords: keywordsArray,
  });
}

const CorporateEventsPage = async ({ params }) => {
  const { locale } = await params;
  return (
    <ServiceDetailPage2
      locale={locale}
      namespace="CorporateEvents"
      image={corporateEventsImg}
      statNum="MICE"
    />
  );
};

export default CorporateEventsPage;