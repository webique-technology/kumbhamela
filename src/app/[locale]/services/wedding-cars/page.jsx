import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import weddingCarImg from "../../../../assets/images/wedding-cars.jpg";
import ServiceDetailPage2 from "@/components/section/ServicesDetailPage2";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "WeddingCars" });

  const keywordsString = t("meta.keywords");
  const keywordsArray = keywordsString
    ? keywordsString.split(",").map((k) => k.trim())
    : [];

  return buildPageMetadata({
    locale,
    pageSlug: "wedding-cars",
    title: t("meta.title") || "Wedding Cars",
    description: t("meta.description") || "",
    keywords: keywordsArray,
  });
}

const WeddingCarsPage = async ({ params }) => {
  const { locale } = await params;
  return (
    <ServiceDetailPage2
      locale={locale}
      namespace="WeddingCars"
      image={weddingCarImg}
      statNum="VIP"
    />
  );
};

export default WeddingCarsPage;