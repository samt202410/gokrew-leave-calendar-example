import { LeaveEvent, Holiday } from "@/types/leave";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { LeaveChip } from "./LeaveChip";
import { format, parseISO } from "date-fns";

interface MoreLeavesPopoverProps {
  date: string;
  leaves: (LeaveEvent & { employeeName: string })[];
  holiday?: Holiday;
  hiddenCount: number;
}

export function MoreLeavesPopover({
  date,
  leaves,
  holiday,
  hiddenCount,
}: MoreLeavesPopoverProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="text-xs text-primary font-medium hover:underline mt-1 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1 rounded">
          +{hiddenCount} more
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-4" align="start">
        <div className="space-y-3">
          <h4 className="font-semibold text-sm">
            {format(parseISO(date), "EEEE, MMMM d, yyyy")}
          </h4>
          
          {holiday && (
            <div className="holiday-chip inline-block">
              🎉 {holiday.name}
            </div>
          )}
          
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {leaves.map((leave) => (
              <LeaveChip key={leave.id} leave={leave} />
            ))}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
