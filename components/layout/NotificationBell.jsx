"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FiBell } from "react-icons/fi";
import { api } from "@/lib/api";
import { timeAgo } from "@/lib/utils";

// bell with a floating pop-up of the user's notifications, newest first
// clicking anywhere outside the pop-up closes it
export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);
  const [unread, setUnread] = useState(0);
  const [loading, setLoading] = useState(false);
  const boxRef = useRef(null);

  const load = useCallback(async () => {
    try {
      const data = await api("/notifications");
      setItems(data.notifications);
      setUnread(data.unread);
    } catch (error) {
      // the bell is not critical - ignore errors quietly
    }
  }, []);

  // check for new notifications every 30 seconds
  useEffect(() => {
    const first = setTimeout(load, 0);
    const timer = setInterval(load, 30000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, [load]);

  useEffect(() => {
    if (!open) return;
    function handleClick(event) {
      if (boxRef.current && !boxRef.current.contains(event.target)) setOpen(false);
    }
    function handleKey(event) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  async function toggle() {
    const next = !open;
    setOpen(next);
    if (next) {
      setLoading(true);
      await load();
      setLoading(false);
      if (unread > 0) {
        api("/notifications/read-all", { method: "PATCH" }).catch(() => {});
        setUnread(0);
      }
    }
  }

  return (
    <div className="relative" ref={boxRef}>
      <button
        onClick={toggle}
        className="btn btn-ghost btn-circle btn-sm relative"
        aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`}
        aria-expanded={open}
      >
        <FiBell className="h-5 w-5" />
        {unread > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-clay px-1 text-[10px] font-bold text-white">
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 w-[min(92vw,360px)] overflow-hidden rounded-box border border-mist bg-white shadow-xl">
          <div className="flex items-center justify-between border-b border-mist px-4 py-3">
            <p className="font-semibold">Notifications</p>
            <span className="text-xs text-ink/50">{items.length} total</span>
          </div>
          <div className="thin-scroll max-h-96 overflow-y-auto">
            {loading && items.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-ink/60">Loading...</p>
            ) : items.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-ink/60">
                Nothing yet. Updates about your campaigns and contributions show up here.
              </p>
            ) : (
              items.map((item) => (
                <Link
                  key={item._id}
                  href={item.actionRoute || "/dashboard"}
                  onClick={() => setOpen(false)}
                  className={`block border-b border-mist/70 px-4 py-3 text-sm last:border-0 hover:bg-paper ${item.read ? "" : "bg-marigold/10"}`}
                >
                  <p className="text-ink">{item.message}</p>
                  <p className="mt-1 text-xs text-ink/50">{timeAgo(item.time)}</p>
                </Link>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
