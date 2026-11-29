import { motion, useReducedMotion } from "motion/react";
import { Children } from "react";
import type { ReactNode } from "react";
import ExpandableList from "../components/ExpandableList";
import { qualifications } from "../data/education";
import { careerHistory } from "../data/experience";
import { profile } from "../data/profile";

const datedQualifications = [...qualifications]
  .filter((qualification) => qualification.date)
  .sort((first, second) => {
    const firstYear = Number(first.date?.match(/\d{4}/)?.[0] ?? 0);
    const secondYear = Number(second.date?.match(/\d{4}/)?.[0] ?? 0);
    return firstYear - secondYear;
  });

const undatedQualifications = qualifications.filter(
  (qualification) => !qualification.date,
);

function AcademicTimeline({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  return (
    <ExpandableList
      items={Children.toArray(children)}
      label={label}
      initialCount={4}
      ordered
      listClassName="academic-timeline"
    />
  );
}

export default function AcademicProfile() {
  const reduceMotion = useReducedMotion();
  const reveal = {
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: { duration: reduceMotion ? 0 : 0.55, ease: "easeOut" as const },
  };

  return (
    <section
      className="academic-profile section"
      id="academic-profile"
      tabIndex={-1}
      aria-labelledby="academic-profile-title"
      data-nav-section
    >
      <div className="container">
        <motion.header className="section-heading academic-profile__heading" {...reveal}>
          <span className="section-heading__eyebrow">المسار العلمي والمهني</span>
          <h2 className="section-heading__title" id="academic-profile-title">
            السيرة الأكاديمية
          </h2>
          <p className="section-heading__description">
            محطات التكوين والعمل الجامعي في مسار الأستاذ مختار بن جلول.
          </p>
        </motion.header>

        <motion.section
          className="academic-biography"
          aria-labelledby="academic-biography-title"
          {...reveal}
        >
          <div className="academic-biography__label">
            <span className="academic-profile__index" aria-hidden="true">
              ٠١
            </span>
            <h3 id="academic-biography-title">نبذة عن الأستاذ</h3>
          </div>
          <div className="academic-biography__content">
            <p>{profile.academicSummary}</p>
            <a className="academic-biography__research-link" href="#research">
              استكشف مجالات البحث العلمي
              <span aria-hidden="true">←</span>
            </a>
            <p className="academic-biography__affiliation">
              <span aria-hidden="true" />
              {profile.academicRank} · {profile.institution}
            </p>
          </div>
        </motion.section>

        <motion.section
          className="academic-subsection"
          aria-labelledby="qualifications-title"
          {...reveal}
        >
          <header className="academic-subsection__heading">
            <span className="academic-profile__index" aria-hidden="true">
              ٠٢
            </span>
            <div>
              <span className="academic-subsection__eyebrow">محطات التكوين</span>
              <h3 id="qualifications-title">المؤهلات العلمية</h3>
            </div>
          </header>

          <AcademicTimeline label="التسلسل الزمني للمؤهلات العلمية">
            {datedQualifications.map((qualification, index) => (
              <motion.li
                className="academic-timeline__item"
                key={`${qualification.title}-${qualification.date}`}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.4,
                  delay: reduceMotion ? 0 : Math.min(index * 0.045, 0.2),
                  ease: "easeOut",
                }}
              >
                <time className="academic-timeline__date">{qualification.date}</time>
                <div className="academic-timeline__content">
                  <h4>{qualification.title}</h4>
                  <p className="academic-timeline__institution">
                    {qualification.institution}
                  </p>
                  {"thesisTitle" in qualification && qualification.thesisTitle && (
                    <p className="academic-timeline__detail">
                      موضوع الأطروحة: «{qualification.thesisTitle}»
                    </p>
                  )}
                  {"distinction" in qualification && qualification.distinction && (
                    <p className="academic-timeline__detail">
                      التقدير: {qualification.distinction}
                    </p>
                  )}
                </div>
              </motion.li>
            ))}

            {undatedQualifications.map((qualification) => (
              <motion.li
                className="academic-timeline__item academic-timeline__item--undated"
                key={qualification.title}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: reduceMotion ? 0 : 0.4, ease: "easeOut" }}
              >
                <div className="academic-timeline__content">
                  <h4>{qualification.title}</h4>
                  <p className="academic-timeline__institution">
                    {qualification.institution}
                  </p>
                  {"thesisTitle" in qualification && qualification.thesisTitle && (
                    <p className="academic-timeline__detail">
                      موضوع الأطروحة: «{qualification.thesisTitle}»
                    </p>
                  )}
                  {"distinction" in qualification && qualification.distinction && (
                    <p className="academic-timeline__detail">
                      التقدير: {qualification.distinction}
                    </p>
                  )}
                </div>
              </motion.li>
            ))}
          </AcademicTimeline>
        </motion.section>

        <motion.section
          className="academic-subsection academic-subsection--career"
          aria-labelledby="career-title"
          {...reveal}
        >
          <header className="academic-subsection__heading">
            <span className="academic-profile__index" aria-hidden="true">
              ٠٣
            </span>
            <div>
              <span className="academic-subsection__eyebrow">التدرج الوظيفي</span>
              <h3 id="career-title">المسار المهني</h3>
            </div>
          </header>

          <AcademicTimeline label="التسلسل الزمني للمسار المهني">
            {careerHistory.map((appointment, index) => (
              <motion.li
                className="academic-timeline__item"
                key={`${appointment.rank}-${appointment.period}`}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.4,
                  delay: reduceMotion ? 0 : Math.min(index * 0.045, 0.2),
                  ease: "easeOut",
                }}
              >
                <span className="academic-timeline__date">{appointment.period}</span>
                <div className="academic-timeline__content">
                  <h4>{appointment.rank}</h4>
                  <p className="academic-timeline__institution">
                    {appointment.institution}
                  </p>
                </div>
              </motion.li>
            ))}
          </AcademicTimeline>
        </motion.section>
      </div>
    </section>
  );
}
