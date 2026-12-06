import classNames from "classnames";
import { Countdown } from "src/components/Countdown/Countdown.component";
import layout from "src/components/Layout/Layout.module.css";
import styles from "./Footer.module.css";

export const Footer = () => {
  return (
    <footer className={classNames(layout.section, styles.footer)}>
      <p>Jen &amp; Wade said &quot;I do&quot; on April 21st, 2024</p>
      <Countdown
        color="dark"
        animate={false}
        mode="since"
        ringLabel="SAID I DO"
      />
    </footer>
  );
};
