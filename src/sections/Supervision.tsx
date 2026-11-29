import { motion, useReducedMotion } from "motion/react";
import ExpandableList from "../components/ExpandableList";
import {
  doctoralSupervision,
  doctoralThesisJuries,
  masterSupervision,
} from "../data/supervision";

const isAcademicYear = (value: string | undefined): value is string =>
  value !== undefined && /^\d{4}\/\d{4}$/.test(value);

export default function Supervision() {
  const reduceMotion = useReducedMotion();
  const revealGroup = (index: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.1 },
    transition: {
      duration: reduceMotion ? 0 : 0.4,
      delay: reduceMotion ? 0 : index * 0.06,
      ease: "easeOut" as const,
    },
  });

  return (
    <section
      className="supervision-section section"
      id="supervision"
      aria-labelledby="supervision-title"
    >
      <div className="container">
        <motion.header
          className="section-heading supervision-section__heading"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: reduceMotion ? 0 : 0.5, ease: "easeOut" }}
        >
          <span className="section-heading__eyebrow">التأطير الأكاديمي</span>
          <h2 className="section-heading__title" id="supervision-title">
            الإشراف والمناقشة
          </h2>
          <p className="section-heading__description">
            عناوين الأطروحات والمذكرات وأعمال لجان المناقشة كما وردت في السيرة.
          </p>
        </motion.header>

        <div className="supervision-groups">
          <motion.section
            className="supervision-group supervision-group--doctoral"
            aria-labelledby="doctoral-supervision-title"
            {...revealGroup(0)}
          >
            <header className="supervision-group__heading">
              <span className="supervision-group__index" aria-hidden="true">
                ٠١
              </span>
              <div>
                <span className="supervision-group__eyebrow">
                  أطروحات الدكتوراه
                </span>
                <h3 id="doctoral-supervision-title">
                  الإشراف على الدكتوراه
                </h3>
                <p>{doctoralSupervision.length} أطروحات مسجلة</p>
              </div>
            </header>
            <ExpandableList
              label="أطروحات الدكتوراه التي أشرف عليها"
              items={doctoralSupervision.map((thesis, index) => (
                <li
                  className="supervision-entry"
                  key={`${thesis.title}-${thesis.student}-${index}`}
                >
                  <div className="supervision-entry__meta">
                    <span className="supervision-entry__role">
                      {thesis.role}
                    </span>
                    {"academicYear" in thesis &&
                      isAcademicYear(thesis.academicYear) && (
                        <span className="supervision-entry__year">
                          الموسم الجامعي <bdi dir="ltr">{thesis.academicYear}</bdi>
                        </span>
                      )}
                  </div>
                  <h4>{thesis.title}</h4>
                  <p className="supervision-entry__detail">
                    الطالب/ة: {thesis.student}
                  </p>
                  {"supervisor" in thesis && thesis.supervisor && (
                    <p className="supervision-entry__detail">
                      المشرف الرئيس المذكور في السيرة: {thesis.supervisor}
                    </p>
                  )}
                  {thesis.defenseDate && (
                    <p className="supervision-entry__detail">
                      تاريخ المناقشة: <bdi dir="auto">{thesis.defenseDate}</bdi>
                    </p>
                  )}
                  {"note" in thesis && thesis.note && (
                    <p className="supervision-entry__note">{thesis.note}</p>
                  )}
                </li>
              ))}
            />
          </motion.section>

          <motion.section
            className="supervision-group supervision-group--masters"
            aria-labelledby="master-supervision-title"
            {...revealGroup(1)}
          >
            <header className="supervision-group__heading">
              <span className="supervision-group__index" aria-hidden="true">
                ٠٢
              </span>
              <div>
                <span className="supervision-group__eyebrow">
                  مذكرات الماستر
                </span>
                <h3 id="master-supervision-title">
                  الإشراف على الماستر
                </h3>
                <p>{masterSupervision.length} مذكرات مسجلة</p>
              </div>
            </header>
            <ExpandableList
              label="مذكرات الماستر التي أشرف عليها"
              items={masterSupervision.map((thesis, index) => (
                <li
                  className="supervision-entry"
                  key={`${thesis.title}-${index}`}
                >
                  <div className="supervision-entry__meta">
                    {"academicYear" in thesis &&
                      isAcademicYear(thesis.academicYear) && (
                        <span className="supervision-entry__year">
                          الموسم الجامعي <bdi dir="ltr">{thesis.academicYear}</bdi>
                        </span>
                      )}
                  </div>
                  <h4>{thesis.title}</h4>
                  <p className="supervision-entry__detail">
                    الطلبة: {thesis.students.join("، ")}
                  </p>
                  {thesis.defenseDate && (
                    <p className="supervision-entry__detail">
                      تاريخ المناقشة: <bdi dir="auto">{thesis.defenseDate}</bdi>
                    </p>
                  )}
                </li>
              ))}
            />
          </motion.section>

          <motion.section
            className="supervision-group supervision-group--jury"
            aria-labelledby="doctoral-jury-title"
            {...revealGroup(2)}
          >
            <header className="supervision-group__heading">
              <span className="supervision-group__index" aria-hidden="true">
                ٠٣
              </span>
              <div>
                <span className="supervision-group__eyebrow">
                  لجان المناقشة
                </span>
                <h3 id="doctoral-jury-title">
                  مناقشة أطروحات الدكتوراه
                </h3>
                <p>{doctoralThesisJuries.length} أطروحات مسجلة</p>
              </div>
            </header>
            <ExpandableList
              label="أطروحات الدكتوراه التي شارك في مناقشتها"
              items={doctoralThesisJuries.map((thesis, index) => (
                <li
                  className="supervision-entry"
                  key={`${thesis.title}-${thesis.student}-${index}`}
                >
                  <div className="supervision-entry__meta">
                    {isAcademicYear(thesis.academicYear) && (
                      <span className="supervision-entry__year">
                        الموسم الجامعي <bdi dir="ltr">{thesis.academicYear}</bdi>
                      </span>
                    )}
                  </div>
                  <h4>{thesis.title}</h4>
                  <p className="supervision-entry__detail">
                    الطالب/ة: {thesis.student}
                  </p>
                  <p className="supervision-entry__detail">
                    المؤسسة: {thesis.university}
                  </p>
                  {"supervisor" in thesis && thesis.supervisor && (
                    <p className="supervision-entry__detail">
                      المشرف المذكور: {thesis.supervisor}
                    </p>
                  )}
                  {"note" in thesis && thesis.note && (
                    <p className="supervision-entry__note">{thesis.note}</p>
                  )}
                </li>
              ))}
            />
          </motion.section>
        </div>

      </div>
    </section>
  );
}
