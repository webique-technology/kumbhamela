import { HeroHeaderCard2 } from "@/components/ui/card";
import { ServicePageSecondSec } from "@/components/section/ServicesPagesComp";
import { getMessages } from "next-intl/server";
import "../../assets/scss/main.scss";
import "../../styles/aboutPage.scss";

const META_LABELS = {
  en: {
    idealFor: "Ideal For",
    billing: "Billing",
    billingRule: "Billing Rule",
    amenities: "Amenities",
    inclusions: "Inclusions",
    mealPlans: "Meal Plans",
  },
  hi: {
    idealFor: "उपयुक्त",
    billing: "बिलिंग",
    billingRule: "बिलिंग नियम",
    amenities: "सुविधाएं",
    inclusions: "समावेश",
    mealPlans: "भोजन योजना",
  },
  mr: {
    idealFor: "उपयुक्त",
    billing: "बिलिंग",
    billingRule: "बिलिंग नियम",
    amenities: "सुविधा",
    inclusions: "समावेश",
    mealPlans: "जेवण योजना",
  },
  gu: {
    idealFor: "યોગ્ય",
    billing: "બિલિંગ",
    billingRule: "બિલિંગ નિયમ",
    amenities: "સુવિધાઓ",
    inclusions: "સમાવેશ",
    mealPlans: "ભોજન યોજના",
  },
  sa: {
    idealFor: "उपयुक्तम्",
    billing: "गणना",
    billingRule: "गणनानियमः",
    amenities: "सुविधाः",
    inclusions: "समावेशः",
    mealPlans: "भोजनयोजना",
  },
  ml: {
    idealFor: "അനുയോജ്യം",
    billing: "ബില്ലിംഗ്",
    billingRule: "ബില്ലിംഗ് നിയമം",
    amenities: "സൗകര്യങ്ങൾ",
    inclusions: "ഉൾപ്പെടുന്നവ",
    mealPlans: "ഭക്ഷണ പ്ലാനുകൾ",
  },
  ta: {
    idealFor: "பொருத்தமானது",
    billing: "பில்லிங்",
    billingRule: "பில்லிங் விதி",
    amenities: "வசதிகள்",
    inclusions: "உள்ளடக்கங்கள்",
    mealPlans: "உணவுத் திட்டங்கள்",
  },
  te: {
    idealFor: "అనువైనది",
    billing: "బిల్లింగ్",
    billingRule: "బిల్లింగ్ నియమం",
    amenities: "సౌకర్యాలు",
    inclusions: "చేరికలు",
    mealPlans: "భోజన ప్రణాళికలు",
  },
};

// Safely resolve a namespace even if it was accidentally nested or missing in a regional locale
function resolveNamespaceData(messages, namespace) {
  if (!messages || !namespace) return null;
  if (messages[namespace] && typeof messages[namespace] === "object") {
    return messages[namespace];
  }
  for (const val of Object.values(messages)) {
    if (val && typeof val === "object" && val[namespace]) {
      return val[namespace];
    }
  }
  return null;
}

