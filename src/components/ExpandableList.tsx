import { motion, useReducedMotion } from "motion/react";
import { useId, useState } from "react";
import type { ReactNode } from "react";

interface ExpandableListProps {
  items: readonly ReactNode[];
  label: string;
  initialCount?: number;
  ordered?: boolean;
  listClassName?: string;
}

export default function ExpandableList({
  items,
  label,
  initialCount = 5,
  ordered = false,
  listClassName,
}: ExpandableListProps) {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const reduceMotion = useReducedMotion();
  const visibleItems = items.slice(0, initialCount);
  const additionalItems = items.slice(initialCount);
  const MotionList = ordered ? motion.ol : motion.ul;
  const listClass = ["expandable-list__items", listClassName]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="expandable-list">
      <MotionList
        className={listClass}
        aria-label={label}
        layout
        transition={{
          duration: reduceMotion ? 0 : 0.22,
          ease: "easeOut",
        }}
      >
        {visibleItems}
      </MotionList>

      {additionalItems.length > 0 && (
        <>
          <MotionList
            className={`${listClass} expandable-list__items--additional`}
            id={listId}
            aria-label={`${label}، بقية العناصر`}
            aria-hidden={!expanded}
            inert={!expanded}
            initial={false}
            layout
            animate={{
              height: expanded ? "auto" : 0,
              opacity: expanded ? 1 : 0,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.28,
              ease: "easeInOut",
            }}
          >
            {additionalItems}
          </MotionList>
          <button
            className="expandable-list__toggle"
            type="button"
            aria-expanded={expanded}
            aria-controls={listId}
            onClick={() => setExpanded((current) => !current)}
          >
            {expanded ? "عرض أقل" : "عرض المزيد"}
            <span aria-hidden="true">{expanded ? "−" : "+"}</span>
          </button>
        </>
      )}
    </div>
  );
}
