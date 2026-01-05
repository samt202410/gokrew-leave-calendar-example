import { useState, useMemo } from 'react';
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isToday,
  startOfWeek,
  endOfWeek,
  parseISO,
} from 'date-fns';
import { ChevronLeft, ChevronRight, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

type Employee = {
  id: string;
  name: string;
};

type LeaveType = 'Vacation' | 'Sickday' | 'Sickleave' | 'WFH' | 'Personal';
type DayPart = 'AM' | 'PM';
type LeaveStatus = 'Scheduled' | 'Executed' | 'Cancelled';

type LeaveEvent = {
  id: string;
  employeeId: string;
  type: LeaveType;
  startDate: string;
  endDate: string;
  dayPart?: DayPart | null;
  status?: LeaveStatus;
};

type Holiday = {
  id: string;
  date: string;
  name: string;
};

type DailyLeave = LeaveEvent & {
  employeeName: string;
};

const employees: Employee[] = [
  { id: 'e1', name: 'Alice Chen' },
  { id: 'e2', name: 'Bob Martinez' },
  { id: 'e3', name: 'Carol Williams' },
  { id: 'e4', name: 'David Kim' },
  { id: 'e5', name: 'Emma Johnson' },
  { id: 'e6', name: 'Frank Zhang' },
  { id: 'e7', name: 'Grace Taylor' },
  { id: 'e8', name: 'Henry Brown' },
  { id: 'e9', name: 'Iris Lee' },
  { id: 'e10', name: 'Jack Wilson' },
  { id: 'e11', name: 'Kate Anderson' },
  { id: 'e12', name: 'Leo Davis' },
];

const leaveEvents: LeaveEvent[] = [
  {
    id: 'l1',
    employeeId: 'e1',
    type: 'Vacation',
    startDate: '2026-01-05',
    endDate: '2026-01-09',
    status: 'Scheduled',
  },
  {
    id: 'l2',
    employeeId: 'e2',
    type: 'Sickday',
    startDate: '2026-01-08',
    endDate: '2026-01-08',
    dayPart: 'AM',
    status: 'Executed',
  },
  {
    id: 'l3',
    employeeId: 'e3',
    type: 'WFH',
    startDate: '2026-01-12',
    endDate: '2026-01-16',
    status: 'Scheduled',
  },
  {
    id: 'l4',
    employeeId: 'e4',
    type: 'Personal',
    startDate: '2026-01-15',
    endDate: '2026-01-15',
    dayPart: 'PM',
    status: 'Scheduled',
  },
  {
    id: 'l5',
    employeeId: 'e5',
    type: 'Vacation',
    startDate: '2026-01-20',
    endDate: '2026-01-23',
    status: 'Scheduled',
  },
  {
    id: 'l6',
    employeeId: 'e6',
    type: 'Sickleave',
    startDate: '2026-01-22',
    endDate: '2026-01-22',
    status: 'Executed',
  },
  {
    id: 'l7',
    employeeId: 'e7',
    type: 'Vacation',
    startDate: '2025-12-30',
    endDate: '2026-01-02',
    status: 'Scheduled',
  },
  {
    id: 'l8',
    employeeId: 'e8',
    type: 'WFH',
    startDate: '2026-01-27',
    endDate: '2026-01-30',
    status: 'Scheduled',
  },
  {
    id: 'l9',
    employeeId: 'e9',
    type: 'Vacation',
    startDate: '2026-01-15',
    endDate: '2026-01-15',
    status: 'Cancelled',
  },
  {
    id: 'l10',
    employeeId: 'e10',
    type: 'Personal',
    startDate: '2026-01-08',
    endDate: '2026-01-08',
    status: 'Scheduled',
  },
  {
    id: 'l11',
    employeeId: 'e11',
    type: 'Vacation',
    startDate: '2026-01-08',
    endDate: '2026-01-08',
    status: 'Scheduled',
  },
  {
    id: 'l12',
    employeeId: 'e12',
    type: 'Sickday',
    startDate: '2026-01-08',
    endDate: '2026-01-08',
    status: 'Executed',
  },
  {
    id: 'l13',
    employeeId: 'e1',
    type: 'WFH',
    startDate: '2026-01-08',
    endDate: '2026-01-08',
    dayPart: 'PM',
    status: 'Cancelled',
  },
  {
    id: 'l14',
    employeeId: 'e4',
    type: 'Vacation',
    startDate: '2026-01-08',
    endDate: '2026-01-08',
    status: 'Scheduled',
  },
  {
    id: 'l15',
    employeeId: 'e5',
    type: 'Sickleave',
    startDate: '2026-01-08',
    endDate: '2026-01-08',
    status: 'Executed',
  },
];

const holidays: Holiday[] = [
  { id: 'h1', date: '2026-01-01', name: "New Year's Day" },
  { id: 'h2', date: '2026-01-19', name: 'Martin Luther King Jr. Day' },
];

const LEAVE_TYPE_COLORS: Record<LeaveType, string> = {
  Vacation: 'bg-blue-100 text-blue-800 border-blue-200',
  Sickday: 'bg-orange-100 text-orange-800 border-orange-200',
  Sickleave: 'bg-red-100 text-red-800 border-red-200',
  WFH: 'bg-green-100 text-green-800 border-green-200',
  Personal: 'bg-amber-100 text-amber-800 border-amber-200',
};

function getDaysForMonthGrid(year: number, month: number): Date[] {
  const firstDay = startOfMonth(new Date(year, month));
  const lastDay = endOfMonth(new Date(year, month));

  const startDay = startOfWeek(firstDay, { weekStartsOn: 1 });
  const endDay = endOfWeek(lastDay, { weekStartsOn: 1 });

  return eachDayOfInterval({ start: startDay, end: endDay });
}

function expandLeaveEventsIntoDailyMap(
  events: LeaveEvent[],
  employees: Employee[]
): Map<string, DailyLeave[]> {
  const map = new Map<string, DailyLeave[]>();
  const employeeMap = new Map(employees.map((e) => [e.id, e.name]));

  events.forEach((event) => {
    if (event.status === 'Cancelled') return;

    const start = parseISO(event.startDate);
    const end = parseISO(event.endDate);

    const days = eachDayOfInterval({ start, end });

    days.forEach((day) => {
      const dateKey = format(day, 'yyyy-MM-dd');
      const dailyLeave: DailyLeave = {
        ...event,
        employeeName: employeeMap.get(event.employeeId) || 'Unknown',
      };

      if (!map.has(dateKey)) {
        map.set(dateKey, []);
      }
      map.get(dateKey)!.push(dailyLeave);
    });
  });

  return map;
}

function sortLeaves(
  leaves: DailyLeave[],
  orderBy: 'name' | 'type'
): DailyLeave[] {
  return [...leaves].sort((a, b) => {
    if (orderBy === 'name') {
      return a.employeeName.localeCompare(b.employeeName);
    } else {
      if (a.type !== b.type) {
        return a.type.localeCompare(b.type);
      }
      return a.employeeName.localeCompare(b.employeeName);
    }
  });
}

function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 1));
  const [orderBy, setOrderBy] = useState<'name' | 'type'>('name');
  const [selectedDayLeaves, setSelectedDayLeaves] = useState<{
    date: string;
    leaves: DailyLeave[];
  } | null>(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const days = useMemo(() => getDaysForMonthGrid(year, month), [year, month]);
  const leaveMap = useMemo(
    () => expandLeaveEventsIntoDailyMap(leaveEvents, employees),
    []
  );
  const holidayMap = useMemo(() => {
    return new Map(holidays.map((h) => [h.date, h]));
  }, []);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleSubscribe = () => {
    toast.success('Subscription link copied to clipboard!');
  };

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-neutral-50">
        <div className="sticky top-0 z-10 bg-white border-b border-neutral-200">
          <div className="px-6 py-4">
            <div className="flex items-center gap-6 mb-4">
              <nav className="flex gap-1">
                {['Calendar', 'Wallchart', 'Members', 'Report'].map((tab) => (
                  <button
                    key={tab}
                    className={cn(
                      'px-4 py-2 text-sm font-medium rounded-md transition-colors',
                      tab === 'Calendar'
                        ? 'bg-neutral-100 text-neutral-900'
                        : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50'
                    )}
                  >
                    {tab}
                  </button>
                ))}
              </nav>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <h1 className="text-2xl font-semibold text-neutral-900">
                  {format(currentDate, 'MMMM yyyy')}
                </h1>
                <div className="flex items-center gap-1">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handlePrevMonth}
                    className="h-8 w-8"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleNextMonth}
                    className="h-8 w-8"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-neutral-600">Order:</span>
                  <Select
                    value={orderBy}
                    onValueChange={(value) =>
                      setOrderBy(value as 'name' | 'type')
                    }
                  >
                    <SelectTrigger className="w-[140px] h-9">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="name">Name</SelectItem>
                      <SelectItem value="type">Leave Type</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSubscribe}
                  className="gap-2"
                >
                  <Bell className="h-4 w-4" />
                  Subscribe to Company Calendar
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6">
          <Card className="overflow-hidden">
            <div className="grid grid-cols-7 border-b border-neutral-200 bg-neutral-50">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                <div
                  key={day}
                  className="px-3 py-3 text-center text-sm font-semibold text-neutral-700"
                >
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7">
              {days.map((day, idx) => {
                const dateKey = format(day, 'yyyy-MM-dd');
                const dayLeaves = leaveMap.get(dateKey) || [];
                const sortedLeaves = sortLeaves(dayLeaves, orderBy);
                const holiday = holidayMap.get(dateKey);
                const isCurrentMonth = isSameMonth(day, currentDate);
                const isTodayDate = isToday(day);

                return (
                  <DayCell
                    key={idx}
                    day={day}
                    isCurrentMonth={isCurrentMonth}
                    isToday={isTodayDate}
                    leaves={sortedLeaves}
                    holiday={holiday}
                    onShowMore={() =>
                      setSelectedDayLeaves({ date: dateKey, leaves: sortedLeaves })
                    }
                  />
                );
              })}
            </div>
          </Card>
        </div>

        <Dialog
          open={!!selectedDayLeaves}
          onOpenChange={() => setSelectedDayLeaves(null)}
        >
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>
                {selectedDayLeaves &&
                  format(parseISO(selectedDayLeaves.date), 'MMMM d, yyyy')}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-2 max-h-[400px] overflow-y-auto">
              {selectedDayLeaves?.leaves.map((leave) => (
                <div
                  key={leave.id}
                  className={cn(
                    'p-3 rounded-md border',
                    LEAVE_TYPE_COLORS[leave.type]
                  )}
                >
                  <div className="font-medium">{leave.employeeName}</div>
                  <div className="text-sm flex items-center gap-2 mt-1">
                    <span>{leave.type}</span>
                    {leave.dayPart && (
                      <span className="px-1.5 py-0.5 text-xs bg-white rounded border">
                        {leave.dayPart}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-neutral-600 mt-1">
                    {format(parseISO(leave.startDate), 'MMM d')} -{' '}
                    {format(parseISO(leave.endDate), 'MMM d')}
                  </div>
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </TooltipProvider>
  );
}

type DayCellProps = {
  day: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  leaves: DailyLeave[];
  holiday?: Holiday;
  onShowMore: () => void;
};

function DayCell({
  day,
  isCurrentMonth,
  isToday,
  leaves,
  holiday,
  onShowMore,
}: DayCellProps) {
  const MAX_VISIBLE = 4;
  const visibleLeaves = leaves.slice(0, MAX_VISIBLE);
  const remainingCount = leaves.length - MAX_VISIBLE;

  return (
    <div
      className={cn(
        'min-h-[120px] border-r border-b border-neutral-200 p-2 bg-white',
        !isCurrentMonth && 'bg-neutral-50',
        isToday && 'ring-2 ring-blue-500 ring-inset'
      )}
    >
      <div
        className={cn(
          'text-sm font-medium mb-1',
          isCurrentMonth ? 'text-neutral-900' : 'text-neutral-400',
          isToday && 'text-blue-600'
        )}
      >
        {format(day, 'd')}
      </div>

      <div className="space-y-1">
        {holiday && (
          <div className="px-2 py-1 text-xs font-medium bg-pink-100 text-pink-800 border border-pink-200 rounded truncate">
            {holiday.name}
          </div>
        )}

        {visibleLeaves.map((leave) => (
          <LeaveChip key={leave.id} leave={leave} />
        ))}

        {remainingCount > 0 && (
          <button
            onClick={onShowMore}
            className="w-full px-2 py-1 text-xs font-medium text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded transition-colors"
          >
            +{remainingCount} more
          </button>
        )}
      </div>
    </div>
  );
}

type LeaveChipProps = {
  leave: DailyLeave;
};

function LeaveChip({ leave }: LeaveChipProps) {
  const dateRange =
    leave.startDate === leave.endDate
      ? format(parseISO(leave.startDate), 'MMM d')
      : `${format(parseISO(leave.startDate), 'MMM d')} - ${format(
          parseISO(leave.endDate),
          'MMM d'
        )}`;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div
          className={cn(
            'px-2 py-1 text-xs border rounded truncate cursor-default',
            LEAVE_TYPE_COLORS[leave.type]
          )}
        >
          <div className="flex items-center gap-1">
            <span className="truncate font-medium">{leave.employeeName}</span>
            <span className="text-neutral-500">→</span>
            <span className="truncate">{leave.type}</span>
            {leave.dayPart && (
              <span className="ml-auto px-1 py-0.5 text-[10px] bg-white rounded border flex-shrink-0">
                {leave.dayPart}
              </span>
            )}
          </div>
        </div>
      </TooltipTrigger>
      <TooltipContent side="top" className="max-w-xs">
        <div className="space-y-1">
          <div className="font-semibold">{leave.employeeName}</div>
          <div className="text-sm">
            <span className="font-medium">Type:</span> {leave.type}
          </div>
          <div className="text-sm">
            <span className="font-medium">Dates:</span> {dateRange}
          </div>
          {leave.dayPart && (
            <div className="text-sm">
              <span className="font-medium">Part:</span> {leave.dayPart}
            </div>
          )}
          <div className="text-sm">
            <span className="font-medium">Status:</span> {leave.status}
          </div>
        </div>
      </TooltipContent>
    </Tooltip>
  );
}

export default CalendarPage;
