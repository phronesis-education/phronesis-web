import Link from "next/link";
import { FacebookIcon, InstagramIcon, LineIcon, ThreadsIcon } from "@/components/shared/icons";
import { NAV_ITEMS, SOCIAL_LINKS } from "@/lib/site-config";

const SOCIAL_ITEMS = [
  { label: "LINE", href: SOCIAL_LINKS.line, Icon: LineIcon },
  { label: "Instagram", href: SOCIAL_LINKS.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: SOCIAL_LINKS.facebook, Icon: FacebookIcon },
  { label: "Threads", href: SOCIAL_LINKS.threads, Icon: ThreadsIcon },
].flatMap((item) => (item.href ? [{ ...item, href: item.href }] : [])); // 還沒有網址的不顯示

/** 年份在 build 時決定並快取（Cache Components 不允許在一般 Server Component 直接讀取現在時間） */
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="bg-coffee-dark">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-6 text-center md:py-8">
        <div className="flex items-center gap-3">
          {SOCIAL_ITEMS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F8F5EE]/25 bg-white/5 text-[#F8F5EE]/80 transition hover:-translate-y-0.5 hover:border-[#E1AD63] hover:bg-[#E1AD63] hover:text-coffee-dark"
            >
              <Icon />
            </a>
          ))}
        </div>
        <nav className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#F8F5EE]/75">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-[#E1AD63]">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-4 text-xs text-[#F8F5EE]/55">
          © <CopyrightYear /> Phronesis Education. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
