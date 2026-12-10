const STATS = [
  { value: "Since 2004", label: "Serving Georgia businesses" },
  { value: "5M+", label: "Devices Processed" },
  { value: "700+", label: "Businesses Served" },
] as const;

export default function StatBand() {
  return (
    <section className="bg-white text-gray-900 border-y border-gray-200/80 py-4 sm:py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-center">
          {STATS.map((stat) => (
            <div key={stat.value}>
              <div className="font-bold text-lg sm:text-xl text-primary-green">
                {stat.value}
              </div>
              <div className="text-gray-600 text-xs sm:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
