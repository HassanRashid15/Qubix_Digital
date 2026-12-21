import { useState, useRef, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Send, Bot, User, Sparkles, ArrowRight, MapPin } from '@/icons';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
}

interface NavOffer {
  label: string;
  path: string;
}

interface AIChatScreenProps {
  isOpen: boolean;
  onClose: () => void;
}

type Context = 'initial' | 'services' | 'team' | 'contact' | 'portfolio' | 'technologies' | 'general';

const PAGE_ROUTES: Partial<Record<Context, NavOffer>> = {
  services:     { label: 'Services page', path: '/services' },
  portfolio:    { label: 'Portfolio page', path: '/portfolio' },
  team:         { label: 'Team page',      path: '/team' },
  contact:      { label: 'Contact page',   path: '/contact' },
};

const SUGGESTIONS: Record<Context, string[]> = {
  initial: [
    'What services do you offer?',
    'Show me your portfolio',
    'Tell me about your team',
    'How can I contact you?',
    'What technologies do you use?',
  ],
  services: [
    'Tell me about Code Diagnosis',
    'What is Solution Documentation?',
    'How does AI Code Review work?',
    'What does Refactor & Fix include?',
    'What are your pricing options?',
  ],
  team: [
    'How experienced is your team?',
    "What's your company culture like?",
    'Where are you located?',
    'Can I schedule a meeting?',
    'Who would work on my project?',
  ],
  contact: [
    "What's your response time?",
    'Do you offer consultations?',
    "What's your availability?",
    'Can you call me back?',
    'How do I get started?',
  ],
  portfolio: [
    'Any legacy modernisation projects?',
    'Show healthcare code solutions',
    'Do you have fintech experience?',
    "What's your biggest project?",
    'Any ongoing audits?',
  ],
  technologies: [
    'What static analysis tools do you use?',
    'Do you use AI for code review?',
    'What languages can you audit?',
    'How do you document findings?',
    'What CI/CD integrations do you support?',
  ],
  general: [
    'Tell me more',
    'What else can you help with?',
    'How do I get started?',
    'What makes you different?',
  ],
};

