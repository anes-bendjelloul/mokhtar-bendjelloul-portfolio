import { motion, useReducedMotion } from "motion/react";
import ExpandableList from "../components/ExpandableList";
import {
  digitalTeachingResources,
  universityTeaching,
} from "../data/teaching";

const levels = [
  {
    id: "licence",
    label: "الليسانس",
    number: "٠١",
    matches: (level: string) => level.includes("الليسانس"),
  },
  {
    id: "masters",
    label: "الماستر",
    number: "٠٢",
    matches: (level: string) => level.includes("الماستر"),
  },
  {
    id: "doctoral",
    label: "الدكتوراه",
    number: "٠٣",
    matches: (level: string) => level.includes("الدكتوراه"),
  },
] as const;

export default function Teaching() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="teaching-section section"
      id="teaching"
      aria-labelledby="teaching-title"
    >
      <div className="container">
        <motion.header
          className="section-heading teaching-section__heading"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: reduceMotion ? 0 : 0.5, ease: "easeOut" }}
        >
          <span className="section-heading__eyebrow">التدريس الجامعي</span>
          <h2 className="section-heading__title" id="teaching-title">
            التدريس
          </h2>
          <p className="section-heading__description">
            المقاييس والمواد التعليمية الموثقة في السيرة الذاتية، مرتبة بحسب
            الأطوار الجامعية.
          </p>
        </motion.header>

        <div className="teaching-levels">
          {levels.map((level, index) => {
            const courses = universityTeaching.filter((course) =>
              level.matches(course.level),
            );

            return (
              <motion.section
                className="teaching-level"
                key={level.id}
                aria-labelledby={`teaching-level-${level.id}`}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.42,
                  delay: reduceMotion ? 0 : index * 0.07,
                  ease: "easeOut",
                }}
              >
                <header className="teaching-level__heading">
                  <span className="teaching-level__number" aria-hidden="true">
                    {level.number}
                  </span>
                  <div>
                    <span className="teaching-level__eyebrow">
                      الطور الجامعي
                    </span>
                    <h3 id={`teaching-level-${level.id}`}>{level.label}</h3>
                  </div>
                </header>

                {courses.length > 0 ? (
                  <ul className="teaching-course-list">
                    {courses.map((course) => (
                      <li
                        className="teaching-course"
                        key={`${course.course}-${course.period}`}
                      >
                        <div>
                          <h4>{course.course}</h4>
                          <p className="teaching-course__format">
                            {course.format}
                          </p>
                          {"cohort" in course && (
                            <p className="teaching-course__cohort">
                              {course.cohort}
                            </p>
                          )}
                          {"cohorts" in course && (
                            <p className="teaching-course__cohort">
                              {course.cohorts.join("، ")}
                            </p>
                          )}
                        </div>
                        <span className="teaching-course__period">
                          <bdi dir="ltr">{course.period}</bdi>
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="teaching-level__empty">
                    لا تتضمن البيانات المتاحة مقاييس لهذا الطور.
                  </p>
                )}
              </motion.section>
            );
          })}
        </div>

        <section
          className="teaching-resources"
          aria-labelledby="teaching-resources-title"
        >
          <header className="teaching-resources__heading">
            <span className="teaching-resources__eyebrow">مواد موثقة</span>
            <h3 id="teaching-resources-title">الموارد التعليمية</h3>
          </header>
          <ExpandableList
            label="الموارد التعليمية"
            initialCount={3}
            items={digitalTeachingResources.map((resource) => (
              <li className="teaching-resource" key={resource.title}>
                <div>
                  <h4>{resource.title}</h4>
                  <p>
                    {"type" in resource ? `${resource.type} · ` : ""}
                    {resource.platform}
                  </p>
                </div>
              </li>
            ))}
          />
        </section>
      </div>
    </section>
  );
}
