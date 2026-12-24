"use client";

import { useTheme } from "next-themes";
import type { MouseEvent } from "react";
import { flushSync } from "react-dom";

import { MoonIcon } from "@/components/icons/MoonIcon";
import { SunIcon } from "@/components/icons/SunIcon";

import { runCircularTransition } from "./runCircularTransition";

const ICON_CLASS_NAME = "transition-transform duration-500 group-hover:rotate-40";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
    const nextTheme = resolvedTheme === "light" ? "dark" : "light";
    // flushSync aplica o tema na hora, para a transição capturar o resultado
    runCircularTransition(event.currentTarget, () => flushSync(() => setTheme(nextTheme)));
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Trocar tema"
      className="group grid size-9.5 flex-none place-items-center rounded-full border border-line bg-card"
    >
      {/* O CSS escolhe o ícone, evitando diferença entre servidor e navegador */}
      <SunIcon className={`${ICON_CLASS_NAME} light:hidden`} />
      <MoonIcon className={`${ICON_CLASS_NAME} hidden light:block`} />
    </button>
  );
}
