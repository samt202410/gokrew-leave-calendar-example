import { cn } from "@/lib/utils";
import { CalendarDay } from "@/utils/calendarUtils";
import { DailyLeaveData, OrderBy } from "@/types/leave";
import { LeaveChip } from "./LeaveChip";
import { MoreLeavesPopover } from "./MoreLeavesPopover";
import { sortLeaves } from "@/utils/calendarUtils";

interface DayCellProps {
  day: CalendarDay;
  data?: DailyLeaveData;
  orderBy: OrderBy;
  maxVisible?: number;
}

export function DayCell({ day, data, orderBy, maxVisible = 4 }: DayCellProps) {
  const leaves = data?.leaves || [];
  const holiday = data?.holiday;
  
  const sortedLeaves = sortLeaves(leaves, orderBy);
  const visibleLeaves = sortedLeaves.slice(0, maxVisible);
  const hiddenCount = sortedLeaves.length - maxVisible;

  return (
    <div
      className={cn(
        "min-h-[120px] border-r border-b border-border p-2 transition-colors",
        !day.isCurrentMonth && "bg-muted/50",
        day.isToday && "day-cell-today border-2",
        "flex flex-col"
      )}
    >
      {/* Day number */}
      <div className="flex items-center justify-between mb-1">
        <span
          className={cn(
            "text-sm font-medium",
            !day.isCurrentMonth && "text-muted-foreground",
            day.isToday && "text-primary font-semibold"
          )}
        >
          {day.dayOfMonth}
        </span>
        {day.isToday && (
          <span className="text-[10px] font-medium text-primary bg-primary/10 px-1.5 py-0.5 rounded">
            Today
          </span>
        )}
      </div>

      {/* Holiday */}
      {holiday && (
        <div className="holiday-chip mb-1 text-[11px]">
          🎉 {holiday.name}
        </div>
      )}

      {/* Leave chips */}
      <div className="flex flex-col gap-1 flex-1 overflow-hidden">
        {visibleLeaves.map((leave) => (
          <LeaveChip key={leave.id} leave={leave} />
        ))}
        
        {hiddenCount > 0 && (
          <MoreLeavesPopover
            date={day.dateString}
            leaves={sortedLeaves}
            holiday={holiday}
            hiddenCount={hiddenCount}
          />
        )}
      </div>
    </div>
  );
}
