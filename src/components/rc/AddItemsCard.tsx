import { useNavigate } from "@tanstack/react-router";
import { ShoppingBasket, Timer } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ADD_ITEMS_WINDOW_MINUTES, addItemsMsLeft, canAddItems } from "@/lib/pricing";
import { useStore, type Order } from "@/lib/store";

const formatTimeLeft = (ms: number) => {
  const s = Math.ceil(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

// The clock starts after hydration so the server and the browser render the same markup.
function useNow() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);
  return now;
}

/** "Forgot to add something?" offer shown on a just-placed order while its add-items window is open. */
export function AddItemsCard({ order }: { order: Order }) {
  const navigate = useNavigate();
  const { startAddItems } = useStore();
  const now = useNow();
  if (now === null || !canAddItems(order, now)) return null;
  return (
    <section aria-label="Add items to this order" className="rounded-2xl border-2 border-dashed border-leaf/50 bg-leaf-soft p-4">
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-surface text-primary">
          <ShoppingBasket className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h2 className="text-base font-extrabold text-primary">Forgot to add something?</h2>
          <p className="text-sm text-foreground">Add items now at no extra fee.</p>
          <p className="mt-1 flex items-center gap-1 text-xs font-bold text-primary">
            <Timer className="h-3.5 w-3.5" aria-hidden="true" /> {formatTimeLeft(addItemsMsLeft(order.date, now))} left of {ADD_ITEMS_WINDOW_MINUTES} minutes
          </p>
        </div>
      </div>
      <Button
        variant="brand"
        className="mt-3 w-full"
        onClick={() => {
          startAddItems(order.id);
          toast.success("Add what you forgot – no extra delivery fee");
          navigate({ to: "/home" });
        }}
      >
        Add items
      </Button>
    </section>
  );
}

/** Strip shown on cart and checkout while the cart is being added to an earlier order. */
export function AddingToOrderNotice() {
  const { addOnOrder, stopAddItems } = useStore();
  const now = useNow();
  const stop = useRef(stopAddItems);
  stop.current = stopAddItems;
  const expired = !!addOnOrder && now !== null && !canAddItems(addOnOrder, now);

  useEffect(() => {
    if (!expired) return;
    stop.current();
    toast(`The ${ADD_ITEMS_WINDOW_MINUTES}-minute window to add items has ended`);
  }, [expired]);

  if (!addOnOrder || expired) return null;
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl bg-leaf-soft px-4 py-3">
      <ShoppingBasket className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
      <p className="min-w-0 text-sm text-primary">
        <span className="block truncate font-extrabold">Adding to order #{addOnOrder.id}</span>
        <span className="block text-xs">
          No extra delivery fee{now !== null && ` · ${formatTimeLeft(addItemsMsLeft(addOnOrder.date, now))} left`}
        </span>
      </p>
      <button type="button" onClick={stopAddItems} className="shrink-0 text-xs font-bold text-destructive">
        Cancel
      </button>
    </div>
  );
}
