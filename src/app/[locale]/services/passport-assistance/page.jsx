import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import ServiceDetailPage2 from "@/components/section/ServicesDetailPage2";
import passportAss from "../../../../assets/images/passport-assistance.jpg";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "PassportAssistance" });

  const keywordsString = t("meta.keywords");
  const keywordsArray = keywordsString
    ? keywordsString.split(",").map((k) => k.trim())
    : [];

  return buildPageMetadata({
    locale,
    pageSlug: "passport-assistance",
    title: t("meta.title") || "Passport Assistance",
    description:
      t("meta.description") ||
      "Hassle-free passport application assistance and renewal support in Nashik.",
    keywords: keywordsArray,
  });
}

const PassportAssistancePage = async ({ params }) => {
  const { locale } = await params;

  return (
    <ServiceDetailPage2
      locale={locale}
      namespace="PassportAssistance"
      image={passportAss}
      statNum="GOVT"
      badgeKey="helpWith"
    />
  );
};

export default PassportAssistancePage;
