"use client";

import type { PropsWithChildrenOnly } from "src/@types/react";
import layout from "src/components/Layout/Layout.module.css";

export const PageContainer = ({ children }: PropsWithChildrenOnly) => (
  <div className={layout.content}>{children}</div>
);
