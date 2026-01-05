import { useState, useMemo } from "react";
import { Navigation } from "@/components/calendar/Navigation";
import { CalendarHeader } from "@/components/calendar/CalendarHeader";
import { MonthGrid } from "@/components/calendar/MonthGrid";
import { getDaysForMonthGrid, expandLeaveEventsIntoDailyMap } from "@/utils/calendarUtils";
import { OrderBy } from "@/types/leave";
import { employees, leaveEvents, holidays } from "@/data/dummyData";

export default function CalendarPage() {
  // Default to January 2026 as specified
  const [month, setMonth] = useState(0); // January
  const [year, setYear] = useState(2026);
  const [orderBy, setOrderBy] = useState<OrderBy>("name");

  // Calculate calendar days for the grid
  const calendarDays = useMemo(
    () => getDaysForMonthGrid(year, month, true),
    [year, month]
  );

  // Expand leave events into daily map
  const dailyData = useMemo(
    () => expandLeaveEventsIntoDailyMap(leaveEvents, employees, holidays),
    []
  );

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-6">
        <CalendarHeader
          month={month}
          year={year}
          orderBy={orderBy}
          onMonthChange={setMonth}
          onYearChange={setYear}
          onOrderByChange={setOrderBy}
        />
        
        {/* Desktop: Full grid */}
        <div className="hidden md:block">
          <MonthGrid
            days={calendarDays}
            dailyData={dailyData}
            orderBy={orderBy}
          />
        </div>

        {/* Mobile: Scrollable grid */}
        <div className="md:hidden overflow-x-auto -mx-4 px-4">
          <div className="min-w-[700px]">
            <MonthGrid
              days={calendarDays}
              dailyData={dailyData}
              orderBy={orderBy}
            />
          </div>
        </div>

        {/* Legend */}
        <div className="mt-6 p-4 bg-card rounded-lg border border-border">
          <h3 className="text-sm font-semibold text-foreground mb-3">Leave Types</h3>
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <div className="leave-chip leave-chip-vacation text-[11px]">Vacation</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="leave-chip leave-chip-sickday text-[11px]">Sick Day</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="leave-chip leave-chip-sickleave text-[11px]">Sick Leave</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="leave-chip leave-chip-wfh text-[11px]">WFH</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="leave-chip leave-chip-personal text-[11px]">Personal</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="holiday-chip text-[11px]">🎉 Holiday</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
