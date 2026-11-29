import { motion, useReducedMotion } from "motion/react";
import {
  internationalConferencePresentations,
  nationalConferencePresentations,
} from "../data/activities";
import { academicResponsibilities } from "../data/activities";
import { researchFieldGroups, researchFields, researchProjects } from "../data/research";

type ConferenceContribution =
  | (typeof nationalConferencePresentations)[number]
  | (typeof internationalConferencePresentations)[number];

function ConferenceList({
  contributions,
  label,
}: {
  contributions: readonly ConferenceContribution[];
  label: string;
}) {
  return (
    <div className="conference-group">
      <h4 className="conference-group__title">{label}</h4>
      <ol className="conference-list">
        {contributions.map((contribution, index) => (
          <li className="conference-list__item" key={`${contribution.title}-${index}`}>
            <span className="conference-list__index" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              {"role" in contribution && contribution.role && (
                <p className="conference-list__role">{contribution.role}</p>
              )}
              <h5>{contribution.title}</h5>
              {contribution.event && (
                <p className="conference-list__event">{contribution.event}</p>
              )}
              {"institution" in contribution && contribution.institution && (
                <p className="conference-list__meta">{contribution.institution}</p>
              )}
              {contribution.date &&
                !("note" in contribution && contribution.note) && (
                <p className="conference-list__meta">{contribution.date}</p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Research() {
  const reduceMotion = useReducedMotion();
  const laboratoryResponsibilities = academicResponsibilities.filter(
    ({ role, organization }) =>
      role.includes("مخبر") || organization.includes("مخبر"),
  );

  return (
    <section
      className="research-section section"
      id="research"
      tabIndex={-1}
      aria-labelledby="research-title"
      data-nav-section
    >
      <div className="container">
        <motion.header
          className="section-heading research-section__heading"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: reduceMotion ? 0 : 0.5, ease: "easeOut" }}
        >
          <span className="section-heading__eyebrow">محاور البحث ومشروعاته</span>
          <h2 className="section-heading__title" id="research-title">
            البحث العلمي
          </h2>
          <p className="section-heading__description">
            مسار يصل مباحث اللغة العربية وأسئلتها بآفاق اللسانيات الحاسوبية وتقنيات اللغة.
          </p>
        </motion.header>

        <div className="research-fields" aria-label="مجالات البحث العلمي">
          {researchFieldGroups.map((group, groupIndex) => (
            <motion.section
              className={`research-field-group research-field-group--${group.id}`}
              key={group.id}
              aria-labelledby={`${group.id}-title`}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : groupIndex * 0.08,
                ease: "easeOut",
              }}
            >
              <header className="research-field-group__heading">
                <span className="research-field-group__index" aria-hidden="true">
                  {String(groupIndex + 1).padStart(2, "0")}
                </span>
                <h3 id={`${group.id}-title`}>{group.title}</h3>
                <p>{group.framing}</p>
              </header>
              <ol className="research-field-list">
                {researchFields
                  .filter((field) => field.group === group.id)
                  .map((field, fieldIndex) => (
                    <li className="research-field" key={field.title}>
                      <span className="research-field__mark" aria-hidden="true">
                        {String(fieldIndex + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h4>{field.title}</h4>
                        <p>{field.description}</p>
                      </div>
                    </li>
                  ))}
              </ol>
            </motion.section>
          ))}
          <div className="research-fields__bridge" aria-hidden="true">
            <span>من الدرس اللغوي</span>
            <span className="research-fields__bridge-line" />
            <span>إلى تقنيات اللغة</span>
          </div>
        </div>

        <motion.section
          className="research-projects"
          aria-labelledby="research-projects-title"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: reduceMotion ? 0 : 0.5, ease: "easeOut" }}
        >
          <header className="research-subsection-heading">
            <span className="section-heading__eyebrow">المشروعات والفرق</span>
            <h3 id="research-projects-title">مشروعات بحثية</h3>
          </header>

          <ol className="research-project-list">
            {researchProjects.map((project, index) => (
              <li className="research-project" key={`${project.title}-${project.period ?? project.role}`}>
                <span className="research-project__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="research-project__body">
                  <div className="research-project__meta">
                    <span>{project.role}</span>
                    {project.period && <span>{project.period}</span>}
                  </div>
                  <h4>{project.title}</h4>
                  {"projectLead" in project && project.projectLead && (
                    <p>برئاسة {project.projectLead}</p>
                  )}
                  {"student" in project && project.student && (
                    <p>الطالب: {project.student}</p>
                  )}
                  {"status" in project && project.status && (
                    <p>{project.status}</p>
                  )}
                  {"team" in project && project.team && (
                    <ul className="research-project__team">
                      {project.team.map((member) => (
                        <li key={member}>{member}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>

          {laboratoryResponsibilities.length > 0 && (
            <div className="laboratory-responsibilities">
              <h4>مسؤوليات مخبرية</h4>
              <ul>
                {laboratoryResponsibilities.map((responsibility) => (
                  <li key={`${responsibility.role}-${responsibility.organization}`}>
                    <span>{responsibility.role}</span>
                    <div>
                      <p>{responsibility.organization}</p>
                      {"period" in responsibility && responsibility.period && (
                        <small>{responsibility.period}</small>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.section>

        <motion.section
          className="conference-contributions"
          aria-labelledby="conference-contributions-title"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: reduceMotion ? 0 : 0.5, ease: "easeOut" }}
        >
          <header className="research-subsection-heading">
            <span className="section-heading__eyebrow">المشاركة العلمية</span>
            <h3 id="conference-contributions-title">مداخلات وملتقيات علمية</h3>
          </header>
          <div className="conference-groups">
            <ConferenceList
              contributions={nationalConferencePresentations}
              label="مداخلات وطنية"
            />
            <ConferenceList
              contributions={internationalConferencePresentations}
              label="مداخلات دولية"
            />
          </div>
        </motion.section>
      </div>
    </section>
  );
}
