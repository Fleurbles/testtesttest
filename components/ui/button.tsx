import * as React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "secondary";
};

export function Button({ className = "", variant = "default", ...props }: ButtonProps) {
  const base = "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-offset-2 h-10 px-4 py-2";
  const styles = variant === "secondary"
    ? "bg-white text-neutral-800 border border-neutral-200 hover:bg-neutral-50 focus:ring-neutral-300"
    : "bg-black text-white hover:bg-neutral-800 focus:ring-black";
  return <button className={`${base} ${styles} ${className}`} {...props} />;
}
