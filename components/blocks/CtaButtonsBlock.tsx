import React from 'react';
import { Link } from 'react-router-dom';

interface CtaButtonsData {
  buttons?: { label: string; href: string; icon?: string; variant?: 'primary' | 'secondary' }[];
  align?: 'left' | 'center' | 'right';
}

const ALIGN_MAP: Record<string, string> = {
  left: 'justify-start',
  center: 'justify-center',
  right: 'justify-end',
};

const CtaButtonsBlock: React.FC<{ data: CtaButtonsData }> = ({ data }) => {
  const align = ALIGN_MAP[data.align || 'center'] || 'justify-center';

  return (
    <div className={`mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 flex flex-wrap gap-4 ${align}`}>
      {(data.buttons || []).map((btn) => {
        const isPrimary = btn.variant !== 'secondary';
        const cls = isPrimary
          ? 'flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-bold text-background-dark hover:bg-green-400 transition-colors'
          : 'flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3 font-bold text-white hover:bg-white/10 transition-colors';

        return (
          <Link key={btn.label} to={btn.href} className={cls}>
            {btn.icon && <span className="material-symbols-outlined">{btn.icon}</span>}
            {btn.label}
          </Link>
        );
      })}
    </div>
  );
};

export default CtaButtonsBlock;
