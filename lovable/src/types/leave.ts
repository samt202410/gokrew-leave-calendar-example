export interface Employee {
  id: string;
  name: string;
}

export type LeaveType = "Vacation" | "Sickday" | "Sickleave" | "WFH" | "Personal";
export type LeaveStatus = "Scheduled" | "Executed" | "Cancelled";
export type DayPart = "AM" | "PM" | null;

export interface LeaveEvent {
  id: string;
  employeeId: string;
  type: LeaveType;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  dayPart?: DayPart;
  status?: LeaveStatus;
}

export interface Holiday {
  id: string;
  date: string; // YYYY-MM-DD
  name: string;
}

export interface DailyLeaveData {
  leaves: (LeaveEvent & { employeeName: string })[];
  holiday?: Holiday;
}

export type OrderBy = "name" | "leaveType";
