"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ThemeToggle } from "./theme-toggle"
import { ThemedLogo } from "./themed-logo"

const nav = [
  { href: "/", label: "Overview" },
  { href: "/install", label: "Install" },
  { href: "/features", label: "Features" },
]

const links = [
  { href: "https://github.com/petersenmatthew/skema", label: "GitHub" },
  { href: "https://www.npmjs.com/package/skema-core", label: "npm" },
]

export function DocsShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  const navLinks = nav.map((item) => (
    <Link
      key={item.href}
      href={item.href}
      className={
        pathname === item.href
          ? "text-foreground"
          : "text-muted-foreground transition-colors hover:text-foreground"
      }
    >
      {item.label}
    </Link>
  ))

  return (
    <div className="mx-auto flex max-w-4xl gap-16 px-6">
      <aside className="sticky top-0 hidden h-screen w-36 shrink-0 flex-col py-16 text-sm md:flex">
        <Link href="/">
          <ThemedLogo className="h-10 w-auto" />
        </Link>
        <nav className="mt-8 flex flex-col gap-2">{navLinks}</nav>
        <div className="mt-auto flex flex-col gap-2">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-muted-foreground transition-colors hover:text-foreground">
              {l.label}
            </a>
          ))}
          <div className="mt-2">
            <ThemeToggle />
          </div>
        </div>
      </aside>

      <main className="min-w-0 max-w-[600px] flex-1 py-10 md:py-16">
        <div className="mb-10 flex items-center justify-between text-sm md:hidden">
          <Link href="/">
            <ThemedLogo className="h-8 w-auto" />
          </Link>
          <nav className="flex items-center gap-5">
            {navLinks}
            <ThemeToggle />
          </nav>
        </div>
        <div className="doc">{children}</div>
        <footer className="mt-20 text-xs text-muted-foreground">
          Made by Matthew Petersen and Justin Wu
        </footer>
      </main>
    </div>
  )
}
