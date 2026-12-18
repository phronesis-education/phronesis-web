"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";
import { LineButton } from "@/components/shared/line-button";
import { COURSE_SUBMENU, NAV_ITEMS, type NavItem } from "@/lib/site-config";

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

const mobileSubLink =
  "block rounded-lg px-4 py-2.5 text-sm text-muted-foreground transition hover:bg-cream hover:text-coffee";

/** 手機選單裡一個有子選單的項目：點標題展開或收合，同時只會展開一個 */
function MobileGroup({
  item,
  active,
  open,
  onToggle,
  onNavigate,
}: {
  item: Exclude<NavItem, { kind: "link" }>;
  active: boolean;
  open: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}) {
  return (
    <li>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className={`flex w-full items-center justify-between px-4 py-3.5 text-base ${navClass(active)}`}
      >
        {item.label}
        <ChevronDown
          size={18}
          aria-hidden
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open ? (
        <div className="pb-2 pl-3">
          {item.kind === "courses" ? (
            <>
              <Link href="/courses" onClick={onNavigate} className={mobileSubLink}>
                課程總覽
              </Link>
              {COURSE_SUBMENU.map((section) => (
                <div key={section.label} className="mt-1">
                  <p className="px-4 pb-1 pt-2 text-xs font-semibold tracking-wide text-coffee/70">
                    {section.label}
                  </p>
                  {section.items.map((sub) => (
                    <Link key={sub.label} href={sub.href} onClick={onNavigate} className={mobileSubLink}>
                      {sub.label}
                    </Link>
                  ))}
                </div>
              ))}
              <Link href="/courses/enrollment" onClick={onNavigate} className={`mt-1 ${mobileSubLink}`}>
                報名方式及收費
              </Link>
            </>
          ) : (
            <>
              <Link href={item.href} onClick={onNavigate} className={mobileSubLink}>
                {item.label}總覽
              </Link>
              {item.items.map((sub) => (
                <Link key={sub.label} href={sub.href} onClick={onNavigate} className={mobileSubLink}>
                  {sub.label}
                </Link>
              ))}
            </>
          )}
        </div>
      ) : null}
    </li>
  );
}

/** 手機選單：右上角三條線按鈕，點開後從 Header 下方展開 */
function MobileMenu() {
  const [open, setOpen] = useState(false);
  // 目前展開的子選單，一次只開一個；null 代表全部收起
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const isActive = useIsActive();
  const close = () => {
    setOpen(false);
    setOpenGroup(null);
  };

  // 選單打開時：按 Esc 關閉，背景頁面不跟著捲動
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setOpenGroup(null);
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "關閉選單" : "開啟選單"}
        className="flex h-10 w-10 items-center justify-center rounded-full text-coffee transition hover:bg-cream"
      >
        {open ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
      </button>

      {open ? (
        <>
          {/* 點選單外的半透明遮罩也能關閉。Header 有 backdrop-blur，fixed 會以 Header 為準，所以用 absolute 從 Header 底部往下蓋滿一個畫面高 */}
          <div
            className="absolute inset-x-0 top-full h-dvh bg-coffee-dark/20"
            onClick={close}
            aria-hidden
          />
          <nav
            id="mobile-menu"
            aria-label="主選單"
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-77px)] overflow-y-auto border-b border-border bg-background shadow-lg shadow-coffee/10"
          >
            <ul className="divide-y divide-border px-2 py-2">
              {NAV_ITEMS.map((item) =>
                item.kind === "link" ? (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={close}
                      className={`block px-4 py-3.5 text-base ${navClass(isActive(item.href))}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ) : (
                  <MobileGroup
                    key={item.label}
                    item={item}
                    active={isActive(item.href)}
                    open={openGroup === item.label}
                    onToggle={() =>
                      setOpenGroup((current) => (current === item.label ? null : item.label))
                    }
                    onNavigate={close}
                  />
                ),
              )}
            </ul>
          </nav>
        </>
      ) : null}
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

        <div className="flex items-center gap-2">
          <LineButton
            variant="text"
            className="inline-flex items-center gap-2 rounded-full bg-coffee px-4 py-2 text-sm font-medium text-primary-foreground transition hover:bg-coffee/90"
          >
            即刻諮詢
          </LineButton>
          <MobileMenu />
        </div>
      </div>

    </header>
  );
}
