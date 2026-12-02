import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useMediaQuery } from 'react-responsive';
import { useI18n } from '@/locale';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { glass } from '@/lib/glass';
import { cn } from '@/lib/utils';

interface Props {
  darkMode: boolean;
  onChange?: () => void;
}

const NAV_ITEMS = [
  { id: 'aboutme', labelKey: 'nav.about' },
  { id: 'skills', labelKey: 'nav.skills' },
  { id: 'experience', labelKey: 'nav.experience' },
  { id: 'projects', labelKey: 'nav.projects' },
  { id: 'map', labelKey: 'nav.map' },
];

const jumpToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({
    behavior: 'smooth',
  });
};

const isSupportedLocale = (value: string): value is 'en' | 'zh' => value === 'en' || value === 'zh';

const Header = (props: Props) => {
  const isMobile = useMediaQuery({ query: '(max-width: 767px)' });
  const { t, locale, setLocale } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // The menu only exists on mobile, so close it if the viewport grows past the breakpoint.
  useEffect(() => {
    if (!isMobile) {
      setMenuOpen(false);
    }
  }, [isMobile]);

  useEffect(() => {
    if (!menuOpen) {
      return undefined;
    }
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="fixed top-0 left-0 z-[100] flex w-full items-center justify-between border-b border-foreground/10 bg-background/40 px-5 py-2.5 backdrop-blur-md">
      <div className="flex items-center gap-2 text-2xl">
        🍊
        <Switch
          className="mx-1 shadow-[0_2px_2px_0_rgba(0,0,0,0.2),0_6px_20px_0_rgba(0,0,0,0.19)]"
          checked={props.darkMode}
          onCheckedChange={props.onChange}
          aria-label={t('theme.toggle')}
        />
        <Select value={locale} onValueChange={(val) => isSupportedLocale(val) && setLocale(val)}>
          <SelectTrigger className="h-8 w-[112px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent position="popper" align="end" sideOffset={6}>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="zh">中文</SelectItem>
          </SelectContent>
        </Select>
      </div>
      {isMobile ? (
        <div ref={menuRef} className="relative">
          <Button
            variant="ghost"
            size="icon"
            className={cn(glass, 'rounded-xl')}
            aria-label={t('nav.menu')}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
          {menuOpen && (
            <nav
              id="mobile-nav"
              className={cn(
                glass,
                'absolute top-full right-0 mt-2 flex w-48 flex-col rounded-2xl p-1',
              )}
            >
              {NAV_ITEMS.map((item) => (
                <Button
                  key={item.id}
                  variant="ghost"
                  className="justify-start"
                  onClick={() => {
                    setMenuOpen(false);
                    jumpToSection(item.id);
                  }}
                >
                  {t(item.labelKey)}
                </Button>
              ))}
            </nav>
          )}
        </div>
      ) : (
        <nav className={cn(glass, 'flex items-center rounded-2xl p-1')}>
          {NAV_ITEMS.map((item) => (
            <Button key={item.id} variant="ghost" onClick={() => jumpToSection(item.id)}>
              {t(item.labelKey)}
            </Button>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
