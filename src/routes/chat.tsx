import { createFileRoute, Link } from "@tanstack/react-router";
import { Bot, SendHorizontal } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Page } from "@/components/rc/Page";
import { TopBar } from "@/components/rc/TopBar";
import { BOT_NAME, botReply, quickReplies, welcomeMessage, type BotLink, type BotReply } from "@/lib/chatbot";
import { formatINR } from "@/lib/pricing";
import { pageHead } from "@/lib/seo";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/chat")({
  head: () => pageHead("Chat with us", "Ask the RocksCart Assistant about your order, delivery, offers, payments or any product."),
  component: Chat,
});

interface ChatMessage extends BotReply {
  id: number;
  from: "bot" | "user";
}

const linkCls = "rounded-full border border-primary/30 bg-surface px-3 py-1.5 text-xs font-bold text-primary transition active:scale-95";

function ReplyLink({ link }: { link: BotLink }) {
  if (link.to === "/track/$id") {
    return (
      <Link to="/track/$id" params={{ id: link.id }} className={linkCls}>
        {link.label}
      </Link>
    );
  }
  return (
    <Link to={link.to} className={linkCls}>
      {link.label}
    </Link>
  );
}

function Chat() {
  const { orders } = useStore();
  const [messages, setMessages] = useState<ChatMessage[]>([{ id: 0, from: "bot", text: welcomeMessage, links: [], products: [] }]);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, typing]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text || typing) return;
    setDraft("");
    setMessages((m) => [...m, { id: m.length, from: "user", text, links: [], products: [] }]);
    setTyping(true);
    timer.current = setTimeout(() => {
      const answer = botReply(text, { orders });
      setMessages((m) => [...m, { id: m.length, from: "bot", ...answer }]);
      setTyping(false);
    }, 500);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(draft);
  };

  return (
    <Page nav={false} cartBar={false} className="pb-40">
      <TopBar title={BOT_NAME} subtitle="Usually replies instantly" fallback="/home" />
      <ol aria-label="Conversation" aria-live="polite" className="flex flex-1 flex-col gap-3 px-4 pt-1">
        {messages.map((m) => (
          <li key={m.id} className={cn("flex animate-rise items-end gap-2", m.from === "user" && "justify-end")}>
            {m.from === "bot" && (
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-leaf-soft text-primary">
                <Bot className="h-4 w-4" aria-hidden="true" />
              </span>
            )}
            <div className={cn("max-w-[80%] space-y-2", m.from === "user" && "flex flex-col items-end")}>
              <p
                className={cn(
                  "whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                  m.from === "user" ? "rounded-br-md bg-primary text-primary-foreground" : "rounded-bl-md bg-card text-foreground shadow-card",
                )}
              >
                <span className="sr-only">{m.from === "user" ? "You: " : "Assistant: "}</span>
                {m.text}
              </p>
              {m.products.length > 0 && (
                <div className="space-y-2">
                  {m.products.map((p) => (
                    <Link key={p.id} to="/product/$id" params={{ id: p.id }} className="flex items-center gap-3 rounded-2xl bg-card p-2 pr-3 shadow-card">
                      <img src={p.image} alt="" loading="lazy" width={48} height={48} className="h-12 w-12 shrink-0 rounded-xl bg-cream object-cover" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-bold text-foreground">{p.name}</span>
                        <span className="block truncate text-xs text-muted-foreground">{p.variants[0]?.label}</span>
                      </span>
                      {p.variants[0] && <span className="rounded-lg bg-primary px-2 py-1 text-xs font-extrabold text-primary-foreground">{formatINR(p.variants[0].price)}</span>}
                    </Link>
                  ))}
                </div>
              )}
              {m.links.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {m.links.map((l) => (
                    <ReplyLink key={l.label} link={l} />
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
        {typing && (
          <li className="flex items-end gap-2">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-leaf-soft text-primary">
              <Bot className="h-4 w-4" aria-hidden="true" />
            </span>
            <p className="rounded-2xl rounded-bl-md bg-card px-3.5 py-2.5 text-sm text-muted-foreground shadow-card">Typing…</p>
          </li>
        )}
      </ol>
      <div ref={endRef} className="scroll-mb-36" />

      <div className="fixed bottom-0 left-1/2 z-40 w-full max-w-[430px] -translate-x-1/2 border-t border-border bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md">
        <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 pt-3" aria-label="Suggested questions" role="group">
          {quickReplies.map((q) => (
            <button key={q} type="button" onClick={() => send(q)} className="shrink-0 rounded-full bg-secondary px-3 py-1.5 text-xs font-bold text-primary transition active:scale-95">
              {q}
            </button>
          ))}
        </div>
        <form onSubmit={onSubmit} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-4 py-3">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            aria-label="Type your message"
            placeholder="Type your message…"
            autoComplete="off"
            className="h-11 min-w-0 rounded-full border border-input bg-background px-4 text-sm text-foreground outline-hidden placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/40"
          />
          <button type="submit" aria-label="Send message" disabled={!draft.trim() || typing} className="grid h-11 w-11 place-items-center rounded-full bg-primary text-primary-foreground transition active:scale-95 disabled:opacity-50">
            <SendHorizontal className="h-5 w-5" />
          </button>
        </form>
      </div>
    </Page>
  );
}
