import Link from "next/link";
import { cn } from "@/shared/lib/cn";
import { AppImage } from "@/shared/ui/image";

type WordmarkProps = {
  /** Primary brand line, or full name when `subtitle` is omitted. */
  name: string;
  /** Optional second row shown beneath `name`. */
  subtitle?: string;
  /** Renders a link when set (header, footer); plain text otherwise. */
  href?: string;
  /** Accessible name of the link. Must contain the visible text. */
  label?: string;
  /** Invert the black silhouette for a dark background. */
  onDark?: boolean;
  className?: string;
};

const classes = "inline-flex min-h-11 items-center gap-2 sm:gap-3 uppercase";

const Logo = ({ onDark }: { onDark?: boolean }) => (
  <AppImage
    src="/images/logo.png"
    alt=""
    width={156}
    height={303}
    className={cn(
      "h-11 w-auto shrink-0 sm:h-12 lg:h-14",
      onDark && "brightness-0 invert",
    )}
  />
);

export const Wordmark = ({
  name,
  subtitle,
  href,
  label,
  onDark,
  className,
}: WordmarkProps) => {
  const content = (
    <>
      <Logo onDark={onDark} />
      <span className="flex min-w-0 flex-col leading-none">
        <span className="font-display text-[1rem] leading-[1.05] font-semibold tracking-[0.07em] whitespace-nowrap sm:text-[1.25rem] sm:tracking-[0.11em] lg:text-[1.5rem] lg:tracking-[0.13em]">
          {name}
        </span>
        {subtitle ? (
          <>
            {" "}
            <span
              className={cn(
                "mt-0.5 font-sans text-[0.5625rem] leading-[1.1] font-semibold tracking-[0.06em] whitespace-nowrap sm:mt-1 sm:text-[0.6875rem] sm:tracking-[0.11em] lg:text-[0.75rem] lg:tracking-[0.14em]",
                onDark ? "text-on-dark/85" : "text-text/85",
              )}
            >
              {subtitle}
            </span>
          </>
        ) : null}
      </span>
    </>
  );

  if (href) {
    return (
      <Link href={href} aria-label={label} className={cn(classes, className)}>
        {content}
      </Link>
    );
  }

  return <span className={cn(classes, className)}>{content}</span>;
};
