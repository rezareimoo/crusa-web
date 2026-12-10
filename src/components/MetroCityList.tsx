import Link from "next/link";
import { METRO_CITIES } from "@/lib/service-area";

type MetroCityListProps = {
  /** Link "Atlanta" to the Atlanta page (off on that page itself). */
  linkAtlanta?: boolean;
  className?: string;
};

export default function MetroCityList({
  linkAtlanta = true,
  className = "mb-8",
}: MetroCityListProps) {
  return (
    <p
      className={`text-center text-xl sm:text-2xl font-semibold text-gray-900 leading-relaxed tracking-tight ${className}`}
    >
      {METRO_CITIES.map((city, i) => (
        <span key={city}>
          {i > 0 && (
            <>
              {/* Break opportunity between cities; names themselves stay whole. */}
              <span className="mx-2 sm:mx-3 text-primary-green/40 font-light select-none">
                ·
              </span>
              <wbr />
            </>
          )}
          {linkAtlanta && city === "Atlanta" ? (
            <Link
              href="/computer-recycling-atlanta"
              className="whitespace-nowrap text-primary-green hover:text-primary-green-dark underline decoration-primary-green/30 underline-offset-4 hover:decoration-primary-green transition-colors"
            >
              {city}
            </Link>
          ) : (
            <span className="whitespace-nowrap text-primary-green">
              {city}
            </span>
          )}
        </span>
      ))}
    </p>
  );
}
