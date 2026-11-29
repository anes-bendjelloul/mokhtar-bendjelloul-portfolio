import { motion, useReducedMotion } from "motion/react";
import ExpandableList from "../components/ExpandableList";
import {
  academicResponsibilities,
  communityActivities,
  editorialAndReviewWork,
  pedagogicalActivities,
} from "../data/activities";

const isLaboratoryResponsibility = ({
  role,
  organization,
}: (typeof academicResponsibilities)[number]) =>
  role.includes("مخبر") ||
  role.includes("فرقة بحث") ||
  organization.includes("مخبر");

const laboratoryResponsibilities =
  academicResponsibilities.filter(isLaboratoryResponsibility);
const scientificResponsibilities = academicResponsibilities.filter(
  (item) => !isLaboratoryResponsibility(item) && item.role !== "عضو",
);
const committeeResponsibilities = academicResponsibilities.filter(
  (item) =>
    item.role === "عضو" &&
    !item.organization.includes("الاتحاد الدولي") &&
    !item.organization.includes("دار الذكاء الاصطناعي"),
);
const academicMemberships = academicResponsibilities.filter(
  (item) =>
    item.organization.includes("الاتحاد الدولي") ||
    item.organization.includes("دار الذكاء الاصطناعي"),
);
const committeeActivities = communityActivities.filter(({ role }) =>
  role.includes("لجنة"),
);
const outreachActivities = communityActivities.filter(
  ({ role }) => !role.includes("لجنة"),
);

export default function AcademicActivities() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="academic-activities-section section"
      id="academic-activities"
      tabIndex={-1}
      aria-labelledby="academic-activities-title"
      data-nav-section
    >
      <div className="container">
        <motion.header
          className="section-heading academic-activities-section__heading"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: reduceMotion ? 0 : 0.5, ease: "easeOut" }}
        >
          <span className="section-heading__eyebrow">خدمة الجامعة والمجتمع</span>
          <h2 className="section-heading__title" id="academic-activities-title">
            المسؤوليات والأنشطة الأكاديمية
          </h2>
          <p className="section-heading__description">
            مسؤوليات علمية وبحثية، وأدوار تحريرية ومساهمات في الفعاليات كما
            وثقتها السيرة الذاتية.
          </p>
        </motion.header>

        <div className="academic-activity-groups">
          <ActivityGroup
            index="٠١"
            title="المسؤوليات العلمية"
            items={scientificResponsibilities.map((item) => (
              <li className="activity-entry" key={`${item.role}-${item.organization}`}>
                <h4>{item.role}</h4>
                <p>{item.organization}</p>
                {"period" in item && item.period && (
                  <span className="activity-entry__date">
                    <bdi dir="auto">{item.period}</bdi>
                  </span>
                )}
              </li>
            ))}
          />

          <ActivityGroup
            index="٠٢"
            title="إدارة وتسيير المخابر البحثية"
            items={laboratoryResponsibilities.map((item) => (
              <li className="activity-entry" key={`${item.role}-${item.organization}`}>
                <h4>{item.role}</h4>
                <p>{item.organization}</p>
                {"period" in item && item.period && (
                  <span className="activity-entry__date">
                    <bdi dir="auto">{item.period}</bdi>
                  </span>
                )}
              </li>
            ))}
          />

          <ActivityGroup
            index="٠٣"
            title="عضوية اللجان العلمية"
            items={[
              ...committeeResponsibilities.map((item) => (
                <li
                  className="activity-entry"
                  key={`${item.role}-${item.organization}`}
                >
                  <h4>{item.role}</h4>
                  <p>{item.organization}</p>
                </li>
              )),
              ...committeeActivities.map((item, index) => (
                <li
                  className="activity-entry"
                  key={`${item.role}-${index}`}
                >
                  <h4>{item.role}</h4>
                  {"event" in item && <p>{item.event}</p>}
                  {"title" in item && <p>{item.title}</p>}
                  {item.institution && <p>{item.institution}</p>}
                  {item.date && (
                    <span className="activity-entry__date">
                      <bdi dir="auto">{item.date}</bdi>
                    </span>
                  )}
                </li>
              )),
            ]}
            initialCount={4}
          />

          <ActivityGroup
            index="٠٤"
            title="المسؤوليات التحريرية"
            items={editorialAndReviewWork.map((item) => (
              <li className="activity-entry" key={`${item.role}-${item.organization}`}>
                <h4>{item.role}</h4>
                <p>{item.organization}</p>
              </li>
            ))}
            initialCount={4}
          />

          <ActivityGroup
            index="٠٥"
            title="المشاركة في تنظيم الملتقيات"
            items={pedagogicalActivities.map((item, index) => (
              <li
                className="activity-entry"
                key={`${item.role}-${item.event}-${index}`}
              >
                <h4>{item.role}</h4>
                <p>{item.event}</p>
                {"institution" in item && <p>{item.institution}</p>}
                {item.date && (
                  <span className="activity-entry__date">
                    <bdi dir="auto">{item.date}</bdi>
                  </span>
                )}
                {"note" in item && item.note && (
                  <p className="activity-entry__note">{item.note}</p>
                )}
              </li>
            ))}
            initialCount={5}
          />

          <ActivityGroup
            index="٠٦"
            title="العضويات الأكاديمية"
            items={academicMemberships.map((item) => (
              <li className="activity-entry" key={`${item.role}-${item.organization}`}>
                <h4>{item.role}</h4>
                <p>{item.organization}</p>
              </li>
            ))}
          />

          {outreachActivities.length > 0 && (
            <ActivityGroup
              index="٠٧"
              title="مساهمات علمية ومجتمعية"
              items={outreachActivities.map((item, index) => (
                <li
                  className="activity-entry"
                  key={`${item.role}-${item.institution}-${index}`}
                >
                  <h4>{item.role}</h4>
                  {"title" in item && <p>{item.title}</p>}
                  <p>{item.institution}</p>
                  {item.date && (
                    <span className="activity-entry__date">
                      <bdi dir="auto">{item.date}</bdi>
                    </span>
                  )}
                </li>
              ))}
            />
          )}
        </div>

      </div>
    </section>
  );
}

function ActivityGroup({
  index,
  title,
  items,
  initialCount = 5,
}: {
  index: string;
  title: string;
  items: React.ReactNode[];
  initialCount?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      className="activity-group"
      aria-labelledby={`activity-${index}`}
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.4, ease: "easeOut" }}
    >
      <header className="activity-group__heading">
        <span className="activity-group__index" aria-hidden="true">
          {index}
        </span>
        <h3 id={`activity-${index}`}>{title}</h3>
      </header>
      {items.length > 0 ? (
        <ExpandableList
          label={title}
          initialCount={initialCount}
          items={items}
        />
      ) : (
        <p className="activity-group__empty">
          لا تتضمن البيانات المتاحة مسؤوليات موثقة ضمن هذا التصنيف.
        </p>
      )}
    </motion.section>
  );
}
