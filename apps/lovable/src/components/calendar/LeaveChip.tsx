import { LeaveEvent, LeaveType } from "@/types/leave";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { format, parseISO } from "date-fns";
import { cn } from "@/lib/utils";

interface LeaveChipProps {
  leave: LeaveEvent & { employeeName: string };
}

const leaveTypeClasses: Record<LeaveType, string> = {
  Vacation: "leave-chip-vacation",
  Sickday: "leave-chip-sickday",
  Sickleave: "leave-chip-sickleave",
  WFH: "leave-chip-wfh",
  Personal: "leave-chip-personal",
};

const leaveTypeLabels: Record<LeaveType, string> = {
  Vacation: "Vacation",
  Sickday: "Sick Day",
  Sickleave: "Sick Leave",
  WFH: "WFH",
  Personal: "Personal",
};

export function LeaveChip({ leave }: LeaveChipProps) {
  const isCancelled = leave.status === "Cancelled";

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div
          className={cn(
            "leave-chip cursor-default transition-opacity hover:opacity-80",
            leaveTypeClasses[leave.type],
            isCancelled && "opacity-50 line-through"
          )}
        >
          <span className="truncate">
            {leave.employeeName} → {leaveTypeLabels[leave.type]}
          </span>
          {leave.dayPart && (
            <span className="flex-shrink-0 text-[10px] font-semibold opacity-75 bg-foreground/10 px-1 rounded">
              {leave.dayPart}
            </span>
          )}
        </div>
      </TooltipTrigger>
      <TooltipContent side="top" className="max-w-xs">
        <div className="space-y-1 text-sm">
          <p className="font-semibold">{leave.employeeName}</p>
          <p>
            <span className="text-muted-foreground">Type:</span> {leaveTypeLabels[leave.type]}
          </p>
          <p>
            <span className="text-muted-foreground">Period:</span>{" "}
            {format(parseISO(leave.startDate), "MMM d")} -{" "}
            {format(parseISO(leave.endDate), "MMM d, yyyy")}
          </p>
          {leave.dayPart && (
            <p>
              <span className="text-muted-foreground">Day Part:</span>{" "}
              {leave.dayPart === "AM" ? "Morning" : "Afternoon"}
            </p>
          )}
          <p>
            <span className="text-muted-foreground">Status:</span>{" "}
            <span
              className={cn(
                isCancelled && "text-destructive",
                leave.status === "Executed" && "text-green-600",
                leave.status === "Scheduled" && "text-primary"
              )}
            >
              {leave.status || "Scheduled"}
            </span>
          </p>
        </div>
      </TooltipContent>
    </Tooltip>
  );
}
