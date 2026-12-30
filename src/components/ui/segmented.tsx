import * as React from "react";
import * as Primitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

const list =
  "inline-flex h-9 items-center justify-center gap-1 rounded-lg bg-muted p-1 text-sm text-muted-foreground";
const item =
  "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1 font-medium transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm";

/** Выбор одного значения или режима. Для навигации по разделам используйте Tabs. */
export const SegmentedControl = Primitive.Root;
export const SegmentedContent = React.forwardRef<
  React.ElementRef<typeof Primitive.Content>,
  React.ComponentPropsWithoutRef<typeof Primitive.Content>
>(({ className, ...props }, ref) => (
  <Primitive.Content
    ref={ref}
    className={cn("mt-3 focus-visible:outline-none", className)}
    {...props}
  />
));
SegmentedContent.displayName = "SegmentedContent";

export const SegmentedList = React.forwardRef<
  React.ElementRef<typeof Primitive.List>,
  React.ComponentPropsWithoutRef<typeof Primitive.List>
>(({ className, ...props }, ref) => (
  <Primitive.List ref={ref} className={cn(list, className)} {...props} />
));
SegmentedList.displayName = "SegmentedList";

export const SegmentedTrigger = React.forwardRef<
  React.ElementRef<typeof Primitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof Primitive.Trigger>
>(({ className, ...props }, ref) => (
  <Primitive.Trigger ref={ref} className={cn(item, className)} {...props} />
));
SegmentedTrigger.displayName = "SegmentedTrigger";

// Совместимый API для кнопок со своими действиями, в том числе внутри Tooltip.
const TabMode = React.createContext(true);
export function Segmented({
  className,
  role = "tablist",
  onKeyDown,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <TabMode.Provider value={role === "tablist"}>
      <div
        role={role}
        className={cn(list, "h-auto", className)}
        {...props}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (
            e.defaultPrevented ||
            !["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)
          )
            return;
          const buttons = Array.from(
            e.currentTarget.querySelectorAll<HTMLButtonElement>(
              "button:not(:disabled):not([aria-disabled=true])"
            )
          );
          const i = buttons.indexOf(e.target as HTMLButtonElement);
          if (i < 0) return;
          e.preventDefault();
          const index =
            e.key === "Home"
              ? 0
              : e.key === "End"
              ? buttons.length - 1
              : (i + (e.key === "ArrowLeft" ? -1 : 1) + buttons.length) %
                buttons.length;
          buttons[index].focus();
          if (role === "tablist" && index !== i) buttons[index].click();
        }}
      />
    </TabMode.Provider>
  );
}

export interface SegmentedItemProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  icon?: React.ReactNode;
}

export const SegmentedItem = React.forwardRef<
  HTMLButtonElement,
  SegmentedItemProps
>(({ active = false, icon, className, children, ...props }, ref) => {
  const tab = React.useContext(TabMode);
  return (
    <button
      ref={ref}
      type="button"
      role={tab ? "tab" : "button"}
      aria-selected={tab ? active : undefined}
      aria-pressed={tab ? undefined : active}
      className={cn(item, className)}
      {...props}
      data-state={active ? "active" : "inactive"}
    >
      {icon}
      {children}
    </button>
  );
});
SegmentedItem.displayName = "SegmentedItem";
