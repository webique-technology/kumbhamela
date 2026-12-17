import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import twelveSeatTravellerImg from "../../../../assets/images/12-seater-tempo.jpg";
import ServiceDetailPage2 from "@/components/section/ServicesDetailPage2";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "TwelveSeatTraveller" });

  const keywordsString = t("meta.keywords");
  const keywordsArray = keywordsString
    ? keywordsString.split(",").map((k) => k.trim())
    : [];

  return buildPageMetadata({
    locale,
    pageSlug: "12-seat-traveller",
    title: t("meta.title") || "12 Seat Tempo Traveller Rental",
    description: t("meta.description") || "",
    keywords: keywordsArray,
  });
}

const TwelveSeatTravellerPage = async ({ params }) => {
  const { locale } = await params;
  return (
    <ServiceDetailPage2
      locale={locale}
      namespace="TwelveSeatTraveller"
      image={twelveSeatTravellerImg}
      statNum="12+1"
    />
  );
};

export default TwelveSeatTravellerPage;