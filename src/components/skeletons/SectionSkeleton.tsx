import { Skeleton } from "@/components/ui/skeleton";
import CardSkeleton from "./CardSkeleton";

interface SectionSkeletonProps {
  title?: boolean;
  cardCount?: number;
  cardVariant?: "project" | "blog" | "team" | "service";
  columns?: 2 | 3 | 4;
}

const SectionSkeleton = ({ 
  title = true, 
  cardCount = 3, 
  cardVariant = "project",
  columns = 3 
}: SectionSkeletonProps) => {
  const gridCols = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4"
  };

  return (
    <section className="py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {title && (
          <div className="text-center mb-12">
            <Skeleton className="h-5 w-24 mx-auto mb-4 rounded-full" />
            <Skeleton className="h-10 w-80 mx-auto mb-4" />
            <Skeleton className="h-5 w-96 max-w-full mx-auto" />
          </div>
        )}
        <div className={`grid ${gridCols[columns]} gap-6 lg:gap-8`}>
          {Array.from({ length: cardCount }).map((_, i) => (
            <div 
              key={i} 
              className="animate-fade-in"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <CardSkeleton variant={cardVariant} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SectionSkeleton;
