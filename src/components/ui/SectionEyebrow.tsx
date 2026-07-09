type SectionEyebrowProps = {
  children: string;
  align?: "left" | "center";
};

export function SectionEyebrow({
  children,
  align = "left",
}: SectionEyebrowProps) {
  return (
    <p
      className={
        align === "center"
          ? "section-eyebrow section-eyebrow--center"
          : "section-eyebrow"
      }
      data-reveal
    >
      {children}
    </p>
  );
}
