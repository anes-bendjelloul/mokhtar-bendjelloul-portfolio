import { motion, useReducedMotion } from "motion/react";
import ActionLink from "./ActionLink";
import {
  homepageActions,
  homepageIntroduction,
  homepageResearchDimensions,
} from "../data/homepage";
import { profile } from "../data/profile";
import professorPortrait from "../../images/mokhtar-bendjelloul.jpg";

const entrance = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: "easeOut" as const },
  },
};

const staggered = {
  hidden: {},
  visible: {
    transition: { delayChildren: 0.08, staggerChildren: 0.075 },
  },
};

export default function HomeHero() {
  const reduceMotion = useReducedMotion();
  const [givenName, ...familyName] = profile.name.split(" ");

  return (
    <motion.section
      className="home-hero"
      id="home"
      tabIndex={-1}
      aria-labelledby="hero-title"
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
      variants={staggered}
    >
      <motion.div className="container home-hero__layout" variants={staggered}>
        <motion.div className="home-hero__content" variants={staggered}>
          <motion.p className="home-hero__eyebrow" variants={entrance}>
            <span className="home-hero__eyebrow-line" aria-hidden="true" />
            محفظة أكاديمية
          </motion.p>

          <motion.h1
            className="home-hero__title"
            id="hero-title"
            variants={entrance}
          >
            {givenName} <span>{familyName.join(" ")}</span>
          </motion.h1>

          <motion.p className="home-hero__subtitle" variants={entrance}>
            {profile.academicRank} وباحث في اللسانيات العربية والدراسات اللغوية.
          </motion.p>

          <motion.p className="home-hero__summary" variants={entrance}>
            {homepageIntroduction}
          </motion.p>

          <motion.ul
            className="research-pillars"
            aria-label="محاور الاهتمام البحثي"
            variants={staggered}
          >
            {homepageResearchDimensions.map((dimension) => (
              <motion.li key={dimension} variants={entrance}>
                {dimension}
              </motion.li>
            ))}
          </motion.ul>

          <motion.div className="home-hero__actions" variants={entrance}>
            {homepageActions.map((action) => (
              <ActionLink key={action.href} {...action} />
            ))}
          </motion.div>

          <motion.div className="home-hero__affiliation" variants={entrance}>
            <span className="home-hero__affiliation-mark" aria-hidden="true" />
            <span>{profile.institution}</span>
          </motion.div>
        </motion.div>

        <motion.div
          className="home-hero__visual"
          variants={entrance}
          whileHover={reduceMotion ? undefined : { y: -3 }}
        >
          <figure className="hero-portrait">
            <img
              className="hero-portrait__image"
              src={professorPortrait}
              alt="الأستاذ مختار بن جلول"
              width="1080"
              height="1080"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
            <span className="hero-portrait__frame" aria-hidden="true" />
          </figure>
          <p className="home-hero__visual-note">
            اللسان العربي <span aria-hidden="true">—</span> من الدرس إلى المعالجة
          </p>
        </motion.div>
      </motion.div>
      <span className="home-hero__folio" aria-hidden="true">
        ملف أكاديمي
      </span>
    </motion.section>
  );
}
