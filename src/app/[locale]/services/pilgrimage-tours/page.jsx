import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import pilgrimageImg from "../../../../assets/images/about-hero-1.png";
import ServiceDetailPage2 from "@/components/section/ServicesDetailPage2";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "PilgrimageTours" });

  const keywordsString = t("meta.keywords");
  const keywordsArray = keywordsString
    ? keywordsString.split(",").map((k) => k.trim())
    : [];

  return buildPageMetadata({
    locale,
    pageSlug: "pilgrimage-tours",
    title: t("meta.title") || "Pilgrimage Tours",
    description: t("meta.description") || "",
    keywords: keywordsArray,
  });
}

const PilgrimageToursPage = async ({ params }) => {
  const { locale } = await params;
  return (
    <ServiceDetailPage2
      locale={locale}
      namespace="PilgrimageTours"
      image={pilgrimageImg}
      statNum="YATRA"
    />
  );
};

export default PilgrimageToursPage;