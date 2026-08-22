import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface AnalyticsCardProps {
  title: string;
  value: string | number;
  change?: string;
  className?: string;
}

export function AnalyticsCard({
  title,
  value,
  change,
  className,
}: AnalyticsCardProps) {
  const isPositive = change?.startsWith("+");
  const isNegative = change?.startsWith("-");

  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {change && (
          <p
            className={cn(
              "text-xs font-medium mt-1",
              isPositive && "text-emerald-600 dark:text-emerald-400",
              isNegative && "text-rose-600 dark:text-rose-400",
              !isPositive && !isNegative && "text-muted-foreground"
            )}
          >
            {change} from last month
          </p>
        )}
      </CardContent>
    </Card>
  );
}