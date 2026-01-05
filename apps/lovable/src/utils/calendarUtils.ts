import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isSameMonth,
  isToday,
  parseISO,
  isWithinInterval,
  addDays,
} from "date-fns";
import { LeaveEvent, Holiday, Employee, DailyLeaveData, OrderBy } from "@/types/leave";

export interface CalendarDay {
  date: Date;
  dateString: string;
  dayOfMonth: number;
  isCurrentMonth: boolean;
  isToday: boolean;
}

export function getDaysForMonthGrid(
  year: number,
  monthIndex: number,
  weekStartsOnMonday: boolean = true
): CalendarDay[] {
  const firstDayOfMonth = new Date(year, monthIndex, 1);
  const lastDayOfMonth = endOfMonth(firstDayOfMonth);

  const weekStartsOn = weekStartsOnMonday ? 1 : 0;

  const calendarStart = startOfWeek(firstDayOfMonth, { weekStartsOn });
  const calendarEnd = endOfWeek(lastDayOfMonth, { weekStartsOn });

  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  return days.map((date) => ({
    date,
    dateString: format(date, "yyyy-MM-dd"),
    dayOfMonth: date.getDate(),
    isCurrentMonth: isSameMonth(date, firstDayOfMonth),
    isToday: isToday(date),
  }));
}

export function expandLeaveEventsIntoDailyMap(
  events: LeaveEvent[],
  employees: Employee[],
  holidays: Holiday[]
): Map<string, DailyLeaveData> {
  const dailyMap = new Map<string, DailyLeaveData>();
  const employeeMap = new Map(employees.map((e) => [e.id, e.name]));

  // Add holidays to the map
  for (const holiday of holidays) {
    const existing = dailyMap.get(holiday.date) || { leaves: [] };
    dailyMap.set(holiday.date, { ...existing, holiday });
  }

  // Expand leave events to daily entries
  for (const event of events) {
    const startDate = parseISO(event.startDate);
    const endDate = parseISO(event.endDate);

    let currentDate = startDate;
    while (currentDate <= endDate) {
      const dateString = format(currentDate, "yyyy-MM-dd");
      const existing = dailyMap.get(dateString) || { leaves: [] };

      existing.leaves.push({
        ...event,
        employeeName: employeeMap.get(event.employeeId) || "Unknown",
      });

      dailyMap.set(dateString, existing);
      currentDate = addDays(currentDate, 1);
    }
  }

  return dailyMap;
}

export function sortLeaves(
  leaves: (LeaveEvent & { employeeName: string })[],
  orderBy: OrderBy
): (LeaveEvent & { employeeName: string })[] {
  return [...leaves].sort((a, b) => {
    if (orderBy === "name") {
      return a.employeeName.localeCompare(b.employeeName);
    } else {
      // Sort by leave type, then by name
      const typeCompare = a.type.localeCompare(b.type);
      if (typeCompare !== 0) return typeCompare;
      return a.employeeName.localeCompare(b.employeeName);
    }
  });
}

export const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function getYearOptions(): number[] {
  const currentYear = new Date().getFullYear();
  return Array.from({ length: 5 }, (_, i) => currentYear - 2 + i);
}
