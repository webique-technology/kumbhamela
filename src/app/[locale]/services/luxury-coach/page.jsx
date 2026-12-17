import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import luxuryCoachImg from "../../../../assets/images/luxury-coachImg.jpg";
import ServiceDetailPage2 from "@/components/section/ServicesDetailPage2";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "LuxuryCoach",
  });

  const keywordsString = t("meta.keywords");
  const keywordsArray = keywordsString
    ? keywordsString.split(",").map((k) => k.trim())
    : [];

  return buildPageMetadata({
    locale,
    pageSlug: "luxury-coach",
    title: t("meta.title") || "Luxury Coach Rental",
    description: t("meta.description") || "",
    keywords: keywordsArray,
  });
}

const LuxuryCoachPage = async ({ params }) => {
  const { locale } = await params;
  return (
    <ServiceDetailPage2
      locale={locale}
      namespace="LuxuryCoach"
      image={luxuryCoachImg}
      statNum="50+"
    />
  );
};

export default LuxuryCoachPage;