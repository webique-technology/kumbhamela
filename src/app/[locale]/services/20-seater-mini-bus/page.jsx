import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import twentySeaterMiniBusImg from "../../../../assets/images/20-seater-mini-bus.jpg";
import ServiceDetailPage2 from "@/components/section/ServicesDetailPage2";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "TwentySeaterMiniBus",
  });

  const keywordsString = t("meta.keywords");
  const keywordsArray = keywordsString
    ? keywordsString.split(",").map((k) => k.trim())
    : [];

  return buildPageMetadata({
    locale,
    pageSlug: "20-seater-mini-bus",
    title: t("meta.title") || "20 Seater Mini Bus Rental",
    description: t("meta.description") || "",
    keywords: keywordsArray,
  });
}

const TwentySeaterMiniBusPage = async ({ params }) => {
  const { locale } = await params;
  return (
    <ServiceDetailPage2
      locale={locale}
      namespace="TwentySeaterMiniBus"
      image={twentySeaterMiniBusImg}
      statNum="20+1"
    />
  );
};

export default TwentySeaterMiniBusPage;