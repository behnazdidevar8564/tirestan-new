"use client";

import { useRouter } from "next/navigation";

export function SortSelect({
  value,
  options,
  basePath,
  query,
}: {
  value: string;
  options: { value: string; label: string }[];
  basePath: string;
  query: Record<string, string | undefined>;
}) {
  const router = useRouter();

  return (
    <label className="sort-select">
      <span>مرتب‌سازی:</span>
      <select
        value={value}
        onChange={(event) => {
          const params = new URLSearchParams();
          Object.entries(query).forEach(([key, item]) => {
            if (item && key !== "sort" && key !== "page") params.set(key, item);
          });
          if (event.target.value !== "popular") params.set("sort", event.target.value);
          router.push(`${basePath}${params.size ? `?${params}` : ""}`);
        }}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