const RESPONSES: Record<string, string> = {
  'What services do you offer?':
    'We offer Code Diagnosis (full codebase audits), Solution Documentation, AI Code Review, and Refactor & Fix. Our Services page has full details on each.',
  'Show me your portfolio':
    'We\'ve delivered audits and refactors for fintech, healthcare, and e-commerce teams — every case study includes the documented findings report.',
  'Tell me about your team':
    'Our team is made up of senior engineers and technical writers who specialise in diagnosing complex codebases and turning fixes into clear documentation.',
  'How can I contact you?':
    'Reach us through the Contact page or book a free consultation. We typically respond within 24 hours on business days.',
  'What technologies do you use?':
    'We audit React, Node.js, TypeScript, Python, Go, and more. For analysis we use ESLint, SonarQube, Semgrep, and custom LLM tooling. What\'s your stack?',
  'Tell me about Code Diagnosis':
    'We do a full end-to-end audit — bugs, performance bottlenecks, security gaps, architectural weaknesses — and deliver a prioritised findings report with root-cause explanations.',
  'What is Solution Documentation?':
    'After every fix, we write it all up: what the problem was, why it happened, what we changed, and how to keep it healthy. Your team walks away with a clear paper trail.',
  'How does AI Code Review work?':
    'LLM-powered static analysis runs alongside traditional tools. It flags issues humans miss and explains each finding in plain language, with a documented remediation path.',
  'What does Refactor & Fix include?':
    'We go beyond flagging — we actually fix it. Legacy rewrites, targeted patches, test coverage uplift, and a documented change log your team can follow.',
  'What are your pricing options?':
    'Fixed-price audit packages, time & materials for ongoing support, and retainer arrangements for continuous code health. Happy to discuss specifics on our Contact page.',
  'How experienced is your team?':
    'Our engineers have 10+ years of combined experience across startups and enterprises. We\'ve audited millions of lines of code across dozens of stacks.',
  "What's your company culture like?":
    'We\'re obsessively detail-oriented — every finding gets documented, every fix gets explained. No codebase should be a black box.',
  'Where are you located?':
    'We\'re a distributed team working globally. Visit our Contact page for specifics.',
  'Can I schedule a meeting?':
    'Absolutely! The Contact page lets you book a free scoping call — we\'d love to hear about your codebase.',
  'Who would work on my project?':
    'A lead engineer and a technical writer are assigned to every project, ensuring both the fix and the documentation meet our standards.',
  "What's your response time?": 'Within 24 hours on business days. For audit kick-offs we can usually start within a week of scoping.',
  'Do you offer consultations?': 'Yes — free initial consultations to scope your codebase, identify the biggest pain points, and propose the right package.',
  "What's your availability?": 'Monday–Friday, 9 AM–6 PM in your timezone, and we accommodate urgent production incidents.',
  'Can you call me back?': 'Sure! Leave your details on the Contact page and we\'ll reach out within 24 hours.',
  'Any legacy modernisation projects?': 'Some of our most impactful work is taking unmaintainable legacy codebases and delivering both the modernised code and a full migration document.',
  'Show healthcare code solutions': 'We\'ve audited HIPAA-compliant healthcare systems and delivered documented security vulnerability reports for patient portal and telemedicine platforms.',
  'Do you have fintech experience?': 'Absolutely. Security audits and refactors for payment systems, banking APIs, and investment platforms — all with complete documented findings.',
  "What's your biggest project?": 'A full audit of an enterprise SaaS platform with 2M+ lines of code. We delivered a 200-page findings report and a phased remediation roadmap.',
  'Any ongoing audits?': 'We\'re working with several clients on continuous code health programmes. We\'d love to add you!',
  'What static analysis tools do you use?': 'ESLint, SonarQube, Semgrep, Bandit (Python), and custom LLM pipelines depending on your stack.',
  'Do you use AI for code review?': 'Yes — LLM-powered analysis runs alongside traditional static analysis. It\'s especially good at catching logic errors and explaining complex issues in plain English.',
  'What languages can you audit?': 'JavaScript/TypeScript, Python, Go, Java, C#, PHP, Ruby, and Rust. If your stack isn\'t listed, ask us — we likely support it.',
  'How do you document findings?': 'Every finding gets a severity rating, a root-cause explanation, the exact file/line location, and a step-by-step remediation guide.',
  'What CI/CD integrations do you support?': 'GitHub Actions, GitLab CI, Bitbucket Pipelines, CircleCI, and Jenkins. We can wire up continuous quality gates as part of a retainer.',
  'Tell me more': "Happy to dive deeper! Ask me about Code Diagnosis, Documentation, AI Code Review, or Refactor & Fix.",
  'What else can you help with?': "I can tell you about our audit process, the team, our portfolio, or help you book a consultation.",
  'How do I get started?': 'Head to our Contact page and book a free scoping call. We\'ll assess your codebase and recommend the right package within 48 hours.',
  'What makes you different?': 'Most agencies fix bugs and move on. We fix bugs AND document every solution — so your team learns from it and your codebase stays healthier long-term.',
  'End conversation': 'Thanks for chatting! Check our Contact page if you\'d like to book a code audit. Have a great day! 👋',
};

function detectContext(text: string): Context {
  const t = text.toLowerCase();
  if (t.includes('service') || t.includes('diagnos') || t.includes('document') || t.includes('review') || t.includes('refactor') || t.includes('fix') || t.includes('audit') || t.includes('pricing'))
    return 'services';
  if (t.includes('team') || t.includes('company') || t.includes('culture') || t.includes('who') || t.includes('engineer'))
    return 'team';
  if (t.includes('contact') || t.includes('call') || t.includes('meet') || t.includes('schedule') || t.includes('response') || t.includes('availab') || t.includes('consult'))
    return 'contact';
  if (t.includes('portfolio') || t.includes('project') || t.includes('work') || t.includes('case') || t.includes('example') || t.includes('fintech') || t.includes('healthcare') || t.includes('legacy'))
    return 'portfolio';
  if (t.includes('technolog') || t.includes('stack') || t.includes('tool') || t.includes('language') || t.includes('ci') || t.includes('static') || t.includes('eslint') || t.includes('sonar'))
    return 'technologies';
  return 'general';
}

