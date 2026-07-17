import type { ReactNode } from "react";

interface TextHeadingProps {
  children: ReactNode;
}

function TextHeading({ children }: TextHeadingProps) {
  return <h2 className="catalog-card-title">{children}</h2>;
}

export default TextHeading;