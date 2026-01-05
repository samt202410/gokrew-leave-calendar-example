import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MONTHS, getYearOptions } from "@/utils/calendarUtils";
import { OrderBy } from "@/types/leave";
import { ChevronLeft, ChevronRight, Link2 } from "lucide-react";
import { toast } from "sonner";

interface CalendarHeaderProps {
  month: number;
  year: number;
  orderBy: OrderBy;
  onMonthChange: (month: number) => void;
  onYearChange: (year: number) => void;
  onOrderByChange: (orderBy: OrderBy) => void;
}

export function CalendarHeader({
  month,
  year,
  orderBy,
  onMonthChange,
  onYearChange,
  onOrderByChange,
}: CalendarHeaderProps) {
  const yearOptions = getYearOptions();

  const handlePrevMonth = () => {
    if (month === 0) {
      onMonthChange(11);
      onYearChange(year - 1);
    } else {
      onMonthChange(month - 1);
    }
  };

  const handleNextMonth = () => {
    if (month === 11) {
      onMonthChange(0);
      onYearChange(year + 1);
    } else {
      onMonthChange(month + 1);
    }
  };

  const handleSubscribe = () => {
    toast.success("Subscription link copied to clipboard!", {
      description: "You can now add this calendar to your preferred calendar app.",
    });
  };

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-6">
      {/* Title with month navigation */}
      <div className="flex items-center gap-3">
        <Button variant="outline" size="icon" onClick={handlePrevMonth}>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-2xl font-bold text-foreground min-w-[200px] text-center">
          {MONTHS[month]} {year}
        </h1>
        <Button variant="outline" size="icon" onClick={handleNextMonth}>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Order dropdown */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Order:</span>
          <Select value={orderBy} onValueChange={(v) => onOrderByChange(v as OrderBy)}>
            <SelectTrigger className="w-[130px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="name">Name</SelectItem>
              <SelectItem value="leaveType">Leave Type</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Month/Year selectors */}
        <div className="flex items-center gap-2">
          <Select value={month.toString()} onValueChange={(v) => onMonthChange(parseInt(v))}>
            <SelectTrigger className="w-[130px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {MONTHS.map((m, i) => (
                <SelectItem key={i} value={i.toString()}>
                  {m}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={year.toString()} onValueChange={(v) => onYearChange(parseInt(v))}>
            <SelectTrigger className="w-[90px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {yearOptions.map((y) => (
                <SelectItem key={y} value={y.toString()}>
                  {y}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Subscribe button */}
        <Button onClick={handleSubscribe} variant="outline" className="gap-2">
          <Link2 className="h-4 w-4" />
          <span className="hidden sm:inline">Subscribe to Company Calendar</span>
          <span className="sm:hidden">Subscribe</span>
        </Button>
      </div>
    </div>
  );
}
