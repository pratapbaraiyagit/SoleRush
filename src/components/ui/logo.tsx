import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="h-8 w-8 text-primary"
      >
        <path
          fill="currentColor"
          d="M3.783 17.069a.75.75 0 0 1-1.06-1.061l3.033-3.033a.75.75 0 0 1 1.061 1.06l-3.034 3.034Zm3.535-1.414a.75.75 0 0 1 0-1.06l4.243-4.243a.75.75 0 0 1 1.06 1.061L8.38 15.655a.75.75 0 0 1-1.06 0Zm5.304-5.303a.75.75 0 0 1 0-1.06l3.182-3.182a.75.75 0 0 1 1.06 1.061l-3.182 3.182a.75.75 0 0 1-1.06 0Zm3.536-2.475c-2.06-2.06-5.4-2.06-7.46 0s-2.06 5.4 0 7.46c2.06 2.06 5.4 2.06 7.46 0l1.06-1.06-1.06-1.06-1.061 1.06a3.536 3.536 0 1 1-4.999-5l1.06-1.06-1.06-1.06 1.06-1.06-1.414-1.415Z"
        />
      </svg>
      <span className="text-2xl font-bold font-headline text-primary-foreground">
        Sole<span className="text-primary">Rush</span>
      </span>
    </div>
  );
}
