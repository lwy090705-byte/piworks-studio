"use client";

import { useEffect } from "react";

/** Keeps the document language in step with the language of a server-rendered page. */
export default function LangSync({ lang }: { lang: string }) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return null;
}
