import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";

import localTaxiImg from "../../../../assets/images/car-page-img-1.png";
import ServiceDetailPage2 from "@/components/section/ServicesDetailPage2";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "LocalTaxiBooking" });

  const keywordsString = t("meta.keywords");
  const keywordsArray = keywordsString
    ? keywordsString.split(",").map((k) => k.trim())
    : [];

  return buildPageMetadata({
    locale,
    pageSlug: "local-taxi-booking",
    title: t("meta.title") || "Local Taxi Booking",
    description: t("meta.description") || "",
    keywords: keywordsArray,
  });
}

const LocalTaxiBookingPage = async ({ params }) => {
  const { locale } = await params;
  return (
    <ServiceDetailPage2
      locale={locale}
      namespace="LocalTaxiBooking"
      image={localTaxiImg}
      statNum="24/7"
    />
  );
};

export default LocalTaxiBookingPage;
