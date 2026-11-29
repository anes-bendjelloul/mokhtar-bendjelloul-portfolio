import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { contactInformation } from "../data/contact";

const reveal = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.18 },
  transition: { duration: 0.42, ease: "easeOut" as const },
};

export default function Contact() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="contact-section section"
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-title"
      data-nav-section
    >
      <div className="container">
        <motion.header
          className="section-heading contact-section__heading"
          {...(reduceMotion ? { initial: false } : reveal)}
        >
          <span className="section-heading__eyebrow">بيانات التواصل</span>
          <h2 className="section-heading__title" id="contact-title">
            اتصل بنا
          </h2>
          <p className="section-heading__description">
            للتواصل الأكاديمي، يُرجى استخدام البريد الإلكتروني المهني.
          </p>
        </motion.header>

        <div className="contact-layout">
          <motion.address
            className="contact-professional"
            {...(reduceMotion ? { initial: false } : reveal)}
          >
            <span className="contact-professional__label">
              {contactInformation.professionalEmail.label}
            </span>
            <motion.a
              className="contact-professional__link"
              href={contactInformation.professionalEmail.href}
              whileHover={reduceMotion ? undefined : { x: -3 }}
              transition={{ duration: reduceMotion ? 0 : 0.18 }}
            >
              <bdi dir="ltr">{contactInformation.professionalEmail.value}</bdi>
              <span aria-hidden="true">↗</span>
            </motion.a>
          </motion.address>

          <div className="contact-groups">
            <ContactGroup title="البريد الإلكتروني الشخصي">
              {contactInformation.personalEmails.map((email) => (
                <ContactLink
                  key={email.value}
                  href={email.href}
                  value={email.value}
                  reduceMotion={reduceMotion}
                />
              ))}
            </ContactGroup>

            <ContactGroup title="الهاتف النقال" className="contact-group--mobile">
              {contactInformation.mobilePhones.map((phone) => (
                <ContactLink
                  key={phone.value}
                  href={phone.href}
                  value={phone.value}
                  reduceMotion={reduceMotion}
                />
              ))}
            </ContactGroup>

            <ContactGroup title="الهاتف الثابت">
              <ContactLink
                href={contactInformation.landline.href}
                value={contactInformation.landline.value}
                reduceMotion={reduceMotion}
              />
            </ContactGroup>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactGroup({
  title,
  className = "",
  children,
}: {
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <address className={`contact-group ${className}`}>
      <h3>{title}</h3>
      <div className="contact-group__links">{children}</div>
    </address>
  );
}

function ContactLink({
  href,
  value,
  reduceMotion,
}: {
  href: string;
  value: string;
  reduceMotion: boolean | null;
}) {
  return (
    <motion.a
      href={href}
      whileHover={reduceMotion ? undefined : { x: -2 }}
      transition={{ duration: reduceMotion ? 0 : 0.16 }}
    >
      <bdi dir="ltr">{value}</bdi>
    </motion.a>
  );
}
