import { imgSize } from "../data/images";

type LogoProps = {
  variant?: "on-dark" | "on-light";
  className?: string;
  height?: number;
};

const SOURCES = {
  "on-dark": { png: "/logo-light.png", webp: "/brand/logo-light.webp" },
  "on-light": { png: "/logo-dark.png", webp: "/brand/logo-dark.webp" },
} as const;

function LogoImage({
  variant,
  className,
  height,
}: {
  variant: keyof typeof SOURCES;
  className?: string;
  height: number;
}) {
  const src = SOURCES[variant];
  const size = imgSize(src.webp);
  const width = size.width && size.height ? Math.round((size.width / size.height) * height) : undefined;
  return (
    <picture className={className}>
      <source srcSet={src.webp} type="image/webp" />
      <img
        src={src.png}
        alt="TeleGroup Security"
        width={width}
        height={height}
        style={{ height, width: "auto" }}
        loading="eager"
        {...{ fetchpriority: "high" }}
        decoding="async"
      />
    </picture>
  );
}

export default function Logo({ variant, className, height = 44 }: LogoProps) {
  if (variant) {
    return <LogoImage variant={variant} className={className} height={height} />;
  }
  return (
    <>
      <LogoImage
        variant="on-dark"
        className={["logo-theme logo-theme--dark", className].filter(Boolean).join(" ")}
        height={height}
      />
      <LogoImage
        variant="on-light"
        className={["logo-theme logo-theme--light", className].filter(Boolean).join(" ")}
        height={height}
      />
    </>
  );
}
