export function BrandMark({
  name,
  color,
  size = "md",
}: {
  name: string;
  color: string;
  size?: "sm" | "md" | "lg";
}) {
  return (
    <span className={`brand-mark brand-mark-${size}`} style={{ color }} aria-label={name}>
      {name}
    </span>
  );
}
