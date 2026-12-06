import classNames from "classnames";
import parse from "html-react-parser";
import Image from "next/image";
import layout from "src/components/Layout/Layout.module.css";
import { ourStoryText } from "src/components/OurStory/OurStory";
import { H2, P } from "src/components/Typography/Typography.component";
import styles from "./OurStory.module.css";

export const OurStory = () => {
  return (
    <section
      className={classNames(layout.section, styles.section)}
      id="our-story"
    >
      <div className={styles.inner}>
        <div className={classNames(layout.contentContainer, styles.story)}>
          <H2>
            Our story <span>(according to ChatGPT)</span>
          </H2>
          {ourStoryText.map((paragraph) => (
            <P key={paragraph}>{parse(paragraph)}</P>
          ))}
          <Image
            src="/icons/birds-of-paradise.svg"
            height={64}
            width={64}
            alt=""
            role="presentation"
          />
        </div>
      </div>
    </section>
  );
};
