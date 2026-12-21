import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Compass,
  Copy,
  Globe,
  RotateCcw,
  Sparkles,
  X
} from 'lucide-react';
import {
  askPhoenixChatbot,
  AssistantAction,
  WebSourceCitation
} from '../../utils/phoenixAssistantEngine';
import { soundEngine } from '../../utils/soundEngine';

interface PhoenixAssistantWidgetProps {
  onNavigate: (path: string) => void;
  onOpenOrgChart: () => void;
  isHome?: boolean;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  markdown: string;
  sourceLabel?: string;
  webSources?: WebSourceCitation[];
  actions?: AssistantAction[];
}

const STARTER_PROMPTS = [
  'Who leads Team Phoenix?',
  'Explain Aeris, Velocis & Ignis',
  'What is Baja SAEINDIA?',
  'How do I join Team Phoenix?'
];

const INITIAL_WELCOME: ChatMessage = {
  id: 'welcome',
  sender: 'assistant',
  markdown:
    "Hi! I'm **Phoenix AI**. Ask me anything about **Team Phoenix** (leadership, divisions, projects, or the Charter) or ask any general question—I'll search the web live to answer.",
  actions: [
    { label: 'Organizational Chart', openOrgChart: true },
    { label: 'Official Charter', path: '/charter' }
  ]
};

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return tokens.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic text-neutral-400">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 rounded bg-white/10 font-mono text-[11.5px] text-amber-300"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function FormattedMarkdown({ markdown }: { markdown: string }) {
  const lines = markdown.split('\n');
  const blocks: React.ReactNode[] = [];
  let bulletBuffer: string[] = [];

  const flushBullets = (keyPrefix: string) => {
    if (bulletBuffer.length === 0) return;
    blocks.push(
      <ul key={keyPrefix} className="space-y-1.5 pl-1 my-1.5">
        {bulletBuffer.map((item, idx) => (
          <li
            key={idx}
            className="flex items-start gap-2.5 text-[13px] text-neutral-200 leading-[1.55]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400/90 mt-[7px] shrink-0" />
            <span>{renderInlineMarkdown(item)}</span>
          </li>
        ))}
      </ul>
    );
    bulletBuffer = [];
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushBullets(`ul-${idx}`);
      return;
    }
    if (line.startsWith('- ') || line.startsWith('• ')) {
      bulletBuffer.push(line.slice(2).trim());
      return;
    }
    flushBullets(`ul-before-${idx}`);
    blocks.push(
      <p key={`p-${idx}`} className="text-[13px] text-neutral-200 leading-[1.6]">
        {renderInlineMarkdown(line)}
      </p>
    );
  });
  flushBullets('ul-end');

  return <div className="space-y-2">{blocks}</div>;
}

