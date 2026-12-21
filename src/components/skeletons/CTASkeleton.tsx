import { Skeleton } from "@/components/ui/skeleton";

const CTASkeleton = () => {
  return (
    <section className="py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <Skeleton className="h-10 w-80 max-w-full mx-auto mb-4" />
          <Skeleton className="h-5 w-96 max-w-full mx-auto mb-2" />
          <Skeleton className="h-5 w-64 mx-auto mb-8" />
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Skeleton className="h-12 w-40 rounded-lg mx-auto sm:mx-0" />
            <Skeleton className="h-12 w-36 rounded-lg mx-auto sm:mx-0" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASkeleton;
