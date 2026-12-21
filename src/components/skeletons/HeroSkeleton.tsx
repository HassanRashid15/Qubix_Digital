import { Skeleton } from "@/components/ui/skeleton";

const HeroSkeleton = () => {
  return (
    <section className="min-h-screen flex items-center justify-center py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <Skeleton className="h-8 w-32 mx-auto mb-6 rounded-full" />
          <Skeleton className="h-12 sm:h-16 lg:h-20 w-full max-w-3xl mx-auto mb-4" />
          <Skeleton className="h-12 sm:h-16 lg:h-20 w-3/4 mx-auto mb-6" />
          <Skeleton className="h-6 w-full max-w-2xl mx-auto mb-2" />
          <Skeleton className="h-6 w-2/3 mx-auto mb-10" />
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Skeleton className="h-14 w-40 rounded-lg" />
            <Skeleton className="h-14 w-36 rounded-lg" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSkeleton;
