import { cn } from "@/lib/utils";
import { CompanyTopBar } from "./company-top-bar";
import { CompanySidebar, CompanyMobileNav } from "./company-sidebar";

export type CompanyNavItem =
  | "home"
  | "menu"
  | "satisfaction"
  | "waste"
  | "staff"
  | "caterer"
  | "my";

interface CompanyShellProps {
  /** Optional override. Sidebar/MobileNav auto-detect from pathname by default. */
  activeItem?: CompanyNavItem;
  /** Override main padding/width. Merged on top of the default. */
  mainClassName?: string;
  children: React.ReactNode;
}

export function CompanyShell({
  activeItem,
  mainClassName,
  children,
}: CompanyShellProps) {
  return (
    <div className="min-h-screen bg-background">
      <CompanyTopBar />
      <div className="flex">
        <CompanySidebar activeItem={activeItem} />
        <main
          className={cn("flex-1 p-4 lg:p-6 pb-24 lg:pb-6", mainClassName)}
        >
          {children}
        </main>
      </div>
      <CompanyMobileNav activeItem={activeItem} />
    </div>
  );
}
