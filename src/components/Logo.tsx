type LogoProps = {
  variant?: 'dark' | 'light';
  className?: string;
};

export default function Logo({ variant = 'dark', className = '' }: LogoProps) {
  const textColor = variant === 'dark' ? 'text-ink-900' : 'text-white';
  const subColor = variant === 'dark' ? 'text-ink-700/70' : 'text-white/70';

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <span className="flex h-9 w-9 items-end justify-center gap-[3px] rounded-lg bg-brand px-2 py-2 shadow-soft">
        <span className="w-[3px] rounded-full bg-white/90" style={{ height: '40%' }} />
        <span className="w-[3px] rounded-full bg-white/90" style={{ height: '70%' }} />
        <span className="w-[3px] rounded-full bg-white/90" style={{ height: '100%' }} />
        <span className="w-[3px] rounded-full bg-white/90" style={{ height: '60%' }} />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`text-[15px] font-extrabold tracking-tight ${textColor}`}>
          SKYLINE
        </span>
        <span className={`text-[11px] font-semibold tracking-[0.22em] ${subColor}`}>
          MODULAR
        </span>
      </span>
    </div>
  );
}
