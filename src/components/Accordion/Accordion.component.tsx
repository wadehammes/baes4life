import classNames from "classnames";
import {
  type FC,
  type PropsWithChildren,
  type ReactNode,
  useState,
} from "react";
import { useInView } from "react-intersection-observer";
import styles from "./Accordion.module.css";

interface AccordionProps {
  parentItem: ReactNode | null;
  accordionId: string | number;
  accordionLabel: string;
}

export const Accordion: FC<PropsWithChildren<AccordionProps>> = ({
  children,
  parentItem = null,
  accordionId = 0,
  accordionLabel = "",
}) => {
  const { ref, inView } = useInView({
    threshold: 0.75,
    triggerOnce: true,
  });
  const [bodyVisible, setBodyVisible] = useState(false);

  return (
    <div
      ref={ref}
      className={classNames(styles.wrapper, inView && styles.wrapperVisible)}
    >
      {parentItem ? (
        <button
          type="button"
          className={styles.toggle}
          id={`accordion-4${accordionId}`}
          aria-expanded={bodyVisible}
          aria-controls={`accordionBody-${accordionId}`}
          onClick={() => setBodyVisible(!bodyVisible)}
          aria-label={accordionLabel}
        >
          <span className={styles.parentItem}>{parentItem}</span>
          {children ? (
            <span className={styles.toggleIcon}>{bodyVisible ? "-" : "+"}</span>
          ) : null}
        </button>
      ) : null}
      {children ? (
        <section
          id={`accordionBody-${accordionId}`}
          aria-labelledby={`accordion-${accordionId}`}
          className={classNames(styles.body, bodyVisible && styles.bodyVisible)}
        >
          {children}
        </section>
      ) : null}
    </div>
  );
};
