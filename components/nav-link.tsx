"use client";

import Link, { LinkProps } from "next/link";
import { ComponentPropsWithoutRef, forwardRef } from "react";

/**
 * NavLink wraps next/link with the canary-only `transitionTypes` prop so we
 * stop sprinkling `@ts-expect-error` across every Link in the codebase.
 * When Next 16+ types catch up the cast can be deleted.
 */

type Direction = "nav-forward" | "nav-back";

type NavLinkProps = LinkProps &
  Omit<ComponentPropsWithoutRef<"a">, keyof LinkProps> & {
    transitionTypes?: Direction[];
  };

export const NavLink = forwardRef<HTMLAnchorElement, NavLinkProps>(
  function NavLink(props, ref) {
    return <Link ref={ref} {...(props as LinkProps)} />;
  }
);
