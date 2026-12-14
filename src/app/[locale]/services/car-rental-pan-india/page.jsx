import { HeroHeaderCard2 } from "@/components/ui/card";
import "../../../../assets/scss/main.scss";
import "../../../../styles/aboutPage.scss";
// import "../../../../styles/carRentalDetails.scss";
import { ServicePageSecondSec } from "@/components/section/ServicesPagesComp";
import { getTranslations } from "next-intl/server";
import carRentalPan from "../../../../assets/images/car-rental-pan-india.jpg";

import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "CarRentalPanIndia" });

  const keywordsString = t("meta.keywords");
  const keywordsArray = keywordsString
    ? keywordsString.split(",").map((k) => k.trim())
    : [];

  return buildPageMetadata({
    locale,
    pageSlug: "car-rental-pan-india",
    title: t("meta.title") || "Pan India Car Rental",
    description:
      t("meta.description") ||
      "Book reliable Pan India car rentals and outstation cabs for Nashik Kumbh Mela 2027 - 28 - 28.",
    keywords: keywordsArray,
  });
}

const CarRentalPanIndiaPage = async ({ params }) => {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "CarRentalPanIndia" });

  // Safely parse the raw JSON array for our services checkmarks
  const rawServices = t.raw("content.servicesInclude");
  const serviceList = Array.isArray(rawServices)
    ? rawServices.map((serviceName) => ({ listName: serviceName }))
    : [];

  // Safely parse the 3 new structured sections
  const rawServiceModels = t.raw("content.serviceModels.items");
  const serviceModelItems = Array.isArray(rawServiceModels)
    ? rawServiceModels
    : [];

  const rawRegulations = t.raw("content.regulationsAndPermits.items");
  const regulationItems = Array.isArray(rawRegulations) ? rawRegulations : [];

  const rawBilling = t.raw("content.billingTransparency.items");
  const billingItems = Array.isArray(rawBilling) ? rawBilling : [];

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
        statNum="100"
        statText={t("content.statText")}
        image={carRentalPan}
      />

      {/* Section 1: Service Models & Use Cases */}
      {serviceModelItems.length > 0 && (
        <section className="cr-info-section cr-models-section">
          <div className="container">
            <div className="cr-section-header">
              <span className="cr-subtitle">
                {t("content.serviceModels.subTitle")}
              </span>
              <h2 className="cr-title">{t("content.serviceModels.title")}</h2>
              <p className="cr-desc">
                {t("content.serviceModels.description")}
              </p>
            </div>

            <div className="cr-models-grid">
              {serviceModelItems.map((item, idx) => (
                <article className="cr-model-card" key={idx}>
                  <div className="cr-model-badge">0{idx + 1}</div>
                  <h3 className="cr-model-heading">{item.rentalType}</h3>
                  <ul className="cr-model-details">
                    <li>
                      <span className="cr-detail-dot" />
                      <div>
                        <strong>Ideal For:</strong> {item.bestFor}
                      </div>
                    </li>
                    <li>
                      <span className="cr-detail-dot" />
                      <div>
                        <strong>Billing:</strong> {item.billingStructure}
                      </div>
                    </li>
                    <li>
                      <span className="cr-detail-dot" />
                      <div>
                        <strong>Inclusions:</strong>{" "}
                        {item.inclusionsAndLiability}
                      </div>
                    </li>
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section 2: Key Regulations, Permits & Documentation in India */}
      {regulationItems.length > 0 && (
        <section className="cr-info-section cr-regulations-section">
          <div className="container">
            <div className="cr-section-header">
              <span className="cr-subtitle">
                {t("content.regulationsAndPermits.subTitle")}
              </span>
              <h2 className="cr-title">
                {t("content.regulationsAndPermits.title")}
              </h2>
              <p className="cr-desc">
                {t("content.regulationsAndPermits.description")}
              </p>
            </div>

            <div className="cr-two-col-grid">
              {regulationItems.map((item, idx) => (
                <article className="cr-compliance-card" key={idx}>
                  <div className="cr-card-top">
                    <span className="cr-check-badge">✓</span>
                    <h3 className="cr-card-title">{item.title}</h3>
                  </div>
                  <p className="cr-card-body">{item.details}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section 3: Common Hidden Charges to Watch For */}
      {billingItems.length > 0 && (
        <section className="cr-info-section cr-transparency-section">
          <div className="container">
            <div className="cr-section-header">
              <span className="cr-subtitle">
                {t("content.billingTransparency.subTitle")}
              </span>
              <h2 className="cr-title">
                {t("content.billingTransparency.title")}
              </h2>
              <p className="cr-desc">
                {t("content.billingTransparency.description")}
              </p>
            </div>

            <div className="cr-two-col-grid">
              {billingItems.map((item, idx) => (
                <article className="cr-notice-card" key={idx}>
                  <div className="cr-card-top">
                    <span className="cr-alert-badge">!</span>
                    <h3 className="cr-card-title">{item.chargeType}</h3>
                  </div>
                  <p className="cr-card-body">{item.explanation}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
};

export default CarRentalPanIndiaPage;