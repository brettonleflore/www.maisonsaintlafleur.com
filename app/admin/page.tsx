"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import styles from "./admin.module.css";

type Block = { id: number; start_date: string; end_date: string; source: string; note: string | null };
type Override = { id: number; start_date: string; end_date: string; price_cents: number; label: string | null };
type IcalSource = { id: number; label: string; url: string; last_synced_at: string | null; last_sync_error: string | null };
type Booking = {
  id: number;
  start_date: string;
  end_date: string;
  guests: number;
  guest_name: string;
  guest_email: string;
  message: string | null;
  amount_cents: number;
  status: string;
  created_at: string;
};

const money = (cents: number) => `$${(cents / 100).toFixed(2)}`;

async function api<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...options,
    headers: { "Content-Type": "application/json", ...options?.headers },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error ?? "Request failed.");
  return data;
}

export default function AdminDashboard() {
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Maison St. LaFleur — Admin</h1>
        <button className={styles.logoutBtn} onClick={logout}>
          Log Out
        </button>
      </div>
      <div className={styles.grid}>
        <PricingCard />
        <BlocksCard />
        <IcalCard />
        <BookingsCard />
      </div>
    </div>
  );
}

function PricingCard() {
  const [base, setBase] = useState("");
  const [cleaning, setCleaning] = useState("");
  const [minNights, setMinNights] = useState("");
  const [overrides, setOverrides] = useState<Override[]>([]);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [ovStart, setOvStart] = useState("");
  const [ovEnd, setOvEnd] = useState("");
  const [ovPrice, setOvPrice] = useState("");
  const [ovLabel, setOvLabel] = useState("");

  const load = useCallback(async () => {
    try {
      const data = await api<{
        basePriceCents: number;
        cleaningFeeCents: number;
        minNights: number;
        overrides: Override[];
      }>("/api/admin/pricing");
      setBase((data.basePriceCents / 100).toString());
      setCleaning((data.cleaningFeeCents / 100).toString());
      setMinNights(data.minNights.toString());
      setOverrides(data.overrides);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load pricing.");
    }
  }, []);

  useEffect(() => {
    let ignore = false;
    api<{
      basePriceCents: number;
      cleaningFeeCents: number;
      minNights: number;
      overrides: Override[];
    }>("/api/admin/pricing")
      .then((data) => {
        if (ignore) return;
        setBase((data.basePriceCents / 100).toString());
        setCleaning((data.cleaningFeeCents / 100).toString());
        setMinNights(data.minNights.toString());
        setOverrides(data.overrides);
      })
      .catch((e) => {
        if (!ignore) setError(e instanceof Error ? e.message : "Failed to load pricing.");
      });
    return () => {
      ignore = true;
    };
  }, []);

  async function saveBase(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await api("/api/admin/pricing", {
        method: "PUT",
        body: JSON.stringify({
          basePriceCents: Math.round(parseFloat(base) * 100),
          cleaningFeeCents: Math.round(parseFloat(cleaning) * 100),
          minNights: parseInt(minNights, 10),
        }),
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to save.");
    } finally {
      setSaving(false);
    }
  }

  async function addOverride(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    try {
      await api("/api/admin/pricing", {
        method: "POST",
        body: JSON.stringify({
          startDate: ovStart,
          endDate: ovEnd,
          priceCents: Math.round(parseFloat(ovPrice) * 100),
          label: ovLabel || null,
        }),
      });
      setOvStart("");
      setOvEnd("");
      setOvPrice("");
      setOvLabel("");
      load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to add override.");
    }
  }

  async function removeOverride(id: number) {
    await api(`/api/admin/pricing?id=${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className={styles.card}>
      <h2>Pricing</h2>
      {error && <p className={styles.error}>{error}</p>}
      <form onSubmit={saveBase} className={styles.row}>
        <label className={styles.field}>
          Base rate ($/night)
          <input type="number" min="0" step="1" value={base} onChange={(e) => setBase(e.target.value)} required />
        </label>
        <label className={styles.field}>
          Cleaning fee ($)
          <input type="number" min="0" step="1" value={cleaning} onChange={(e) => setCleaning(e.target.value)} required />
        </label>
        <label className={styles.field}>
          Minimum nights
          <input type="number" min="1" step="1" value={minNights} onChange={(e) => setMinNights(e.target.value)} required />
        </label>
        <button type="submit" className={styles.btn} disabled={saving}>
          {saving ? "Saving…" : "Save"}
        </button>
      </form>

      <p className={styles.muted} style={{ marginBottom: 8 }}>
        Date-specific rates (e.g. Mardi Gras, Jazz Fest) override the base rate for those nights.
      </p>
      <form onSubmit={addOverride} className={styles.row}>
        <label className={styles.field}>
          Start
          <input type="date" value={ovStart} onChange={(e) => setOvStart(e.target.value)} required />
        </label>
        <label className={styles.field}>
          End (checkout)
          <input type="date" value={ovEnd} onChange={(e) => setOvEnd(e.target.value)} required />
        </label>
        <label className={styles.field}>
          $/night
          <input type="number" min="0" step="1" value={ovPrice} onChange={(e) => setOvPrice(e.target.value)} required />
        </label>
        <label className={styles.field}>
          Label
          <input type="text" value={ovLabel} onChange={(e) => setOvLabel(e.target.value)} placeholder="Mardi Gras" />
        </label>
        <button type="submit" className={styles.btnLine}>
          Add Override
        </button>
      </form>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Dates</th>
            <th>$/night</th>
            <th>Label</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {overrides.map((o) => (
            <tr key={o.id}>
              <td>{o.start_date} → {o.end_date}</td>
              <td>{money(o.price_cents)}</td>
              <td>{o.label ?? "—"}</td>
              <td>
                <button className={styles.deleteBtn} onClick={() => removeOverride(o.id)}>
                  Remove
                </button>
              </td>
            </tr>
          ))}
          {overrides.length === 0 && (
            <tr>
              <td colSpan={4} className={styles.muted}>No date-specific rates set.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function BlocksCard() {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [error, setError] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [note, setNote] = useState("");

  const load = useCallback(async () => {
    try {
      const data = await api<{ blocks: Block[] }>("/api/admin/blocks");
      setBlocks(data.blocks);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load blocked dates.");
    }
  }, []);

  useEffect(() => {
    let ignore = false;
    api<{ blocks: Block[] }>("/api/admin/blocks")
      .then((data) => {
        if (!ignore) setBlocks(data.blocks);
      })
      .catch((e) => {
        if (!ignore) setError(e instanceof Error ? e.message : "Failed to load blocked dates.");
      });
    return () => {
      ignore = true;
    };
  }, []);

  async function addBlock(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    try {
      await api("/api/admin/blocks", {
        method: "POST",
        body: JSON.stringify({ startDate: start, endDate: end, note: note || null }),
      });
      setStart("");
      setEnd("");
      setNote("");
      load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to block dates.");
    }
  }

  async function removeBlock(id: number) {
    await api(`/api/admin/blocks?id=${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className={styles.card}>
      <h2>Blocked Dates</h2>
      <p className={styles.muted} style={{ marginBottom: 12 }}>
        Manually block dates the house is unavailable (personal use, maintenance,
        a booking taken by phone). Dates blocked from Airbnb/VRBO show up here
        automatically once you add those calendars below.
      </p>
      {error && <p className={styles.error}>{error}</p>}
      <form onSubmit={addBlock} className={styles.row}>
        <label className={styles.field}>
          Start
          <input type="date" value={start} onChange={(e) => setStart(e.target.value)} required />
        </label>
        <label className={styles.field}>
          End (checkout)
          <input type="date" value={end} onChange={(e) => setEnd(e.target.value)} required />
        </label>
        <label className={styles.field}>
          Note
          <input type="text" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Personal use" />
        </label>
        <button type="submit" className={styles.btnLine}>
          Block Dates
        </button>
      </form>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Dates</th>
            <th>Source</th>
            <th>Note</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {blocks.map((b) => (
            <tr key={b.id}>
              <td>{b.start_date} → {b.end_date}</td>
              <td><span className={styles.tag}>{b.source}</span></td>
              <td>{b.note ?? "—"}</td>
              <td>
                {b.source === "manual" && (
                  <button className={styles.deleteBtn} onClick={() => removeBlock(b.id)}>
                    Unblock
                  </button>
                )}
              </td>
            </tr>
          ))}
          {blocks.length === 0 && (
            <tr>
              <td colSpan={4} className={styles.muted}>No blocked dates.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function IcalCard() {
  const [sources, setSources] = useState<IcalSource[]>([]);
  const [error, setError] = useState("");
  const [label, setLabel] = useState("");
  const [url, setUrl] = useState("");
  const [syncing, setSyncing] = useState(false);
  const [syncMsg, setSyncMsg] = useState("");

  const load = useCallback(async () => {
    try {
      const data = await api<{ sources: IcalSource[] }>("/api/admin/ical-sources");
      setSources(data.sources);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load calendars.");
    }
  }, []);

  useEffect(() => {
    let ignore = false;
    api<{ sources: IcalSource[] }>("/api/admin/ical-sources")
      .then((data) => {
        if (!ignore) setSources(data.sources);
      })
      .catch((e) => {
        if (!ignore) setError(e instanceof Error ? e.message : "Failed to load calendars.");
      });
    return () => {
      ignore = true;
    };
  }, []);

  async function addSource(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    try {
      await api("/api/admin/ical-sources", {
        method: "POST",
        body: JSON.stringify({ label, url }),
      });
      setLabel("");
      setUrl("");
      load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to add calendar.");
    }
  }

  async function removeSource(id: number) {
    await api(`/api/admin/ical-sources?id=${id}`, { method: "DELETE" });
    load();
  }

  async function syncNow() {
    setSyncing(true);
    setSyncMsg("");
    try {
      const data = await api<{ results: { label: string; ok: boolean; count?: number; error?: string }[] }>(
        "/api/admin/sync-now",
        { method: "POST" }
      );
      setSyncMsg(
        data.results
          .map((r) => (r.ok ? `${r.label}: synced ${r.count} events` : `${r.label}: ${r.error}`))
          .join(" · ")
      );
      load();
    } catch (e) {
      setSyncMsg(e instanceof Error ? e.message : "Sync failed.");
    } finally {
      setSyncing(false);
    }
  }

  return (
    <div className={styles.card}>
      <h2>Synced Calendars</h2>
      <p className={styles.muted} style={{ marginBottom: 12 }}>
        Paste your Airbnb and VRBO calendar export links here so bookings made
        on those platforms automatically block dates on this site. Find them
        under each platform&rsquo;s host calendar settings as &ldquo;Export
        Calendar&rdquo; or &ldquo;iCal&rdquo;.
      </p>
      {error && <p className={styles.error}>{error}</p>}
      <form onSubmit={addSource} className={styles.row}>
        <label className={styles.field}>
          Label
          <input type="text" value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Airbnb" required />
        </label>
        <label className={styles.field} style={{ flex: 1, minWidth: 240 }}>
          iCal URL
          <input type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://..." required />
        </label>
        <button type="submit" className={styles.btnLine}>
          Add Calendar
        </button>
      </form>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Calendar</th>
            <th>Last Synced</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {sources.map((s) => (
            <tr key={s.id}>
              <td>
                {s.label}
                {s.last_sync_error && (
                  <div style={{ color: "#a33", fontSize: 12 }}>{s.last_sync_error}</div>
                )}
              </td>
              <td>{s.last_synced_at ? new Date(s.last_synced_at).toLocaleString() : "Never"}</td>
              <td>
                <button className={styles.deleteBtn} onClick={() => removeSource(s.id)}>
                  Remove
                </button>
              </td>
            </tr>
          ))}
          {sources.length === 0 && (
            <tr>
              <td colSpan={3} className={styles.muted}>No calendars added yet.</td>
            </tr>
          )}
        </tbody>
      </table>

      <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 12 }}>
        <button className={styles.btn} onClick={syncNow} disabled={syncing || sources.length === 0}>
          {syncing ? "Syncing…" : "Sync Now"}
        </button>
        {syncMsg && <span className={styles.muted}>{syncMsg}</span>}
      </div>
      <p className={styles.muted} style={{ marginTop: 8 }}>
        Calendars also sync automatically on a schedule once deployed (see SETUP.md).
      </p>
    </div>
  );
}

function BookingsCard() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api<{ bookings: Booking[] }>("/api/admin/bookings")
      .then((data) => setBookings(data.bookings))
      .catch((e) => setError(e instanceof Error ? e.message : "Failed to load bookings."));
  }, []);

  return (
    <div className={styles.card}>
      <h2>Direct Bookings</h2>
      {error && <p className={styles.error}>{error}</p>}
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Dates</th>
            <th>Guest</th>
            <th>Guests</th>
            <th>Total</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b.id}>
              <td>{b.start_date} → {b.end_date}</td>
              <td>
                {b.guest_name}
                <div className={styles.muted}>{b.guest_email}</div>
              </td>
              <td>{b.guests}</td>
              <td>{money(b.amount_cents)}</td>
              <td><span className={styles.tag}>{b.status}</span></td>
            </tr>
          ))}
          {bookings.length === 0 && (
            <tr>
              <td colSpan={5} className={styles.muted}>No bookings yet.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
