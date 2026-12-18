"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight } from "lucide-react";
import logo from "@/assets/logo.png";
import { LineButton } from "@/components/shared/line-button";
import { COURSE_SUBMENU, NAV_ITEMS } from "@/lib/site-config";

const dropdownLink =
  "block px-5 py-2.5 text-sm text-muted-foreground transition hover:bg-cream hover:text-coffee";

function navClass(active: boolean) {
  return active ? "font-semibold text-coffee" : "text-muted-foreground hover:text-coffee";
}

function useIsActive() {
  const pathname = usePathname();
  return (href: string) =>
    href === "/articles" || href === "/courses" ? pathname.startsWith(href) : pathname === href;
}

function CoursesDropdown() {
  return (
    <div className="rounded-lg border border-border bg-card py-2 shadow-lg shadow-coffee/10">
      <Link href="/courses" className={dropdownLink}>
        課程總覽
      </Link>
      {COURSE_SUBMENU.map((section) => (
        <div key={section.label} className="group/course-category relative">
          <div className="flex cursor-default items-center justify-between px-5 py-2.5 text-sm text-muted-foreground transition group-hover/course-category:bg-cream group-hover/course-category:text-coffee">
            <span>{section.label}</span>
            <ChevronRight size={15} aria-hidden className="text-coffee/60" />
          </div>
          <div className="invisible absolute left-full top-0 w-64 pl-2 opacity-0 transition-all duration-200 group-hover/course-category:visible group-hover/course-category:opacity-100">
            <div className="overflow-hidden rounded-lg border border-border bg-card py-2 shadow-lg shadow-coffee/10">
              {section.items.map((sub) => (
                <Link key={sub.label} href={sub.href} className={dropdownLink}>
                  {sub.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      ))}
      <Link href="/courses/enrollment" className={dropdownLink}>
        報名方式及收費
      </Link>
    </div>
  );
}

export function Header() {
  const isActive = useIsActive();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2">
          <Image src={logo} alt="實聿國際教育 Phronesis Education" priority className="h-11 w-auto" />
        </Link>

        {/* 桌機選單 */}
        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          {NAV_ITEMS.map((item) =>
            item.kind === "link" ? (
              <Link key={item.label} href={item.href} className={navClass(isActive(item.href))}>
                {item.label}
              </Link>
            ) : (
              <div key={item.label} className="group relative">
                <Link
                  href={item.href}
                  className={`inline-flex items-center gap-1 ${navClass(isActive(item.href))}`}
                >
                  {item.label}
                  <ChevronDown
                    size={14}
                    className="mt-0.5 transition-transform duration-200 group-hover:rotate-180"
                  />
                </Link>
                <div
                  className={`invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 ${
                    item.kind === "courses" ? "w-64" : "w-60"
                  }`}
                >
                  {item.kind === "courses" ? (
                    <CoursesDropdown />
                  ) : (
                    <div className="overflow-hidden rounded-lg border border-border bg-card py-2 shadow-lg shadow-coffee/10">
                      {item.items.map((sub) => (
                        <Link key={sub.label} href={sub.href} className={dropdownLink}>
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ),
          )}
        </nav>

        <LineButton
          variant="text"
          className="inline-flex items-center gap-2 rounded-full bg-coffee px-4 py-2 text-sm font-medium text-primary-foreground transition hover:bg-coffee/90"
        >
          即刻諮詢
        </LineButton>
      </div>

      {/* 手機選單：橫向捲動 */}
      <nav className="no-scrollbar flex items-center gap-6 overflow-x-auto border-t border-border px-4 py-2.5 text-sm font-medium md:hidden">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={`shrink-0 ${navClass(isActive(item.href))}`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
