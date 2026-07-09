import Image from "next/image";

type BrandMarkProps = {
  compact?: boolean;
};

export function BrandMark({ compact = false }: BrandMarkProps) {
  const size = compact ? 42 : 70;
  return (
    <a
      className={compact ? "brand-mark brand-mark--compact" : "brand-mark"}
      href="#top"
      aria-label="Gulmi Coffee home"
    >
      <span className="brand-mark__seal" aria-hidden="true">
        <Image
          src="/images/logo.png"
          alt="Gulmi Coffee Logo"
          width={size}
          height={size}
          style={{ objectFit: "contain", width: "100%", height: "100%" }}
        />
      </span>
    </a>
  );
}
