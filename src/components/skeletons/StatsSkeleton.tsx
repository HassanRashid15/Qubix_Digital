import { Skeleton } from "@/components/ui/skeleton";

interface StatsSkeletonProps {
  count?: number;
}

const StatsSkeleton = ({ count = 4 }: StatsSkeletonProps) => {
  return (
    <section className="py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-8`}>
          {Array.from({ length: count }).map((_, i) => (
            <div 
              key={i} 
              className="text-center animate-fade-in"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <Skeleton className="h-12 w-24 mx-auto mb-2" />
              <Skeleton className="h-5 w-32 mx-auto" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSkeleton;
