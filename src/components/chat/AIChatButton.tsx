'use client';
import { useEffect, useState, lazy, Suspense } from 'react';
import { MessageCircle, X } from '@/icons';
import { Button } from '@/components/ui/button';

const AIChatScreen = lazy(() => import('./AIChatScreen'));

const AIChatButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleMenuChange = (event: Event) => {
      const customEvent = event as CustomEvent<{ open?: boolean }>;
      const nextOpen = Boolean(customEvent.detail?.open);
      setIsMenuOpen(nextOpen);
      if (nextOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('staggered-menu:open-change', handleMenuChange);
    return () => {
      window.removeEventListener('staggered-menu:open-change', handleMenuChange);
    };
  }, []);

  return (
    <>
      {/* Floating Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full shadow-lg transition-all duration-300 hover:scale-110 ${
          isOpen 
            ? 'bg-destructive hover:bg-destructive/90 rotate-90' 
            : 'bg-primary hover:bg-primary/90'
        } ${isMenuOpen ? 'opacity-0 pointer-events-none scale-90' : 'opacity-100'}`}
        size="icon"
      >
        <div className="relative">
          <MessageCircle 
            className={`h-6 w-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
              isOpen ? 'opacity-0 scale-0' : 'opacity-100 scale-100'
            }`} 
          />
          <X 
            className={`h-6 w-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
              isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
            }`} 
          />
        </div>
      </Button>

      {/* Pulse animation when closed */}
      {!isOpen && !isMenuOpen && (
        <div className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full bg-primary/30 animate-ping pointer-events-none" />
      )}

      {/* Chat Screen */}
      <Suspense fallback={null}>
        <AIChatScreen isOpen={isOpen} onClose={() => setIsOpen(false)} />
      </Suspense>
    </>
  );
};

export default AIChatButton;
