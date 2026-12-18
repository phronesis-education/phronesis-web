"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-hero px-4 py-20">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold text-foreground">這個頁面暫時無法顯示</h1>
        <p className="mt-2 text-sm text-muted-foreground">請重新整理，或稍後再試一次。</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => retry()}
            className="inline-flex items-center justify-center rounded-full bg-coffee px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-coffee/90"
          >
            重試
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-coffee px-5 py-2.5 text-sm font-medium text-coffee transition hover:bg-coffee/5"
          >
            回到首頁
          </Link>
        </div>
      </div>
    </section>
  );
}
