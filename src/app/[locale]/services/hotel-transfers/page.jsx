import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import hotelTransfersImg from "../../../../assets/images/hotel-transfer.jpg";
import ServiceDetailPage2 from "@/components/section/ServicesDetailPage2";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "HotelTransfers" });

  const keywordsString = t("meta.keywords");
  const keywordsArray = keywordsString
    ? keywordsString.split(",").map((k) => k.trim())
    : [];

  return buildPageMetadata({
    locale,
    pageSlug: "hotel-transfers",
    title: t("meta.title") || "Hotel Transfers",
    description: t("meta.description") || "",
    keywords: keywordsArray,
  });
}

const HotelTransfersPage = async ({ params }) => {
  const { locale } = await params;
  return (
    <ServiceDetailPage2
      locale={locale}
      namespace="HotelTransfers"
      image={hotelTransfersImg}
      statNum="24/7"
    />
  );
};

export default HotelTransfersPage;