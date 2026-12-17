import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import outstationCabImg from "../../../../assets/images/outstation-cabs.webp";
import ServiceDetailPage2 from "@/components/section/ServicesDetailPage2";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "OutstationCabs" });

  const keywordsString = t("meta.keywords");
  const keywordsArray = keywordsString
    ? keywordsString.split(",").map((k) => k.trim())
    : [];

  return buildPageMetadata({
    locale,
    pageSlug: "outstation-cabs",
    title: t("meta.title") || "Outstation Cabs",
    description: t("meta.description") || "",
    keywords: keywordsArray,
  });
}

const OutstationCabsPage = async ({ params }) => {
  const { locale } = await params;
  return (
    <ServiceDetailPage2
      locale={locale}
      namespace="OutstationCabs"
      image={outstationCabImg}
      statNum="PAN INDIA"
    />
  );
};

export default OutstationCabsPage;