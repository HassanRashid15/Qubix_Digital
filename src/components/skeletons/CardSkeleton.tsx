import { Skeleton } from "@/components/ui/skeleton";

interface CardSkeletonProps {
  variant?: "project" | "blog" | "team" | "service";
}

const CardSkeleton = ({ variant = "project" }: CardSkeletonProps) => {
  if (variant === "blog") {
    return (
      <div className="bg-card rounded-2xl overflow-hidden border border-border">
        <Skeleton className="aspect-[16/10] w-full" />
        <div className="p-6">
          <Skeleton className="h-6 w-3/4 mb-3" />
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-2/3 mb-4" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Skeleton className="w-8 h-8 rounded-full" />
              <Skeleton className="h-4 w-20" />
            </div>
            <Skeleton className="h-4 w-16" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === "team") {
    return (
      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <Skeleton className="aspect-square w-full" />
        <div className="p-6">
          <Skeleton className="h-6 w-2/3 mb-2" />
          <Skeleton className="h-4 w-1/3 mb-3" />
          <Skeleton className="h-4 w-full mb-1" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      </div>
    );
  }

  if (variant === "service") {
    return (
      <div className="bg-card p-8 rounded-2xl border border-border">
        <Skeleton className="w-14 h-14 rounded-xl mb-6" />
        <Skeleton className="h-6 w-2/3 mb-3" />
        <Skeleton className="h-4 w-full mb-1" />
        <Skeleton className="h-4 w-full mb-1" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    );
  }

  // Default: project
  return (
    <div className="bg-card rounded-xl overflow-hidden border border-border">
      <Skeleton className="aspect-[4/3] w-full" />
      <div className="p-4">
        <Skeleton className="h-5 w-3/4 mb-2" />
        <Skeleton className="h-4 w-full mb-3" />
        <div className="flex gap-2">
          <Skeleton className="h-6 w-16 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-6 w-14 rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default CardSkeleton;
