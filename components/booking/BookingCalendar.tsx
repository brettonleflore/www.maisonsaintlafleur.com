"use client";

import { useEffect, useMemo, useState } from "react";
import styles from "./BookingCalendar.module.css";

type Availability = {
  blockedNights: string[];
  nightlyPrices: { date: string; cents: number }[];
  minNights: number;
};

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function toISODate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function firstOfMonth(year: number, month: number): Date {
  return new Date(Date.UTC(year, month, 1));
}

function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
}

export default function BookingCalendar({
  onSelectionChange,
}: {
  onSelectionChange: (range: { startDate: string; endDate: string } | null) => void;
}) {
  const today = useMemo(() => new Date(), []);
  const [cursor, setCursor] = useState(() => firstOfMonth(today.getFullYear(), today.getMonth()));
  const [availability, setAvailability] = useState<Availability | null>(null);
  const [error, setError] = useState("");
  const [start, setStart] = useState<string | null>(null);
  const [end, setEnd] = useState<string | null>(null);

  useEffect(() => {
    const from = toISODate(cursor);
    const to = toISODate(new Date(Date.UTC(cursor.getUTCFullYear(), cursor.getUTCMonth() + 2, 1)));
    fetch(`/api/availability?from=${from}&to=${to}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.error) throw new Error(data.error);
        setAvailability(data);
        setError("");
      })
      .catch((e) => setError(e instanceof Error ? e.message : "Failed to load availability."));
  }, [cursor]);

  const blocked = useMemo(() => new Set(availability?.blockedNights ?? []), [availability]);
  const priceByDate = useMemo(() => {
    const map = new Map<string, number>();
    for (const n of availability?.nightlyPrices ?? []) map.set(n.date, n.cents);
    return map;
  }, [availability]);

  function isPast(dateStr: string): boolean {
    return dateStr < toISODate(today);
  }

  function rangeHasBlock(from: string, to: string): boolean {
    const cur = new Date(from + "T00:00:00Z");
    const endD = new Date(to + "T00:00:00Z");
    while (cur < endD) {
      if (blocked.has(toISODate(cur))) return true;
      cur.setUTCDate(cur.getUTCDate() + 1);
    }
    return false;
  }

  function handleClick(dateStr: string) {
    if (isPast(dateStr) || blocked.has(dateStr)) return;

    if (!start || (start && end)) {
      setStart(dateStr);
      setEnd(null);
      onSelectionChange(null);
      return;
    }
    if (dateStr <= start) {
      setStart(dateStr);
      setEnd(null);
      onSelectionChange(null);
      return;
    }
    if (rangeHasBlock(start, dateStr)) {
      setStart(dateStr);
      setEnd(null);
      onSelectionChange(null);
      return;
    }
    setEnd(dateStr);
    onSelectionChange({ startDate: start, endDate: dateStr });
  }

  function renderMonth(monthOffset: number) {
    const year = cursor.getUTCFullYear();
    const month = cursor.getUTCMonth() + monthOffset;
    const first = firstOfMonth(year, month);
    const numDays = daysInMonth(year, month);
    const leadingBlanks = first.getUTCDay();
    const cells: (string | null)[] = [
      ...Array(leadingBlanks).fill(null),
      ...Array.from({ length: numDays }, (_, i) =>
        toISODate(new Date(Date.UTC(year, month, i + 1)))
      ),
    ];

    return (
      <div className={styles.month} key={monthOffset}>
        <div className={styles.monthLabel}>
          {MONTH_NAMES[first.getUTCMonth()]} {first.getUTCFullYear()}
        </div>
        <div className={styles.weekdays}>
          {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </div>
        <div className={styles.days}>
          {cells.map((dateStr, i) => {
            if (!dateStr) return <span key={i} className={styles.blank} />;
            const past = isPast(dateStr);
            const isBlocked = blocked.has(dateStr);
            const inRange = start && end && dateStr >= start && dateStr < end;
            const isStart = dateStr === start;
            const isEnd = dateStr === end;
            const disabled = past || isBlocked;
            return (
              <button
                type="button"
                key={dateStr}
                disabled={disabled}
                onClick={() => handleClick(dateStr)}
                className={[
                  styles.day,
                  disabled ? styles.disabled : "",
                  inRange ? styles.inRange : "",
                  isStart || isEnd ? styles.selected : "",
                ].join(" ")}
                title={
                  disabled
                    ? "Unavailable"
                    : priceByDate.get(dateStr)
                    ? `$${(priceByDate.get(dateStr)! / 100).toFixed(0)}/night`
                    : undefined
                }
              >
                {parseInt(dateStr.slice(8), 10)}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.nav}>
        <button
          type="button"
          className={styles.navBtn}
          onClick={() => setCursor(firstOfMonth(cursor.getUTCFullYear(), cursor.getUTCMonth() - 1))}
        >
          ← Prev
        </button>
        <button
          type="button"
          className={styles.navBtn}
          onClick={() => setCursor(firstOfMonth(cursor.getUTCFullYear(), cursor.getUTCMonth() + 1))}
        >
          Next →
        </button>
      </div>
      {error && <p className={styles.error}>{error}</p>}
      <div className={styles.months}>
        {renderMonth(0)}
        {renderMonth(1)}
      </div>
      <p className={styles.hint}>
        {!start && "Select a check-in date."}
        {start && !end && "Now select a check-out date."}
        {start && end && `${start} → ${end}`}
      </p>
    </div>
  );
}
