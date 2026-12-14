import { HeroHeaderCard2 } from "@/components/ui/card";
import "../../../../assets/scss/main.scss";
import "../../../../styles/aboutPage.scss";
import { ServicePageSecondSec } from "@/components/section/ServicesPagesComp";
import { getTranslations } from "next-intl/server";

import hotelReserv from "../../../../assets/images/hotel-reservations.jpg";

import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "HotelReservations" });

  const keywordsString = t("meta.keywords");
  const keywordsArray = keywordsString
    ? keywordsString.split(",").map((k) => k.trim())
    : [];

  return buildPageMetadata({
    locale,
    pageSlug: "hotel-reservation",
    title: t("meta.title") || "Hotel Reservations",
    description:
      t("meta.description") ||
      "Book hotels, ashrams, and resort reservations in Nashik & Trimbakeshwar.",
    keywords: keywordsArray,
  });
}

const HotelReservationsPage = async ({ params }) => {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "HotelReservations" });

  // Parse the hotel types list to display inside our badge layout section
  const rawOptions = t.raw("content.chooseFrom");
  const serviceList = Array.isArray(rawOptions)
    ? rawOptions.map((optionName) => ({ listName: optionName }))
    : [];

  // Safely parse the 3 new structured sections
  const rawStayCategories = t.raw("content.stayCategories.items");
  const stayCategoryItems = Array.isArray(rawStayCategories)
    ? rawStayCategories
    : [];

  const rawHotelPolicies = t.raw("content.hotelPolicies.items");
  const hotelPolicyItems = Array.isArray(rawHotelPolicies)
    ? rawHotelPolicies
    : [];

  const rawBookingTransparency = t.raw("content.bookingTransparency.items");
  const bookingTransparencyItems = Array.isArray(rawBookingTransparency)
    ? rawBookingTransparency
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
        statNum="STAY"
        statText={t("content.statText")}
        image={hotelReserv}
      />

      {/* Section 1: Hotel Categories & Meal Plans (Structured Comparison Matrix) */}
      {stayCategoryItems.length > 0 && (
        <section className="hr-section hr-categories-sec py-5">
          <div className="container">
            <div className="row justify-content-center text-center mb-4 mb-lg-5">
              <div className="col-lg-8">
                <span className="hr-badge-label d-inline-block mb-2">
                  {t("content.stayCategories.subTitle")}
                </span>
                <h2 className="hr-sec-title mb-3">
                  {t("content.stayCategories.title")}
                </h2>
                <p className="hr-sec-desc mb-0">
                  {t("content.stayCategories.description")}
                </p>
              </div>
            </div>

            <div className="hr-table-wrapper">
              <div className="table-responsive">
                <table className="table hr-category-table align-middle mb-0">
                  <thead className="">
                    <tr>
                      <th scope="col" className="hr-col-tier">
                        #
                      </th>
                      <th scope="col" className="hr-col-cat">
                        Category
                      </th>
                      <th scope="col" className="hr-col-best">
                        Best For
                      </th>
                      <th scope="col" className="hr-col-amen">
                        Key Amenities
                      </th>
                      <th scope="col" className="hr-col-meal">
                        Meal Plans
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {stayCategoryItems.map((item, idx) => (
                      <tr key={idx}>
                        <td className="hr-cell-index">
                          <span className="hr-tier-pill">0{idx + 1}</span>
                        </td>
                        <td className="hr-cell-cat">
                          <h3 className="hr-cat-name mb-0">{item.category}</h3>
                        </td>
                        <td className="hr-cell-text">{item.bestFor}</td>
                        <td className="hr-cell-text">{item.amenities}</td>
                        <td className="hr-cell-meal">
                          <span className="hr-meal-tag d-inline-block">
                            {item.mealPlans}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Section 2: Check-In Rules, ID Policies & Booking Standards (Split Sticky Layout) */}
      {hotelPolicyItems.length > 0 && (
        <section className="hr-section hr-policies-sec py-5">
          <div className="container position-relative">
            <div className="row g-4 align-items-start">
              <div className="col-lg-5 sticky-lg-top z-3" style={{top:"80px"}}>
                <div className="hr-sticky-intro">
                  <span className="hr-badge-label d-inline-block mb-2">
                    {t("content.hotelPolicies.subTitle")}
                  </span>
                  <h2 className="hr-sec-title mb-3">
                    {t("content.hotelPolicies.title")}
                  </h2>
                  <p className="hr-sec-desc mb-0">
                    {t("content.hotelPolicies.description")}
                  </p>
                </div>
              </div>

              <div className="col-lg-7">
                <div className="hr-policy-list d-flex flex-column gap-3">
                  {hotelPolicyItems.map((item, idx) => (
                    <article
                      className="hr-policy-row d-flex flex-column flex-sm-row align-items-start gap-3 p-3 p-md-4"
                      key={idx}
                    >
                      <div className="hr-policy-num flex-shrink-0">
                        0{idx + 1}
                      </div>
                      <div className="hr-policy-content">
                        <h3 className="hr-item-heading mb-2">{item.title}</h3>
                        <p className="hr-item-text mb-0">{item.details}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Section 3: Common Hidden Charges to Watch For (4-Column Responsive Cards) */}
      {bookingTransparencyItems.length > 0 && (
        <section className="hr-section hr-transparency-sec py-5">
          <div className="container">
            <div className="row justify-content-center text-center mb-4 mb-lg-5">
              <div className="col-lg-8">
                <span className="hr-badge-label d-inline-block mb-2">
                  {t("content.bookingTransparency.subTitle")}
                </span>
                <h2 className="hr-sec-title mb-3">
                  {t("content.bookingTransparency.title")}
                </h2>
                <p className="hr-sec-desc mb-0">
                  {t("content.bookingTransparency.description")}
                </p>
              </div>
            </div>

            <div className="row g-4">
              {bookingTransparencyItems.map((item, idx) => (
                <div className="col-12 col-md-6 col-xl-3" key={idx}>
                  <article className="hr-tariff-card h-100 d-flex flex-column p-4">
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <span className="hr-tariff-icon d-inline-flex align-items-center justify-content-center">
                        !
                      </span>
                      <span className="hr-tariff-step">0{idx + 1}</span>
                    </div>
                    <h3 className="hr-item-heading mb-2">{item.chargeType}</h3>
                    <p className="hr-item-text mb-0">{item.explanation}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
};

export default HotelReservationsPage;