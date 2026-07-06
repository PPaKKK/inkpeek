import Link from 'next/link';
import { LogoMark } from '@/components/Logo';

type Step = 1 | 2 | 3;

const STEPS: { n: Step; label: string }[] = [
  { n: 1, label: 'Upload Tattoo' },
  { n: 2, label: 'Body Photo' },
  { n: 3, label: 'Preview' },
];

interface HeaderProps {
  step?: Step;
  right?: React.ReactNode;
  dark?: boolean;
}

export function Header({ step, right, dark = false }: HeaderProps) {
  const headerClass = dark
    ? 'border-b border-white/10 shrink-0'
    : 'border-b border-[#e5e5e5] bg-white shrink-0';
  const logoText = dark ? 'text-[#fafafa]' : 'text-[#1a1a1a]';
  const activeText = dark ? 'text-[#fafafa]' : 'text-[#1a1a1a]';
  const doneText = dark ? 'text-[#a1a1aa]' : 'text-[#71717a]';
  const futureText = dark ? 'text-[#52525b]' : 'text-[#d4d4d4]';

  return (
    <header
      className={`flex items-center justify-between px-6 py-4 ${headerClass}`}
    >
      <Link
        href="/"
        className={`text-lg font-extrabold tracking-tight ${logoText}`}
      >
        <LogoMark />ink<span className="text-[#f19a3e]">PEEK</span>
      </Link>

      {step && (
        <div className="hidden sm:flex items-center gap-2 text-xs">
          {STEPS.map(({ n, label }, i) => {
            const isActive = n === step;
            const isDone = n < step;
            const color = isActive ? activeText : isDone ? doneText : futureText;
            return (
              <div key={n} className="flex items-center gap-2">
                <span className={`tabular-nums font-bold ${color}`}>0{n}</span>
                <span className={isActive ? `${activeText} font-semibold` : color}>
                  {label}
                </span>
                {i < STEPS.length - 1 && (
                  <span className={`${futureText} mx-1`}>/</span>
                )}
              </div>
            );
          })}
        </div>
      )}

      {right && <div>{right}</div>}
    </header>
  );
}