export const PhoenixAssistantWidget: React.FC<PhoenixAssistantWidgetProps> = ({
  onNavigate,
  onOpenOrgChart,
  isHome = false
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLauncherHovered, setIsLauncherHovered] = useState(false);
  const [input, setInput] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_WELCOME]);

  const listRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    setTimeout(() => {
      if (listRef.current) {
        listRef.current.scrollTop = listRef.current.scrollHeight;
      }
    }, 50);
  };

  // Strict scroll isolation: keep mouse wheel/trackpad scroll strictly inside Phoenix AI whenever cursor is over the panel
  useEffect(() => {
    if (!isOpen || !panelRef.current) return;
    const panelEl = panelRef.current;

    const handlePanelWheel = (e: WheelEvent) => {
      e.stopPropagation();

      const listEl = listRef.current;
      const target = e.target as Node | null;
      const insideMessages = !!(listEl && target && listEl.contains(target));

      if (!insideMessages || !listEl) {
        e.preventDefault();
        return;
      }

      const { scrollTop, scrollHeight, clientHeight } = listEl;
      const isScrollable = scrollHeight > clientHeight + 1;
      if (!isScrollable) {
        e.preventDefault();
        return;
      }

      const atTop = scrollTop <= 0;
      const atBottom = scrollTop + clientHeight >= scrollHeight - 1;
      if ((e.deltaY < 0 && atTop) || (e.deltaY > 0 && atBottom)) {
        e.preventDefault();
      }
    };

    panelEl.addEventListener('wheel', handlePanelWheel, { passive: false });
    return () => {
      panelEl.removeEventListener('wheel', handlePanelWheel);
    };
  }, [isOpen]);

  const sendQuery = async (rawText?: string) => {
    const query = (rawText ?? input).trim();
    if (!query || isSearching) return;

    soundEngine.playClick();
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      markdown: query
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!rawText) setInput('');
    setIsSearching(true);
    scrollToBottom();

    try {
      const history = messages
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({ sender: m.sender, markdown: m.markdown }));
      const { reply } = await askPhoenixChatbot(query, history);
      const botMsg: ChatMessage = {
        id: `a-${Date.now() + 1}`,
        sender: 'assistant',
        markdown: reply.markdown,
        sourceLabel: reply.sourceLabel,
        webSources: reply.webSources,
        actions: reply.actions
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setIsSearching(false);
      scrollToBottom();
    }
  };

  const handleResetChat = () => {
    soundEngine.playClick();
    setMessages([INITIAL_WELCOME]);
    setInput('');
  };

  const handleCopy = async (id: string, markdown: string) => {
    const plain = markdown.replace(/\*\*/g, '').replace(/`/g, '');
    try {
      await navigator.clipboard.writeText(plain);
      setCopiedId(id);
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1600);
    } catch {
      // Ignore clipboard failures cleanly
    }
  };

  const handleAction = (act: AssistantAction) => {
    soundEngine.playClick();
    if (act.downloadUrl) {
      const a = document.createElement('a');
      a.href = act.downloadUrl;
      a.download = act.downloadFilename || 'Team-Phoenix-Document.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return;
    }
    if (act.externalUrl) {
      window.open(act.externalUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setIsOpen(false);
    if (act.openOrgChart) {
      onOpenOrgChart();
    } else if (act.path) {
      onNavigate(act.path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const positionClass = isHome
    ? 'bottom-20 right-4 sm:bottom-8 sm:right-[218px]'
    : 'bottom-5 right-4 sm:bottom-8 sm:right-8';

  const hasUserMessages = messages.some((m) => m.sender === 'user');
  const isExpandedPill = isLauncherHovered;

  const openOrCloseChat = () => {
    soundEngine.playClick();
    setIsOpen((wasOpen) => {
      if (!wasOpen) {
        setMessages([INITIAL_WELCOME]);
        setInput('');
        setIsSearching(false);
        setCopiedId(null);
      }
      return !wasOpen;
    });
  };

  const closeChat = () => {
    soundEngine.playClick();
    setIsOpen(false);
  };

  return (
    <>
      {isOpen && (
        <div
          ref={panelRef}
          data-phoenix-ai-panel="true"
          onTouchMove={(e) => e.stopPropagation()}
          onKeyDown={(e) => e.stopPropagation()}
          className={`fixed ${
            isHome ? 'bottom-32 sm:bottom-24' : 'bottom-20 sm:bottom-24'
          } inset-x-3 sm:inset-x-auto sm:right-8 z-40 sm:w-[468px] h-[min(560px,calc(100dvh-13.5rem))] max-h-[calc(100dvh-13.5rem)] sm:max-h-[75vh] rounded-3xl border border-white/15 bg-[#07090f]/45 backdrop-blur-xl shadow-[0_28px_80px_rgba(0,0,0,0.82)] flex flex-col overflow-hidden animate-fade-in pointer-events-auto`}
        >
          {/* Minimal Chatbot Header */}
          <div className="px-4 py-3 border-b border-white/10 bg-white/[0.04] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-amber-500 via-orange-400 to-sky-400 p-[1.5px] shrink-0">
                <div className="w-full h-full rounded-full bg-[#090b12] flex items-center justify-center">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <h4 className="font-['Space_Grotesk'] text-sm font-bold text-white leading-none">
                  Phoenix AI
                </h4>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[10px] font-medium text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Live Web
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleResetChat}
                title="New chat"
                aria-label="New chat"
                className="p-1.5 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={closeChat}
                aria-label="Close Phoenix AI"
                className="p-1.5 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Conversational Stream (scroll-contained inside dialog only) */}
          <div
            ref={listRef}
            className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 space-y-5 text-left"
          >
            {messages.map((msg) =>
              msg.sender === 'user' ? (
                <div key={msg.id} className="flex justify-end">
                  <div className="max-w-[82%] rounded-2xl rounded-br-sm bg-white/12 border border-white/10 text-white px-3.5 py-2.5 text-[13px] leading-relaxed">
                    {msg.markdown}
                  </div>
                </div>
              ) : (
                <div key={msg.id} className="flex items-start gap-2.5 group">
                  <div className="w-6 h-6 rounded-full bg-amber-500/15 border border-amber-500/35 flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="w-3 h-3 text-amber-400" />
                  </div>

                  <div className="flex-1 min-w-0 space-y-2.5">
                    <FormattedMarkdown markdown={msg.markdown} />

                    {/* Live Web Sources */}
                    {msg.webSources && msg.webSources.length > 0 && (
                      <div className="pt-1 flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 text-[10.5px] text-neutral-400 mr-0.5">
                          <Globe className="w-3 h-3 text-sky-400" />
                          Sources:
                        </span>
                        {msg.webSources.map((src) => {
                          const chipLabel =
                            src.domain === 'en.wikipedia.org'
                              ? src.title.replace(/\s*—\s*Wikipedia$/i, '')
                              : src.domain;
                          return (
                            <a
                              key={src.url}
                              href={src.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={src.title}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 text-[10.5px] text-sky-300 hover:text-white transition-colors max-w-[185px] truncate"
                            >
                              <span className="truncate">{chipLabel}</span>
                              <ArrowUpRight className="w-2.5 h-2.5 shrink-0 opacity-75" />
                            </a>
                          );
                        })}
                      </div>
                    )}

                    {/* Subtle Contextual Actions + Copy */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      {msg.actions &&
                        msg.actions.map((act) => (
                          <button
                            key={act.label}
                            type="button"
                            onClick={() => handleAction(act)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.05] hover:bg-amber-500/20 border border-white/12 hover:border-amber-500/40 text-[11px] font-medium text-neutral-200 hover:text-amber-200 transition-colors cursor-pointer"
                          >
                            {act.openOrgChart && <Compass className="w-3 h-3 text-amber-400" />}
                            <span>{act.label}</span>
                            <ArrowUpRight className="w-3 h-3 opacity-70" />
                          </button>
                        ))}

                      {msg.id !== 'welcome' && (
                        <button
                          type="button"
                          onClick={() => handleCopy(msg.id, msg.markdown)}
                          aria-label="Copy answer"
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10.5px] text-neutral-500 hover:text-neutral-200 hover:bg-white/5 transition-colors cursor-pointer"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-400" />
                              <span className="text-emerald-400">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )
            )}

            {/* Animated Searching / Thinking State */}
            {isSearching && (
              <div className="flex items-start gap-2.5">
                <div className="w-6 h-6 rounded-full bg-amber-500/15 border border-amber-500/35 flex items-center justify-center shrink-0">
                  <Globe className="w-3 h-3 text-amber-400 animate-spin" />
                </div>
                <div className="pt-0.5 flex items-center gap-2 text-xs text-neutral-300">
                  <span>Searching the web & compiling answer</span>
                  <span className="inline-flex gap-1">
                    <span className="w-1 h-1 rounded-full bg-amber-400 animate-bounce" />
                    <span
                      className="w-1 h-1 rounded-full bg-amber-400 animate-bounce"
                      style={{ animationDelay: '0.15s' }}
                    />
                    <span
                      className="w-1 h-1 rounded-full bg-amber-400 animate-bounce"
                      style={{ animationDelay: '0.3s' }}
                    />
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Starter Chips before long thread */}
          {!hasUserMessages && (
            <div className="px-3.5 pb-2 flex gap-1.5 overflow-x-auto shrink-0">
              {STARTER_PROMPTS.map((qp) => (
                <button
                  key={qp}
                  type="button"
                  onClick={() => sendQuery(qp)}
                  className="shrink-0 px-2.5 py-1 rounded-full border border-white/12 bg-white/[0.04] hover:border-amber-500/45 hover:text-amber-300 text-[11px] text-neutral-300 transition-colors cursor-pointer"
                >
                  {qp}
                </button>
              ))}
            </div>
          )}

          {/* ChatGPT / Claude style Input Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuery();
            }}
            className="p-3 pt-1.5 bg-gradient-to-t from-black/30 to-transparent shrink-0"
          >
            <div className="flex items-center gap-2 rounded-2xl bg-white/[0.06] border border-white/15 focus-within:border-amber-500/60 px-3 py-1.5 transition-colors">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Message Phoenix AI..."
                className="flex-1 bg-transparent py-1.5 text-[13px] text-white placeholder-neutral-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || isSearching}
                aria-label="Send message"
                className={`p-1.5 rounded-full transition-colors shrink-0 ${
                  input.trim() && !isSearching
                    ? 'bg-amber-500 hover:bg-amber-400 text-black cursor-pointer'
                    : 'bg-white/10 text-neutral-500 cursor-not-allowed'
                }`}
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Iconic Circular Button that smoothly expands into Pill shape on hover */}
      <button
        type="button"
        onClick={openOrCloseChat}
        onMouseEnter={() => setIsLauncherHovered(true)}
        onMouseLeave={() => setIsLauncherHovered(false)}
        aria-label={isOpen ? 'Close Phoenix AI' : 'Open Phoenix AI'}
        className={`fixed ${positionClass} z-40 rounded-full p-[1.5px] bg-gradient-to-r from-amber-500 via-orange-500 to-sky-400 shadow-[0_0_24px_rgba(245,158,11,0.32)] transition-all duration-200 ease-out cursor-pointer group pointer-events-auto`}
      >
        <div
          className={`h-10 rounded-full bg-[#07090f]/95 group-hover:bg-amber-500 flex items-center justify-center font-mono text-[10.5px] sm:text-[11px] font-bold uppercase tracking-widest text-amber-400 group-hover:text-black transition-all duration-200 ease-out overflow-hidden whitespace-nowrap ${
            isExpandedPill ? 'px-4 gap-2' : 'w-10 px-0 gap-0'
          }`}
        >
          {isOpen ? (
            <X className="w-4 h-4 shrink-0" />
          ) : (
            <Sparkles className="w-4 h-4 shrink-0" />
          )}
          {isExpandedPill && (
            <span className="whitespace-nowrap">
              {isOpen ? 'Close AI' : 'Ask Phoenix AI'}
            </span>
          )}
        </div>
      </button>
    </>
  );
};
