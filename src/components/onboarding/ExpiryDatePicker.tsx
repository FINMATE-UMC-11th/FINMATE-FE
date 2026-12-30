import type { Language } from "../../types/onboarding";
import { useEffect, useRef, useState } from "react";

const weekdays = {
  ko: ["일", "월", "화", "수", "목", "금", "토"],
  en: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
  zh: ["日", "一", "二", "三", "四", "五", "六"],
};

const labels = {
  ko: { selected: "선택한 날짜", previous: "이전 달", next: "다음 달" },
  en: { selected: "Selected date", previous: "Previous month", next: "Next month" },
  zh: { selected: "已选日期", previous: "上个月", next: "下个月" },
};

function dateValue(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

type ExpiryDatePickerProps = { language: Language; value: string; onChange: (value: string) => void; label: string; placeholder: string };

export default function ExpiryDatePicker({ language, value, onChange, label, placeholder }: ExpiryDatePickerProps) {
  const [open, setOpen] = useState(false);
  const [visibleMonth, setVisibleMonth] = useState(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });
  const fieldRef = useRef<HTMLDivElement>(null);
  const locale = { ko: "ko-KR", en: "en-US", zh: "zh-CN" }[language] ?? "ko-KR";
  const copy = labels[language] ?? labels.ko;
  const firstWeekday = visibleMonth.getDay();
  const daysInMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 0).getDate();
  const cells = Array.from({ length: Math.ceil((firstWeekday + daysInMonth) / 7) * 7 }, (_, index) => {
    const day = index - firstWeekday + 1;
    return day >= 1 && day <= daysInMonth ? day : null;
  });
  const displayDate = value ? value.replaceAll("-", ".") : "";

  useEffect(() => {
    if (!open) return;
    function closeOnOutsideClick(event: PointerEvent) {
      if (!fieldRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  function changeMonth(offset: number) {
    setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + offset, 1));
  }

  return (
    <div className="expiry-picker" ref={fieldRef}>
      <label id="expiry-date-label">{label}</label>
      <button
        className="profile-input expiry-trigger"
        type="button"
        aria-labelledby="expiry-date-label"
        aria-expanded={open}
        aria-controls="expiry-calendar"
        onClick={() => {
          if (!open && value) {
            const [year, month] = value.split("-").map(Number);
            setVisibleMonth(new Date(year, month - 1, 1));
          }
          setOpen(!open);
        }}
      >
        <span className={value ? "expiry-value" : ""}>{displayDate || placeholder}</span>
        <span aria-hidden="true">▦</span>
      </button>
      {open && (
        <div className="expiry-calendar" id="expiry-calendar" role="group" aria-label={label}>
          <div className="expiry-calendar-header">
            <button type="button" aria-label={copy.previous} onClick={() => changeMonth(-1)}>‹</button>
            <strong>{new Intl.DateTimeFormat(locale, { year: "numeric", month: "long" }).format(visibleMonth)}</strong>
            <button type="button" aria-label={copy.next} onClick={() => changeMonth(1)}>›</button>
          </div>
          <div className="expiry-calendar-grid">
            {(weekdays[language] ?? weekdays.ko).map((day, index) => (
              <span className="expiry-weekday" key={index}>{day}</span>
            ))}
            {cells.map((day, index) => day ? (
              <button
                className={dateValue(visibleMonth.getFullYear(), visibleMonth.getMonth(), day) === value ? "expiry-day selected" : "expiry-day"}
                key={index}
                type="button"
                aria-label={new Intl.DateTimeFormat(locale, { year: "numeric", month: "long", day: "numeric" }).format(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), day))}
                aria-pressed={dateValue(visibleMonth.getFullYear(), visibleMonth.getMonth(), day) === value}
                onClick={() => {
                  onChange(dateValue(visibleMonth.getFullYear(), visibleMonth.getMonth(), day));
                  setOpen(false);
                }}
              >{day}</button>
            ) : <span key={index} />)}
          </div>
          <p className="expiry-selected-date">{copy.selected} · {displayDate || "—"}</p>
        </div>
      )}
    </div>
  );
}
