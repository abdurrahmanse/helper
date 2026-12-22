import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

/**
 * 6-device fluid container:
 * - Small mobile (<480px): px-3.5
 * - Large mobile (xs 480px+): px-4
 * - Tablet portrait (sm/md 640–768px): px-6
 * - Tablet landscape / Laptop (lg 1024px+): px-8
 * - Desktop (xl 1280px+): px-10
 * - Wide monitor (2xl 1536px+): max-w-[1400px]
 */
export function Container({ children, className, ...props }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-7xl px-3.5 xs:px-4 sm:px-6 lg:px-8 xl:px-10 2xl:max-w-[1400px]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
