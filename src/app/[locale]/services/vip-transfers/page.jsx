import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import vipTransfersImg from "../../../../assets/images/vip-transfer.webp";
import ServiceDetailPage2 from "@/components/section/ServicesDetailPage2";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "VipTransfers" });

  const keywordsString = t("meta.keywords");
  const keywordsArray = keywordsString
    ? keywordsString.split(",").map((k) => k.trim())
    : [];

  return buildPageMetadata({
    locale,
    pageSlug: "vip-transfers",
    title: t("meta.title") || "VIP Transfers",
    description: t("meta.description") || "",
    keywords: keywordsArray,
  });
}

const VipTransfersPage = async ({ params }) => {
  const { locale } = await params;
  return (
    <ServiceDetailPage2
      locale={locale}
      namespace="VipTransfers"
      image={vipTransfersImg}
      statNum="VVIP"
    />
  );
};

export default VipTransfersPage;