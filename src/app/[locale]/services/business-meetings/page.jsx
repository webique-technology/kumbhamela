import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import businessMeetingsImg from "../../../../assets/images/business-meetings.jpg";
import ServiceDetailPage2 from "@/components/section/ServicesDetailPage2";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "BusinessMeetings" });

  const keywordsString = t("meta.keywords");
  const keywordsArray = keywordsString
    ? keywordsString.split(",").map((k) => k.trim())
    : [];

  return buildPageMetadata({
    locale,
    pageSlug: "business-meetings",
    title: t("meta.title") || "Business Meetings Car Rental",
    description: t("meta.description") || "",
    keywords: keywordsArray,
  });
}

const BusinessMeetingsPage = async ({ params }) => {
  const { locale } = await params;
  return (
    <ServiceDetailPage2
      locale={locale}
      namespace="BusinessMeetings"
      image={businessMeetingsImg}
      statNum="EXEC"
    />
  );
};

export default BusinessMeetingsPage;