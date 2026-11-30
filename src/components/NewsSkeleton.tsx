export default function NewsSkeleton({ count = 4 }) {
  return (
    <div className="flex flex-col w-full">
      <div className="h-[220px] md:h-[250px] bg-dark-blue/80 border-l-4 border-yellow-arc animate-pulse" />
      {[...Array(Math.max(count - 1, 0))].map((_, i) => (
        <div
          key={i}
          className="flex items-center justify-between gap-4 px-4 py-4 border-b border-dark-blue/15">
          <div className="flex flex-col gap-3 w-full">
            <div className="h-4 w-16 bg-gray-300 rounded animate-pulse" />
            <div className="h-5 w-3/4 bg-gray-300 rounded animate-pulse" />
            <div className="h-3 w-1/4 bg-gray-200 rounded animate-pulse" />
          </div>
          <div className="w-[110px] h-[60px] md:w-[300px] md:h-[100px] shrink-0 bg-gray-300 animate-pulse" />
        </div>
      ))}
    </div>
  );
}
