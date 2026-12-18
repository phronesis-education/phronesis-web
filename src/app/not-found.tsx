import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-hero px-4 py-20">
      <div className="max-w-md text-center">
        <p className="text-7xl font-bold text-coffee">404</p>
        <h1 className="mt-4 text-xl font-semibold text-foreground">找不到這個頁面</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          這個頁面可能已經移除或換了網址，可以回到首頁重新找找看。
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-coffee px-6 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-coffee/90"
        >
          回到首頁
        </Link>
      </div>
    </section>
  );
}
