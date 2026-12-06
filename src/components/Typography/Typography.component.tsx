import classNames from "classnames";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import styles from "./Typography.module.css";

type TypographyProps = {
  children: ReactNode;
  className?: string;
};

export const H1 = ({ children, className }: TypographyProps) => (
  <h1 className={classNames(styles.h1, className)}>{children}</h1>
);

export const H2 = ({ children, className }: TypographyProps) => (
  <h2 className={classNames(styles.h2, className)}>{children}</h2>
);

export const HeroSubText = ({ children, className }: TypographyProps) => (
  <p className={classNames(styles.heroSubText, className)}>{children}</p>
);

export const P = ({ children, className }: TypographyProps) => (
  <p className={classNames(styles.paragraph, className)}>{children}</p>
);

export const ButtonLink = ({
  className,
  ...props
}: ComponentPropsWithoutRef<"a">) => (
  <a className={classNames(styles.buttonLink, className)} {...props} />
);
