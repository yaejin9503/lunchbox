import { cn } from "@/lib/utils";
import { CatererTopBar } from "./caterer-top-bar";
import { CatererSidebar, CatererMobileNav } from "./caterer-sidebar";

export type CatererNavItem =
  | "home"
  | "menu"
  | "vote"
  | "waste"
  | "satisfaction"
  | "contracts"
  | "my";

interface CatererShellProps {
  /** Optional override. Sidebar/MobileNav auto-detect from pathname by default. */
  activeItem?: CatererNavItem;
  /** Override main padding/width. Merged on top of the default. */
  mainClassName?: string;
  children: React.ReactNode;
}

export function CatererShell({
  activeItem,
  mainClassName,
  children,
}: CatererShellProps) {
  return (
    <div className="min-h-screen bg-background">
      <CatererTopBar />
      <div className="flex">
        <CatererSidebar activeItem={activeItem} />
        <main
          className={cn("flex-1 p-4 lg:p-6 pb-24 lg:pb-6", mainClassName)}
        >
          {children}
        </main>
      </div>
      <CatererMobileNav activeItem={activeItem} />
    </div>
  );
}
