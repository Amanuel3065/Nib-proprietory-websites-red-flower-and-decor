"use client";

import { useEffect } from "react";
import { useLanguage } from "@/context/language-context";

/** Syncs `<html lang>` with the selected locale for a11y and font rules. */
export function DocumentLang() {
  const { locale } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = locale === "am" ? "am" : "en";
  }, [locale]);

  return null;
}