function pickSuggestions(context: Context, used: Set<string>): string[] {
  const pool = [...(SUGGESTIONS[context] || []), ...SUGGESTIONS.general].filter(s => !used.has(s));
  const shuffled = pool.sort(() => Math.random() - 0.5).slice(0, 3);
  return [...shuffled, 'End conversation'];
}

const AIChatScreen = ({ isOpen, onClose }: AIChatScreenProps) => {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: "Hi! I'm Orbix's assistant. Ask me anything about our code diagnosis and documentation services.",
      role: 'assistant',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [placeholder, setPlaceholder] = useState('');
  const [navOffer, setNavOffer] = useState<NavOffer | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const usedRef = useRef<Set<string>>(new Set());
  const contextRef = useRef<Context>('initial');

  const [currentSuggestions, setCurrentSuggestions] = useState<string[]>(() =>
    pickSuggestions('initial', usedRef.current),
  );

  const refreshSuggestions = useCallback((ctx: Context) => {
    setCurrentSuggestions(pickSuggestions(ctx, usedRef.current));
    setNavOffer(PAGE_ROUTES[ctx] ?? null);
  }, []);

  const placeholderTexts = ['Type your message...', 'Ask me anything...', 'How can I help you?'];
  const [placeholderIdx, setPlaceholderIdx] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const text = placeholderTexts[placeholderIdx];
    let i = 0;
    let deleting = false;
    let tid: ReturnType<typeof setTimeout>;
    const tick = () => {
      if (!deleting) {
        setPlaceholder(text.slice(0, i));
        if (i < text.length) { i++; tid = setTimeout(tick, 80); }
        else tid = setTimeout(() => { deleting = true; tick(); }, 2000);
      } else {
        if (i > 0) { i--; setPlaceholder(text.slice(0, i)); tid = setTimeout(tick, 40); }
        else setPlaceholderIdx(p => (p + 1) % placeholderTexts.length);
      }
    };
    tick();
    return () => clearTimeout(tid);
  }, [isOpen, placeholderIdx]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, navOffer]);

  const handleGoThere = () => {
    if (!navOffer) return;
    router.push(navOffer.path);
    onClose();
  };

  const handleStayHere = () => {
    setNavOffer(null);
  };

  const handleSuggestionClick = (suggestion: string) => {
    usedRef.current = new Set([...usedRef.current, suggestion]);
    setNavOffer(null);

    setMessages(prev => [
      ...prev,
      { id: Date.now().toString(), content: suggestion, role: 'user', timestamp: new Date() },
    ]);
    setIsTyping(true);

    const newCtx = detectContext(suggestion);
    contextRef.current = newCtx;

    setTimeout(() => {
      const reply =
        RESPONSES[suggestion] ||
        "That's a great question! I'd be happy to help — feel free to ask me anything else about Orbix.";

      setMessages(prev => [
        ...prev,
        { id: (Date.now() + 1).toString(), content: reply, role: 'assistant', timestamp: new Date() },
      ]);
      setIsTyping(false);
      refreshSuggestions(newCtx);

      if (suggestion === 'End conversation') {
        setTimeout(() => {
          onClose();
          usedRef.current = new Set();
          contextRef.current = 'initial';
          setNavOffer(null);
          setMessages([{
            id: '1',
            content: "Hi! I'm Orbix's assistant. Ask me anything about our code diagnosis and documentation services.",
            role: 'assistant',
            timestamp: new Date(),
          }]);
          setCurrentSuggestions(pickSuggestions('initial', usedRef.current));
        }, 2000);
      }
    }, 1200);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const text = input.trim();
    setInput('');
    setNavOffer(null);
    setMessages(prev => [
      ...prev,
      { id: Date.now().toString(), content: text, role: 'user', timestamp: new Date() },
    ]);
    setIsTyping(true);

    const newCtx = detectContext(text);
    contextRef.current = newCtx;

    setTimeout(() => {
      const replies = [
        "Great question! Our team specialises in exactly that. Want to book a free consultation to discuss your codebase?",
        "Thanks for reaching out! I'd suggest visiting our Services page for more detail, or book a scoping call via Contact.",
        "That's right up our alley. We've handled similar challenges — check our Portfolio for case studies.",
        "Good thinking! Every diagnosis we run comes with a full documented findings report. Want to know more?",
      ];
      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          content: replies[Math.floor(Math.random() * replies.length)],
          role: 'assistant',
          timestamp: new Date(),
        },
      ]);
      setIsTyping(false);
      refreshSuggestions(newCtx);
    }, 1200);
  };

  const lastMessage = messages[messages.length - 1];
  const showSuggestions = lastMessage?.role === 'assistant' && !isTyping;

  return (
    <>
      <div
        className={`fixed inset-0 bg-background/80 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      <div
        className={`fixed bottom-24 right-6 z-50 w-[390px] max-w-[calc(100vw-3rem)] bg-card border border-border rounded-2xl shadow-2xl overflow-hidden transition-all duration-500 ease-out origin-bottom-right ${
          isOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-75 translate-y-8 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="bg-primary p-4 flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h3 className="font-semibold text-primary-foreground">Orbix Assistant</h3>
            <p className="text-xs text-primary-foreground/70">Code diagnosis &amp; documentation</p>
          </div>
          <div className="ml-auto flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-primary-foreground/70">Online</span>
          </div>
        </div>

        {/* Messages */}
        <ScrollArea className="h-[280px] p-4" ref={scrollRef}>
          <div className="space-y-4">
            {messages.map((message, index) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
                style={{ animation: `fadeInUp 0.3s ease-out ${index * 0.05}s both` }}
              >
                <div
                  className={`h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-secondary-foreground'
                  }`}
                >
                  {message.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>
                <div
                  className={`max-w-[75%] px-4 py-2 rounded-2xl ${
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground rounded-br-md'
                      : 'bg-secondary text-secondary-foreground rounded-bl-md'
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  <p className={`text-[10px] mt-1 ${message.role === 'user' ? 'text-primary-foreground/60' : 'text-muted-foreground'}`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-3">
                <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center">
                  <Bot className="h-4 w-4 text-secondary-foreground" />
                </div>
                <div className="bg-secondary px-4 py-3 rounded-2xl rounded-bl-md">
                  <div className="flex gap-1">
                    {[0, 150, 300].map(d => (
                      <span key={d} className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: `${d}ms` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Nav offer — shown after relevant replies */}
        {showSuggestions && navOffer && (
          <div className="px-4 pt-3 pb-1 border-t border-border/50 bg-primary/5" style={{ animation: 'fadeInUp 0.3s ease-out both' }}>
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
              <MapPin className="w-3 h-3 flex-shrink-0" />
              <span>Want me to take you to the <strong className="text-foreground">{navOffer.label}</strong>?</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleGoThere}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium gradient-primary text-primary-foreground shadow-glow hover:opacity-90 transition-all hover:gap-2.5"
              >
                Yes, take me there
                <ArrowRight className="w-3 h-3" />
              </button>
              <button
                onClick={handleStayHere}
                className="px-3 py-1.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
              >
                No, keep chatting
              </button>
            </div>
          </div>
        )}

        {/* Suggestion capsules */}
        {showSuggestions && (
          <div className={`border-t border-border/50 bg-secondary/30 ${navOffer ? '' : ''}`}>
            <div
              className="flex gap-2 px-4 py-3 overflow-x-auto"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {currentSuggestions.map((s, i) => (
                <button
                  key={`${s}-${i}`}
                  onClick={() => handleSuggestionClick(s)}
                  className="px-3 py-1.5 text-xs bg-background hover:bg-secondary text-foreground rounded-full border border-border/50 whitespace-nowrap transition-all duration-200 hover:border-primary/50 hover:scale-105 flex-shrink-0"
                  style={{ animation: `fadeInUp 0.25s ease-out ${i * 0.06}s both` }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-4 border-t border-border bg-card">
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                placeholder={placeholder}
                className="w-full h-10 px-3 py-2 text-sm bg-secondary border-0 rounded-md focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground"
              />
              {!input && placeholder.length < placeholderTexts[placeholderIdx].length && (
                <span className="absolute right-3 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-primary animate-pulse" />
              )}
            </div>
            <Button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              size="icon"
              className="bg-primary hover:bg-primary/90 transition-transform hover:scale-105"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .overflow-x-auto::-webkit-scrollbar { display: none; }
      `}</style>
    </>
  );
};

export default AIChatScreen;
