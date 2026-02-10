import React from 'react';
import { Link } from 'react-router-dom';

interface HeroLargeData {
  backgroundImage?: string;
  badgeIcon?: string;
  badgeText?: string;
  title?: string;
  titleAccent?: string;
  subtitle?: string;
  primaryCta?: { label: string; href: string; icon?: string };
  secondaryCta?: { label: string; href: string; icon?: string };
  stats?: { label: string; value: string }[];
}

const HeroLargeBlock: React.FC<{ data: HeroLargeData }> = ({ data }) => {
  return (
    <section className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-2xl bg-forest-green dark:bg-[#1a2e1c]">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-background-dark/95 via-background-dark/70 to-transparent z-10"></div>
          {data.backgroundImage && (
            <img
              src={data.backgroundImage}
              alt=""
              className="h-full w-full object-cover"
            />
          )}
        </div>

        <div className="relative z-20 flex min-h-[500px] flex-col justify-center px-6 py-12 sm:px-12 lg:w-2/3">
          {data.badgeText && (
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold text-primary backdrop-blur-sm w-fit">
              {data.badgeIcon && (
                <span className="material-symbols-outlined text-[16px]">{data.badgeIcon}</span>
              )}
              {data.badgeText}
            </div>
          )}
          <h1 className="font-display text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            {data.title}{' '}
            {data.titleAccent && (
              <>
                <br />
                <span className="text-primary italic">{data.titleAccent}</span>
              </>
            )}
          </h1>
          {data.subtitle && (
            <p className="mt-6 max-w-lg text-lg text-stone-300 font-sans leading-relaxed">
              {data.subtitle}
            </p>
          )}

          <div className="mt-8 flex flex-wrap gap-4">
            {data.primaryCta && (
              <Link
                to={data.primaryCta.href}
                className="flex h-12 items-center gap-2 rounded-lg bg-primary px-6 text-base font-bold text-background-dark hover:bg-green-400 transition-all hover:scale-105 shadow-lg shadow-primary/20"
              >
                {data.primaryCta.label}
                {data.primaryCta.icon && (
                  <span className="material-symbols-outlined">{data.primaryCta.icon}</span>
                )}
              </Link>
            )}
            {data.secondaryCta && (
              <Link
                to={data.secondaryCta.href}
                className="flex h-12 items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 text-base font-bold text-white hover:bg-white/10 backdrop-blur-sm transition-all"
              >
                {data.secondaryCta.icon && (
                  <span className="material-symbols-outlined">{data.secondaryCta.icon}</span>
                )}
                {data.secondaryCta.label}
              </Link>
            )}
          </div>

          {data.stats && data.stats.length > 0 && (
            <div className="mt-12 flex items-center gap-8 border-t border-white/10 pt-8">
              {data.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-xs text-stone-400 uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroLargeBlock;
