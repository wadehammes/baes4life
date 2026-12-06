import { type RenderOptions, render } from "@testing-library/react";
import type { ReactElement } from "react";
import "src/styles/globals.css";

const Providers = ({ children }: { children: React.ReactNode }) => children;

const customRender = (
  ui: ReactElement,
  options?: Omit<RenderOptions, "queries">,
) => render(ui, { wrapper: Providers, ...options });

export * from "@testing-library/react";

export { customRender as render };
