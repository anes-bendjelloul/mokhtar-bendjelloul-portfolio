import { motion, useReducedMotion } from "motion/react";

type ActionLinkProps = {
  href: string;
  label: string;
  icon: string;
  variant: "primary" | "text";
};

export default function ActionLink({
  href,
  label,
  icon,
  variant,
}: ActionLinkProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.a
      className={`button button--${variant}`}
      href={href}
      whileHover={reduceMotion ? undefined : { y: -2 }}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      transition={{ duration: reduceMotion ? 0 : 0.18 }}
    >
      {label}
      <span aria-hidden="true">{icon}</span>
    </motion.a>
  );
}
