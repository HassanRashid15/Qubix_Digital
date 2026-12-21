import { Skeleton } from "@/components/ui/skeleton";

const PageHeaderSkeleton = () => {
  return (
    <section className="pt-32 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <Skeleton className="h-6 w-24 mx-auto mb-4 rounded-full" />
          <Skeleton className="h-12 sm:h-16 w-full max-w-lg mx-auto mb-4" />
          <Skeleton className="h-12 sm:h-16 w-2/3 mx-auto mb-6" />
          <Skeleton className="h-5 w-full max-w-xl mx-auto mb-2" />
          <Skeleton className="h-5 w-3/4 mx-auto" />
        </div>
      </div>
    </section>
  );
};

export default PageHeaderSkeleton;
