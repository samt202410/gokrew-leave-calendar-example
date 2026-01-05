import { CalendarDay, WEEKDAYS } from "@/utils/calendarUtils";
import { DailyLeaveData, OrderBy } from "@/types/leave";
import { DayCell } from "./DayCell";

interface MonthGridProps {
  days: CalendarDay[];
  dailyData: Map<string, DailyLeaveData>;
  orderBy: OrderBy;
}

export function MonthGrid({ days, dailyData, orderBy }: MonthGridProps) {
  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden shadow-sm">
      {/* Weekday headers */}
      <div className="grid grid-cols-7 border-b border-border bg-muted/30">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="py-3 px-2 text-center text-sm font-semibold text-muted-foreground border-r last:border-r-0"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7">
        {days.map((day) => (
          <DayCell
            key={day.dateString}
            day={day}
            data={dailyData.get(day.dateString)}
            orderBy={orderBy}
          />
        ))}
      </div>
    </div>
  );
}
