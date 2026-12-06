import classNames from "classnames";
import parse from "html-react-parser";
import ReactMarkdown from "react-markdown";
import { Accordion } from "src/components/Accordion/Accordion.component";
import { details } from "src/components/Details/Details";
import layout from "src/components/Layout/Layout.module.css";
import { H2 } from "src/components/Typography/Typography.component";
import styles from "./Details.module.css";

export const Details = () => (
  <section className={classNames(layout.section, styles.section)} id="details">
    <div className={styles.column}>
      <H2 className={styles.heading}>The juicy details</H2>
    </div>
    <div className={styles.column}>
      {details.map((detail) => (
        <Accordion
          key={detail.id}
          parentItem={parse(detail.parentItem)}
          accordionId={detail.id}
          accordionLabel={detail.label}
        >
          <div className={detail.id}>
            <ReactMarkdown
              components={{
                a({ href, ...rest }) {
                  return <a href={href?.replaceAll("&amp;", "&")} {...rest} />;
                },
              }}
            >
              {detail.markdown}
            </ReactMarkdown>
          </div>
        </Accordion>
      ))}
    </div>
  </section>
);
