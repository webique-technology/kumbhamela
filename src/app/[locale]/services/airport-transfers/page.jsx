import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import airportTransferImg from "../../../../assets/images/aiport-transfer.webp";
import ServiceDetailPage2 from "@/components/section/ServicesDetailPage2";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "AirportTransfers" });

  const keywordsString = t("meta.keywords");
  const keywordsArray = keywordsString
    ? keywordsString.split(",").map((k) => k.trim())
    : [];

  return buildPageMetadata({
    locale,
    pageSlug: "airport-transfers",
    title: t("meta.title") || "Airport Transfers",
    description: t("meta.description") || "",
    keywords: keywordsArray,
  });
}

const AirportTransfersPage = async ({ params }) => {
  const { locale } = await params;
  return (
    <ServiceDetailPage2
      locale={locale}
      namespace="AirportTransfers"
      image={airportTransferImg}
      statNum="24/7"
    />
  );
};

export default AirportTransfersPage;