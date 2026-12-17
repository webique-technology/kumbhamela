import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import groupTransportImg from "../../../../assets/images/group-transport.jpg";
import ServiceDetailPage2 from "@/components/section/ServicesDetailPage2";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "GroupTransportation" });

  const keywordsString = t("meta.keywords");
  const keywordsArray = keywordsString
    ? keywordsString.split(",").map((k) => k.trim())
    : [];

  return buildPageMetadata({
    locale,
    pageSlug: "group-transportation",
    title: t("meta.title") || "Group Transportation",
    description: t("meta.description") || "",
    keywords: keywordsArray,
  });
}

const GroupTransportationPage = async ({ params }) => {
  const { locale } = await params;
  return (
    <ServiceDetailPage2
      locale={locale}
      namespace="GroupTransportation"
      image={groupTransportImg}
      statNum="50+"
    />
  );
};

export default GroupTransportationPage;