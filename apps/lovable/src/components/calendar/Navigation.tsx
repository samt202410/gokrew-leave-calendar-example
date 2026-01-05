import { cn } from "@/lib/utils";
import { Calendar, LayoutGrid, Users, FileText } from "lucide-react";

const navItems = [
  { id: "calendar", label: "Calendar", icon: Calendar, active: true },
  { id: "wallchart", label: "Wallchart", icon: LayoutGrid, active: false },
  { id: "members", label: "Members", icon: Users, active: false },
  { id: "report", label: "Report", icon: FileText, active: false },
];

export function Navigation() {
  return (
    <nav className="bg-card border-b border-border sticky top-0 z-10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Calendar className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-foreground">LeaveHub</span>
          </div>

          {/* Nav links */}
          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                    item.active
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Placeholder for user menu */}
          <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center text-sm font-medium text-muted-foreground">
            JD
          </div>
        </div>
      </div>
    </nav>
  );
}
