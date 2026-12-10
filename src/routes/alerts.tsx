import { createFileRoute, Link } from "@tanstack/react-router";
import { Bike, ChevronRight, MessageCircle, PackageCheck, Settings, Sparkles, TicketPercent } from "lucide-react";
import { Page } from "@/components/rc/Page";
import { TopBar } from "@/components/rc/TopBar";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/store";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/alerts")({
  head: () => pageHead("Notifications", "Your latest RocksCart order updates and offers."),
  component: Alerts,
});

const alerts = [
  { icon: Bike, title: "Order #RC10482 is out for delivery", text: "Your rider Ravi has picked up your order and will reach you in about 8 minutes.", time: "5 min ago", unread: true, to: "/orders", orderId: "RC10482" },
  { icon: TicketPercent, title: "Flat ₹50 off on fresh produce", text: "Use FRESH50 on orders above ₹299. Today only!", time: "2 hrs ago", unread: true, to: "/cart" },
  { icon: Sparkles, title: "Alphonso mangoes are here 🥭", text: "Carbide-free Ratnagiri Hapus, now in stock.", time: "Yesterday", unread: false, to: "/product/mango" },
  { icon: PackageCheck, title: "Order #RC10371 has been delivered", text: "Delivered to your doorstep. Rate your experience and help us improve.", time: "4 days ago", unread: false, to: "/orders", orderId: "RC10371" },
];

function Alerts() {
  const { prefs } = useStore();
  return (
    <Page nav={false}>
      <TopBar
        title="Notifications"
        right={
          <Link to="/notifications" aria-label="Notification preferences" className="grid h-10 w-10 place-items-center rounded-full bg-surface text-primary shadow-card">
            <Settings className="h-5 w-5" />
          </Link>
        }
      />
      <ul className="space-y-2 px-4">
        {alerts.map((a) => (
          <li key={a.title}>
            {(() => {
              const cls = cn("flex gap-3 rounded-2xl p-4 shadow-card", a.unread ? "bg-card" : "bg-card/60");
              const body = (
                <>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary"><a.icon className="h-5 w-5" /></span>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-2 text-sm font-bold">
                  <span className="truncate">{a.title}</span>
                  {a.unread && <span className="h-2 w-2 shrink-0 rounded-full bg-sun" />}
                </p>
                <p className="text-xs text-muted-foreground">{a.text}</p>
                <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-semibold text-muted-foreground/80">
                  <span>{a.time}</span>
                  {a.orderId && prefs.whatsapp && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-leaf-soft px-2 py-0.5 text-primary">
                      <MessageCircle className="h-3 w-3" /> Also sent on WhatsApp
                    </span>
                  )}
                </p>
                {a.orderId && (
                  <p className="mt-2 inline-flex items-center gap-0.5 text-xs font-bold text-leaf">
                    View order details <ChevronRight className="h-3.5 w-3.5" />
                  </p>
                )}
              </div>
                </>
              );
              return a.orderId ? (
                <Link to="/track/$id" params={{ id: a.orderId }} className={cls}>{body}</Link>
              ) : (
                <Link to={a.to} className={cls}>{body}</Link>
              );
            })()}
          </li>
        ))}
      </ul>
    </Page>
  );
}
