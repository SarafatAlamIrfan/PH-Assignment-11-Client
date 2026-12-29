"use client";

import { useRef, useState } from "react";
import { FiImage, FiLink, FiUploadCloud, FiX } from "react-icons/fi";

// pick an image: upload it to imgBB (through /api/upload) or paste a link
export default function ImageUpload({ value, onChange, label = "Image", round = false, required = false }) {
  const [mode, setMode] = useState("upload");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  async function handleFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      const body = new FormData();
      body.append("image", file);
      const res = await fetch("/api/upload", { method: "POST", body });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      onChange(data.url);
    } catch (err) {
      setError(err.message || "Upload failed");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-sm font-semibold text-ink">
          {label}
          {required && <span className="text-clay"> *</span>}
        </span>
        <div className="flex rounded-lg bg-paper p-0.5 text-xs font-semibold">
          {[
            ["upload", "Upload", FiUploadCloud],
            ["url", "Paste link", FiLink],
          ].map(([key, text, Icon]) => (
            <button
              key={key}
              type="button"
              onClick={() => setMode(key)}
              className={`flex items-center gap-1 rounded-md px-2.5 py-1 ${mode === key ? "bg-white text-jade shadow-sm" : "text-ink/60"}`}
            >
              <Icon /> {text}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div
          className={`relative flex shrink-0 items-center justify-center overflow-hidden border border-mist bg-paper ${round ? "h-16 w-16 rounded-full" : "h-16 w-24 rounded-lg"}`}
        >
          {value ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={value} alt="Preview" className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => onChange("")}
                className="absolute right-0.5 top-0.5 rounded-full bg-ink/70 p-0.5 text-white"
                aria-label="Remove image"
              >
                <FiX className="h-3 w-3" />
              </button>
            </>
          ) : (
            <FiImage className="h-5 w-5 text-ink/40" />
          )}
        </div>

        {mode === "upload" ? (
          <>
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="btn btn-outline btn-sm flex-1"
              disabled={uploading}
            >
              {uploading ? <span className="loading loading-spinner loading-xs" /> : <FiUploadCloud />}
              {uploading ? "Uploading..." : "Choose an image"}
            </button>
            <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
          </>
        ) : (
          <input
            type="url"
            className="input input-bordered input-sm h-10 flex-1"
            placeholder="https://i.ibb.co/..."
            value={value}
            onChange={(e) => onChange(e.target.value.trim())}
          />
        )}
      </div>
      {error && <p className="mt-1.5 text-xs text-clay">{error}</p>}
    </div>
  );
}
