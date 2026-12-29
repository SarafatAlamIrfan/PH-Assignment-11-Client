"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "./api";

// load data from the API with loading and error state
// call reload() after a change to fetch it again
export default function useApi(path, { enabled = true } = {}) {
  const [version, setVersion] = useState(0);
  const [result, setResult] = useState({ key: null, data: null, error: null });

  // every path + reload count is one request
  const key = enabled && path ? `${path}#${version}` : null;

  useEffect(() => {
    if (!key) return;
    const controller = new AbortController();
    api(path, { signal: controller.signal })
      .then((data) => setResult({ key, data, error: null }))
      .catch((error) => {
        if (error.name !== "AbortError") setResult((r) => ({ key, data: r.data, error }));
      });
    return () => controller.abort();
  }, [key, path]);

  const reload = useCallback(() => setVersion((v) => v + 1), []);
  const setData = useCallback(
    (update) =>
      setResult((r) => ({ ...r, data: typeof update === "function" ? update(r.data) : update })),
    []
  );

  return {
    data: result.data,
    error: result.error,
    loading: key !== null && result.key !== key,
    reload,
    setData,
  };
}