const ServiceDetailPage2 = async ({
  locale,
  namespace,
  image,
  statNum = "100",
  badgeKey = "servicesInclude",
}) => {
  const messages = await getMessages({ locale });
  const fallbackMessages =
    locale !== "en" ? await getMessages({ locale: "en" }) : messages;

  const nsData =
    resolveNamespaceData(messages, namespace) ||
    resolveNamespaceData(fallbackMessages, namespace) ||
    {};

  const fallbackNsData =
    resolveNamespaceData(fallbackMessages, namespace) || {};

  const hero = { ...fallbackNsData.hero, ...nsData.hero };
  const meta = { ...fallbackNsData.meta, ...nsData.meta };
  const content = { ...fallbackNsData.content, ...nsData.content };
  const labels = META_LABELS[locale] || META_LABELS.en;

  // 1. Dynamically resolve pill badges
  const rawBadges =
    content[badgeKey] ||
    content.servicesInclude ||
    content.chooseFrom ||
    content.popularDestinations ||
    content.destinations ||
    [];

  const serviceList = Array.isArray(rawBadges)
    ? rawBadges.map((item) =>
        typeof item === "string" ? { listName: item } : item,
      )
    : [];

  // 2. Dynamically detect Slab / Package / Category card sections
  const slabSection =
    content.serviceModels ||
    content.stayCategories ||
    content.packageFormats ||
    content.slabSection ||
    null;
  const slabItems = Array.isArray(slabSection?.items) ? slabSection.items : [];

  // 3. Dynamically detect Regulations / Policies / Operational Rules sections
  const rulesSection =
    content.regulationsAndPermits ||
    content.hotelPolicies ||
    content.operationalRules ||
    content.rulesSection ||
    null;
  const ruleItems = Array.isArray(rulesSection?.items)
    ? rulesSection.items
    : [];

  // 4. Dynamically detect Billing / Tariff Transparency sections
  const transparencySection =
    content.billingTransparency ||
    content.bookingTransparency ||
    content.transparencySection ||
    null;
  const transparencyItems = Array.isArray(transparencySection?.items)
    ? transparencySection.items
    : [];

  // 5. Dynamically detect Editorial Chapters (No-card narrative layout like HolidayPackages)
  const editorialOverview =
    content.tourOverview || content.editorialOverview || null;
  const editorialChapters = editorialOverview
    ? [
        editorialOverview.domesticTitle && {
          title: editorialOverview.domesticTitle,
          text: editorialOverview.domesticText,
        },
        editorialOverview.pilgrimageTitle && {
          title: editorialOverview.pilgrimageTitle,
          text: editorialOverview.pilgrimageText,
        },
        editorialOverview.internationalTitle && {
          title: editorialOverview.internationalTitle,
          text: editorialOverview.internationalText,
        },
        ...(Array.isArray(editorialOverview.chapters)
          ? editorialOverview.chapters
          : []),
      ].filter(Boolean)
    : [];

  // 6. Dynamically detect 3-Stage Editorial Process (like HolidayPackages planningProcess)
  const planningProcess = content.planningProcess || null;
  const processStages = planningProcess
    ? [
        planningProcess.stepOneTitle && {
          title: planningProcess.stepOneTitle,
          text: planningProcess.stepOneText,
        },
        planningProcess.stepTwoTitle && {
          title: planningProcess.stepTwoTitle,
          text: planningProcess.stepTwoText,
        },
        planningProcess.stepThreeTitle && {
          title: planningProcess.stepThreeTitle,
          text: planningProcess.stepThreeText,
        },
        ...(Array.isArray(planningProcess.stages)
          ? planningProcess.stages
          : []),
      ].filter(Boolean)
    : [];

  // 7. Dynamically detect Two-Column Editorial Split (like HolidayPackages packageGuidelines)
  const editorialSplit =
    content.packageGuidelines || content.editorialSplit || null;
  const hasEditorialSplit = Boolean(
    editorialSplit?.inclusionsTitle || editorialSplit?.guidelinesTitle,
  );

  // Alternate background tone automatically so consecutive sections never share the same background
  let sectionIndex = 0;
  const getSectionClass = () => {
    sectionIndex += 1;
    return sectionIndex % 2 === 0
      ? "svc-section svc-section-warm py-5"
      : "svc-section py-5";
  };

  return (
    <main className="about-kumbh-page spiritual-legacy">
      {/* Hero Section */}
      <HeroHeaderCard2
        subTitle={hero.subTitle || ""}
        heroTitle={hero.title || ""}
        description={meta.description || ""}
        heroTitleClass="text-light"
        imgClass="hero-img"
        showSearch={false}
      />

      {/* Primary Overview + Badges + Image Section */}
      <ServicePageSecondSec
        subTitle={content.subTitle || ""}
        title={content.h1 || ""}
        description={content.descriptionBody || ""}
        serviceList={serviceList}
        statNum={statNum}
        statText={content.statText || ""}
        image={image}
      />

      {/* Conditional Block 1: Service Models / Stay Categories / Hourly Slabs */}
      {slabItems.length > 0 && (
        <section className={getSectionClass()}>
          <div className="container">
            <div className="row justify-content-center text-center mb-4 mb-lg-5">
              <div className="col-lg-8">
                {slabSection.subTitle && (
                  <span className="svc-kicker d-inline-block mb-2">
                    {slabSection.subTitle}
                  </span>
                )}
                {slabSection.title && (
                  <h2 className="svc-heading mb-3">{slabSection.title}</h2>
                )}
                {slabSection.description && (
                  <p className="svc-lead mb-0">{slabSection.description}</p>
                )}
              </div>
            </div>

            <div className="row g-4">
              {slabItems.map((item, idx) => {
                const cardTitle =
                  item.rentalType ||
                  item.category ||
                  item.formatName ||
                  item.title;

                const metaRows = [
                  item.bestFor && {
                    label: labels.idealFor,
                    value: item.bestFor,
                  },
                  item.billingStructure && {
                    label: labels.billing,
                    value: item.billingStructure,
                  },
                  item.billingRule && {
                    label: labels.billingRule,
                    value: item.billingRule,
                  },
                  item.amenities && {
                    label: labels.amenities,
                    value: item.amenities,
                  },
                  item.inclusionsAndLiability && {
                    label: labels.inclusions,
                    value: item.inclusionsAndLiability,
                  },
                  item.inclusions && {
                    label: labels.inclusions,
                    value: item.inclusions,
                  },
                  item.mealPlans && {
                    label: labels.mealPlans,
                    value: item.mealPlans,
                  },
                ].filter(Boolean);

                return (
                  <div
                    className={
                      slabItems.length === 4 || slabItems.length === 2
                        ? "col-12 col-md-6"
                        : "col-12 col-md-6 col-lg-4"
                    }
                    key={idx}
                  >
                    <article className="svc-slab-card h-100 d-flex flex-column p-4">
                      <div className="d-flex align-items-center gap-3 mb-3">
                        <span className="svc-num-badge d-inline-flex align-items-center justify-content-center flex-shrink-0">
                          0{idx + 1}
                        </span>
                        <h3 className="svc-item-title mb-0">{cardTitle}</h3>
                      </div>

                      {metaRows.length > 0 ? (
                        <ul className="svc-meta-list d-flex flex-column gap-2 mt-1">
                          {metaRows.map((row, rIdx) => (
                            <li key={rIdx}>
                              <span className="svc-dot" />
                              <div>
                                <strong>{row.label}:</strong> {row.value}
                              </div>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        item.details && (
                          <p className="svc-item-text mb-0">{item.details}</p>
                        )
                      )}
                    </article>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Conditional Block 2: Regulations / Hotel Policies / Operational Rules */}
      {ruleItems.length > 0 && (
        <section className={getSectionClass()}>
          <div className="container">
            <div className="row justify-content-center text-center mb-4 mb-lg-5">
              <div className="col-lg-8">
                {rulesSection.subTitle && (
                  <span className="svc-kicker d-inline-block mb-2">
                    {rulesSection.subTitle}
                  </span>
                )}
                {rulesSection.title && (
                  <h2 className="svc-heading mb-3">{rulesSection.title}</h2>
                )}
                {rulesSection.description && (
                  <p className="svc-lead mb-0">{rulesSection.description}</p>
                )}
              </div>
            </div>

            <div className="row g-4">
              {ruleItems.map((item, idx) => (
                <div className="col-12 col-md-6" key={idx}>
                  <article className="svc-rule-card h-100 p-4">
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <span className="svc-icon-pill svc-icon-success d-inline-flex align-items-center justify-content-center">
                        ✓
                      </span>
                      <h3 className="svc-item-title mb-0">{item.title}</h3>
                    </div>
                    <p className="svc-item-text mb-0">{item.details}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Conditional Block 3: Billing & Tariff Transparency */}
      {transparencyItems.length > 0 && (
        <section className={getSectionClass()}>
          <div className="container">
            <div className="row justify-content-center text-center mb-4 mb-lg-5">
              <div className="col-lg-8">
                {transparencySection.subTitle && (
                  <span className="svc-kicker d-inline-block mb-2">
                    {transparencySection.subTitle}
                  </span>
                )}
                {transparencySection.title && (
                  <h2 className="svc-heading mb-3">
                    {transparencySection.title}
                  </h2>
                )}
                {transparencySection.description && (
                  <p className="svc-lead mb-0">
                    {transparencySection.description}
                  </p>
                )}
              </div>
            </div>

            <div className="row g-4">
              {transparencyItems.map((item, idx) => (
                <div className="col-12 col-md-6" key={idx}>
                  <article className="svc-rule-card h-100 p-4">
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <span className="svc-icon-pill d-inline-flex align-items-center justify-content-center">
                        !
                      </span>
                      <h3 className="svc-item-title mb-0">
                        {item.chargeType || item.title}
                      </h3>
                    </div>
                    <p className="svc-item-text mb-0">
                      {item.explanation || item.details}
                    </p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Conditional Block 4: Editorial Chapters (No-Card Narrative Layout) */}
      {editorialChapters.length > 0 && (
        <section className={getSectionClass()}>
          <div className="container">
            <div className="row justify-content-center text-center mb-4 mb-lg-5">
              <div className="col-lg-8">
                {editorialOverview.subTitle && (
                  <span className="svc-kicker d-inline-block mb-2">
                    {editorialOverview.subTitle}
                  </span>
                )}
                {editorialOverview.title && (
                  <h2 className="svc-heading mb-0">
                    {editorialOverview.title}
                  </h2>
                )}
              </div>
            </div>

            <div className="row justify-content-center">
              <div className="col-lg-10">
                {editorialChapters.map((chapter, idx) => (
                  <div className="svc-editorial-chapter pb-4 mb-4" key={idx}>
                    <div className="row g-3 g-md-4 align-items-start">
                      <div className="col-md-4">
                        <span className="svc-chapter-index d-inline-block mb-1">
                          0{idx + 1}
                        </span>
                        <h3 className="svc-chapter-heading mb-0">
                          {chapter.title}
                        </h3>
                      </div>
                      <div className="col-md-8">
                        <p className="svc-lead mb-0">{chapter.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Conditional Block 5: Sequential Editorial Stages (No Cards) */}
      {processStages.length > 0 && (
        <section className={getSectionClass()}>
          <div className="container">
            <div className="row justify-content-center text-center mb-4 mb-lg-5">
              <div className="col-lg-8">
                {planningProcess.subTitle && (
                  <span className="svc-kicker d-inline-block mb-2">
                    {planningProcess.subTitle}
                  </span>
                )}
                {planningProcess.title && (
                  <h2 className="svc-heading mb-0">{planningProcess.title}</h2>
                )}
              </div>
            </div>

            <div className="row g-4 g-lg-5">
              {processStages.map((stage, idx) => (
                <div className="col-12 col-lg-4" key={idx}>
                  <div className="svc-step-row border-0 bg-transparent shadow-none rounded-0 border-top border-3 pt-3 px-0">
                    <span className="svc-kicker d-inline-block mb-2">
                      0{idx + 1}
                    </span>
                    <h3 className="svc-item-title mb-3">{stage.title}</h3>
                    <p className="svc-lead mb-0">{stage.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Conditional Block 6: Two-Column Editorial Split (No Cards) */}
      {hasEditorialSplit && (
        <section className={getSectionClass()}>
          <div className="container">
            <div className="row justify-content-center text-center mb-4 mb-lg-5">
              <div className="col-lg-8">
                {editorialSplit.subTitle && (
                  <span className="svc-kicker d-inline-block mb-2">
                    {editorialSplit.subTitle}
                  </span>
                )}
                {editorialSplit.title && (
                  <h2 className="svc-heading mb-0">{editorialSplit.title}</h2>
                )}
              </div>
            </div>

            <div className="row g-4 g-lg-5 align-items-stretch">
              {editorialSplit.inclusionsTitle && (
                <div className="col-12 col-lg-6">
                  <div className="svc-editorial-divider pe-lg-4 h-100">
                    <h3 className="svc-accent-heading mb-3">
                      {editorialSplit.inclusionsTitle}
                    </h3>
                    <p className="svc-lead mb-0">
                      {editorialSplit.inclusionsText}
                    </p>
                  </div>
                </div>
              )}

              {editorialSplit.guidelinesTitle && (
                <div className="col-12 col-lg-6">
                  <div className="ps-lg-2 h-100">
                    <h3 className="svc-accent-heading mb-3">
                      {editorialSplit.guidelinesTitle}
                    </h3>
                    <p className="svc-lead mb-0">
                      {editorialSplit.guidelinesText}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </main>
  );
};

export default ServiceDetailPage2;
