import Link from 'next/link';

type Step = 1 | 2 | 3;

const STEPS: { n: Step; label: string }[] = [
  { n: 1, label: 'Upload Tattoo' },
  { n: 2, label: 'Body Photo' },
  { n: 3, label: 'Preview' },
];

interface HeaderProps {
  step?: Step;
  right?: React.ReactNode;
}

export function Header({ step, right }: HeaderProps) {
  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-[#0d5a8a] bg-[#053c5e] shrink-0">
      <Link href="/" className="text-lg font-extrabold tracking-tight text-[#f0f0f0]">
        ink<span className="text-[#f19a3e]">PEEK</span>
      </Link>

      {step && (
        <div className="hidden sm:flex items-center gap-2 text-xs">
          {STEPS.map(({ n, label }, i) => {
            const isActive = n === step;
            const isDone = n < step;
            return (
              <div key={n} className="flex items-center gap-2">
                <span
                  className={`tabular-nums font-bold ${
                    isActive ? 'text-[#f0f0f0]' : isDone ? 'text-[#3d7a9a]' : 'text-[#1a5a7a]'
                  }`}
                >
                  0{n}
                </span>
                <span
                  className={
                    isActive ? 'text-[#f0f0f0] font-semibold' : isDone ? 'text-[#3d7a9a]' : 'text-[#1a5a7a]'
                  }
                >
                  {label}
                </span>
                {i < STEPS.length - 1 && (
                  <span className="text-[#1a5a7a] mx-1">/</span>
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
