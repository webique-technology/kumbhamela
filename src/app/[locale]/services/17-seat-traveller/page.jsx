import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import seventeenSeatTravellerImg from "../../../../assets/images/17-seater-tempo.webp";
import ServiceDetailPage2 from "@/components/section/ServicesDetailPage2";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "SeventeenSeatTraveller",
  });

  const keywordsString = t("meta.keywords");
  const keywordsArray = keywordsString
    ? keywordsString.split(",").map((k) => k.trim())
    : [];

  return buildPageMetadata({
    locale,
    pageSlug: "17-seat-traveller",
    title: t("meta.title") || "17 Seat Tempo Traveller Rental",
    description: t("meta.description") || "",
    keywords: keywordsArray,
  });
}

const SeventeenSeatTravellerPage = async ({ params }) => {
  const { locale } = await params;
  return (
    <ServiceDetailPage2
      locale={locale}
      namespace="SeventeenSeatTraveller"
      image={seventeenSeatTravellerImg}
      statNum="17+1"
    />
  );
};

export default SeventeenSeatTravellerPage;