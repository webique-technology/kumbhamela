import { HeroHeaderCard2 } from "@/components/ui/card";
import "../../../../assets/scss/main.scss";
import "../../../../styles/aboutPage.scss";
import { ServicePageSecondSec } from "@/components/section/ServicesPagesComp";
import { getTranslations } from "next-intl/server";

import holidayPackages from "../../../../assets/images/holidays-packages.jpg";

import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "HolidayPackages" });

  const keywordsString = t("meta.keywords");
  const keywordsArray = keywordsString
    ? keywordsString.split(",").map((k) => k.trim())
    : [];

  return buildPageMetadata({
    locale,
    pageSlug: "holidays-packages",
    title: t("meta.title") || "Holiday Packages",
    description:
      t("meta.description") ||
      "Explore customized holiday and pilgrimage tour packages in Nashik & Trimbakeshwar.",
    keywords: keywordsArray,
  });
}

const HolidayPackagesPage = async ({ params }) => {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "HolidayPackages" });

  // Parse the popular destinations list to display inside our badge layout section
  const rawDestinations = t.raw("content.popularDestinations");
  const serviceList = Array.isArray(rawDestinations)
    ? rawDestinations.map((destinationName) => ({ listName: destinationName }))
    : [];

  return (
    <main className="about-kumbh-page spiritual-legacy">
      <HeroHeaderCard2
        subTitle={t("hero.subTitle")}
        heroTitle={t("hero.title")}
        description={t("meta.description")}
        heroTitleClass="text-light"
        imgClass="hero-img"
        showSearch={false}
      />
      <ServicePageSecondSec
        subTitle={t("content.subTitle")}
        title={t("content.h1")}
        description={t("content.descriptionBody")}
        serviceList={serviceList}
        statNum="TOUR"
        statText={t("content.statText")}
        image={holidayPackages}
      />

      {/* Section 1: Domestic & International Tour Packages Overview (Editorial Narrative Chapters) */}
      <section className="hp-editorial-sec hp-overview-sec py-5">
        <div className="container">
          <div className="row justify-content-center text-center mb-4 mb-lg-5">
            <div className="col-lg-8">
              <span className="hp-kicker d-inline-block mb-2">
                {t("content.tourOverview.subTitle")}
              </span>
              <h2 className="hp-heading mb-0">
                {t("content.tourOverview.title")}
              </h2>
            </div>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="hp-chapter-block pb-4 mb-4">
                <div className="row g-3 g-md-4 align-items-start">
                  <div className="col-md-4">
                    <span className="hp-chapter-tag d-inline-block mb-1">
                      01
                    </span>
                    <h3 className="hp-chapter-title mb-0">
                      {t("content.tourOverview.domesticTitle")}
                    </h3>
                  </div>
                  <div className="col-md-8">
                    <p className="hp-body-copy mb-0">
                      {t("content.tourOverview.domesticText")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="hp-chapter-block pb-4 mb-4">
                <div className="row g-3 g-md-4 align-items-start">
                  <div className="col-md-4">
                    <span className="hp-chapter-tag d-inline-block mb-1">
                      02
                    </span>
                    <h3 className="hp-chapter-title mb-0">
                      {t("content.tourOverview.pilgrimageTitle")}
                    </h3>
                  </div>
                  <div className="col-md-8">
                    <p className="hp-body-copy mb-0">
                      {t("content.tourOverview.pilgrimageText")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="hp-chapter-block hp-chapter-last">
                <div className="row g-3 g-md-4 align-items-start">
                  <div className="col-md-4">
                    <span className="hp-chapter-tag d-inline-block mb-1">
                      03
                    </span>
                    <h3 className="hp-chapter-title mb-0">
                      {t("content.tourOverview.internationalTitle")}
                    </h3>
                  </div>
                  <div className="col-md-8">
                    <p className="hp-body-copy mb-0">
                      {t("content.tourOverview.internationalText")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: How We Craft Your Holiday Itinerary (Sequential Editorial Flow) */}
      <section className="hp-editorial-sec hp-process-sec py-5">
        <div className="container">
          <div className="row justify-content-center text-center mb-4 mb-lg-5">
            <div className="col-lg-8">
              <span className="hp-kicker d-inline-block mb-2">
                {t("content.planningProcess.subTitle")}
              </span>
              <h2 className="hp-heading mb-0">
                {t("content.planningProcess.title")}
              </h2>
            </div>
          </div>

          <div className="row g-4 g-lg-5">
            <div className="col-12 col-lg-4">
              <div className="hp-stage-item pt-3">
                <span className="hp-stage-num d-inline-block mb-2">
                  Stage 01
                </span>
                <h3 className="hp-stage-title mb-3">
                  {t("content.planningProcess.stepOneTitle")}
                </h3>
                <p className="hp-body-copy mb-0">
                  {t("content.planningProcess.stepOneText")}
                </p>
              </div>
            </div>

            <div className="col-12 col-lg-4">
              <div className="hp-stage-item pt-3">
                <span className="hp-stage-num d-inline-block mb-2">
                  Stage 02
                </span>
                <h3 className="hp-stage-title mb-3">
                  {t("content.planningProcess.stepTwoTitle")}
                </h3>
                <p className="hp-body-copy mb-0">
                  {t("content.planningProcess.stepTwoText")}
                </p>
              </div>
            </div>

            <div className="col-12 col-lg-4">
              <div className="hp-stage-item pt-3">
                <span className="hp-stage-num d-inline-block mb-2">
                  Stage 03
                </span>
                <h3 className="hp-stage-title mb-3">
                  {t("content.planningProcess.stepThreeTitle")}
                </h3>
                <p className="hp-body-copy mb-0">
                  {t("content.planningProcess.stepThreeText")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Package Inclusions & Essential Booking Guidelines (Two-Column Editorial Split) */}
      <section className="hp-editorial-sec hp-guidelines-sec py-5">
        <div className="container">
          <div className="row justify-content-center text-center mb-4 mb-lg-5">
            <div className="col-lg-8">
              <span className="hp-kicker d-inline-block mb-2">
                {t("content.packageGuidelines.subTitle")}
              </span>
              <h2 className="hp-heading mb-0">
                {t("content.packageGuidelines.title")}
              </h2>
            </div>
          </div>

          <div className="row g-4 g-lg-5 align-items-stretch">
            <div className="col-12 col-lg-6">
              <div className="hp-editorial-col hp-col-divider pe-lg-4 h-100">
                <h3 className="hp-col-heading mb-3">
                  {t("content.packageGuidelines.inclusionsTitle")}
                </h3>
                <p className="hp-body-copy mb-0">
                  {t("content.packageGuidelines.inclusionsText")}
                </p>
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <div className="hp-editorial-col ps-lg-2 h-100">
                <h3 className="hp-col-heading mb-3">
                  {t("content.packageGuidelines.guidelinesTitle")}
                </h3>
                <p className="hp-body-copy mb-0">
                  {t("content.packageGuidelines.guidelinesText")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HolidayPackagesPage;