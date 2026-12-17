import type { AnchorHTMLAttributes } from "react";
import { useNav } from "./router";

export default function Link({ href, children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const nav = useNav();
  return (
    <a
      {...rest}
      href="#"
      onClick={(e) => {
        e.preventDefault();
        nav.push(String(href));
      }}
    >
      {children}
    </a>
  );
}
