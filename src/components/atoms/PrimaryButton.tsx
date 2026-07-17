import type { ReactNode } from "react";
import { Link } from "react-router-dom";

interface PrimaryButtonProps {
  to: string;
  children: ReactNode;
}

function PrimaryButton({ to, children }: PrimaryButtonProps) {
  return (
    <Link to={to} className="catalog-button">
      {children}
    </Link>
  );
}

export default PrimaryButton;