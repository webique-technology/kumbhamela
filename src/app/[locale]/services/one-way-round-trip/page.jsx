import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import oneWayRoundImg from "../../../../assets/images/car-page-img-1.png";
import ServiceDetailPage2 from "@/components/section/ServicesDetailPage2";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "OneWayRoundTrip" });

  const keywordsString = t("meta.keywords");
  const keywordsArray = keywordsString
    ? keywordsString.split(",").map((k) => k.trim())
    : [];

  return buildPageMetadata({
    locale,
    pageSlug: "one-way-round-trip",
    title: t("meta.title") || "One Way & Round Trip Cab Booking",
    description: t("meta.description") || "",
    keywords: keywordsArray,
  });
}

const OneWayRoundTripPage = async ({ params }) => {
  const { locale } = await params;
  return (
    <ServiceDetailPage2
      locale={locale}
      namespace="OneWayRoundTrip"
      image={oneWayRoundImg}
      statNum="2-WAY"
    />
  );
};

export default OneWayRoundTripPage;