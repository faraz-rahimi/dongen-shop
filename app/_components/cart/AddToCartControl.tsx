"use client";

import {
  useCallback,
  useEffect,
  useRef,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { useCartStore } from "@/app/_store/cartStore";
import { primaryButtonClass } from "../ui/styles";

const HOLD_DELAY_MS = 400;
const REPEAT_INTERVAL_MS = 120;
const countFormatter = new Intl.NumberFormat("fa-IR");

type AddToCartControlProps = {
  productId: string;
  productName: string;
  variant?: "card" | "detail";
};

type HoldRepeatButtonProps = {
  label: string;
  className: string;
  onTrigger: () => void;
  children: ReactNode;
};

function HoldRepeatButton({
  label,
  className,
  onTrigger,
  children,
}: HoldRepeatButtonProps) {
  const holdTimeoutRef = useRef<number | null>(null);
  const repeatIntervalRef = useRef<number | null>(null);
  const activePointerRef = useRef<number | null>(null);

  const stopRepeating = useCallback(() => {
    if (holdTimeoutRef.current !== null) {
      window.clearTimeout(holdTimeoutRef.current);
      holdTimeoutRef.current = null;
    }
    if (repeatIntervalRef.current !== null) {
      window.clearInterval(repeatIntervalRef.current);
      repeatIntervalRef.current = null;
    }
    activePointerRef.current = null;
  }, []);

  useEffect(() => stopRepeating, [stopRepeating]);

  function handlePointerDown(event: ReactPointerEvent<HTMLButtonElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (activePointerRef.current !== null) return;

    activePointerRef.current = event.pointerId;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Pointer capture is not available in every environment (e.g. jsdom).
    }

    onTrigger();
    holdTimeoutRef.current = window.setTimeout(() => {
      holdTimeoutRef.current = null;
      repeatIntervalRef.current = window.setInterval(
        onTrigger,
        REPEAT_INTERVAL_MS,
      );
    }, HOLD_DELAY_MS);
  }

  function handleClick(event: ReactMouseEvent<HTMLButtonElement>) {
    // Pointer presses are handled on pointerdown so holding can repeat.
    // Keyboard activation (Enter/Space) arrives as a click with detail 0.
    if (event.detail === 0) onTrigger();
  }

  return (
    <button
      aria-label={label}
      className={`${className} touch-manipulation select-none`}
      onClick={handleClick}
      onContextMenu={(event) => event.preventDefault()}
      onLostPointerCapture={stopRepeating}
      onBlur={stopRepeating}
      onPointerCancel={stopRepeating}
      onPointerDown={handlePointerDown}
      onPointerUp={stopRepeating}
      type="button"
    >
      {children}
    </button>
  );
}

const stepIconClass = "h-[1.1rem] w-[1.1rem]";

export function AddToCartControl({
  productId,
  productName,
  variant = "card",
}: AddToCartControlProps) {
  const quantity = useCartStore((state) => state.items[productId] ?? 0);
  const addItem = useCartStore((state) => state.addItem);
  const incrementItem = useCartStore((state) => state.incrementItem);
  const decrementItem = useCartStore((state) => state.decrementItem);
  const isDetail = variant === "detail";

  const buttonClassName = isDetail
    ? "relative z-10 inline-flex h-12 min-w-0 flex-1 cursor-pointer items-center justify-center rounded-lg bg-emerald-800 px-4 text-[clamp(0.85rem,3.8vw,1rem)] font-bold leading-none text-white shadow-sm shadow-emerald-900/20 transition-all duration-200 hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 active:scale-[0.99] dark:bg-emerald-600 dark:hover:bg-emerald-500 dark:focus-visible:outline-emerald-400 sm:max-w-md"
    : `${primaryButtonClass} relative z-10 w-full sm:w-auto`;

  if (quantity === 0) {
    return (
      <button
        className={buttonClassName}
        onClick={() => addItem(productId)}
        type="button"
      >
        {isDetail ? "افزودن به سبد خرید" : "افزودن به سبد"}
      </button>
    );
  }

  const stepperClassName = isDetail
    ? "flex h-12 min-w-0 flex-1 items-center justify-between rounded-lg border border-emerald-700/25 bg-emerald-50 px-1.5 shadow-sm shadow-emerald-900/10 dark:border-emerald-400/25 dark:bg-emerald-900/50 sm:max-w-md"
    : "flex h-11 w-full items-center justify-between rounded-full border border-emerald-700/25 bg-emerald-50 px-1 shadow-sm shadow-emerald-900/10 dark:border-emerald-400/25 dark:bg-emerald-900/50 sm:w-auto";

  const stepButtonClassName = isDetail
    ? "inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-md text-emerald-800 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-emerald-700 active:bg-emerald-100 dark:text-emerald-200 dark:hover:bg-emerald-950/60 dark:focus-visible:outline-emerald-400 dark:active:bg-emerald-950"
    : "inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-emerald-800 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-emerald-700 active:bg-emerald-100 dark:text-emerald-200 dark:hover:bg-emerald-950/60 dark:focus-visible:outline-emerald-400 dark:active:bg-emerald-950";

  const countClassName = isDetail
    ? "min-w-10 px-2 text-center text-[clamp(0.95rem,4vw,1.1rem)] font-black leading-none text-emerald-950 tabular-nums dark:text-emerald-50"
    : "min-w-8 px-1.5 text-center text-[clamp(0.85rem,3.6vw,1rem)] font-black leading-none text-emerald-950 tabular-nums dark:text-emerald-50";

  return (
    <div
      aria-label={`تعداد ${productName} در سبد خرید`}
      className={`relative z-10 ${stepperClassName}`}
      role="group"
    >
      <HoldRepeatButton
        className={stepButtonClassName}
        label={`کاهش تعداد ${productName}`}
        onTrigger={() => decrementItem(productId)}
      >
        <svg
          aria-hidden="true"
          className={stepIconClass}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="2.2"
          viewBox="0 0 24 24"
        >
          <path d="M5 12h14" />
        </svg>
      </HoldRepeatButton>

      <span aria-live="polite" className={countClassName}>
        {countFormatter.format(quantity)}
      </span>

      <HoldRepeatButton
        className={stepButtonClassName}
        label={`افزایش تعداد ${productName}`}
        onTrigger={() => incrementItem(productId)}
      >
        <svg
          aria-hidden="true"
          className={stepIconClass}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="2.2"
          viewBox="0 0 24 24"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
      </HoldRepeatButton>
    </div>
  );
}
