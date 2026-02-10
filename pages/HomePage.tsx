import React from 'react';
import { Link } from 'react-router-dom';
import { SPECIES_DATA } from '../data/species';
import { DIY_PROJECTS_DATA } from '../data/diy-build-articles';
import { SpeciesCard } from '../components/ui/SpeciesCard';
import { DIYProjectCard } from '../components/ui/DIYProjectCard';
import { NewsletterCTA } from '../components/ui/NewsletterCTA';
import { usePageConfig } from '../hooks/usePageConfig';
import BlockRenderer from '../components/BlockRenderer';

const HomePage: React.FC = () => {
  const { config } = usePageConfig('home');
  const featuredSpecies = SPECIES_DATA.slice(0, 4);
  const featuredProjects = DIY_PROJECTS_DATA.slice(0, 3);

  // If published block config exists, render from blocks
  if (config) {
    return <BlockRenderer blocks={config.blocks} />;
  }

  // Fallback: original hardcoded content
  return (
    <>
      {/* Hero Section */}
      <section className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-forest-green dark:bg-[#1a2e1c]">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-r from-background-dark/95 via-background-dark/70 to-transparent z-10"></div>
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDl64OsFBOXBA4h0vsNs6dSM_zNUWXdDOTbcr3qJceG7oedY5rBh8clWRxKeex-EgoL6rKg3ZS4mKHtxbIRLgoL_7OjIo66vckf9hkyZZO74g-GQ6O3SGAdtvx5jVabti1f4LMg8pqTG8mSzMgqOOIMoBYcHMscjK4ZI8UnywfuzMo4p91FRMWLh8HuxN1rGN2ZM09YNEudvuohApMKsd2Rc2qFdM_DwrfrHuGMvmI0OzAA0J1yAtP_W1vg-ijB2EfZCmQdW622sTM"
              alt="Bearded Dragon"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="relative z-20 flex min-h-[500px] flex-col justify-center px-6 py-12 sm:px-12 lg:w-2/3">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold text-primary backdrop-blur-sm w-fit">
              <span className="material-symbols-outlined text-[16px]">verified</span>
              Expert Reviewed Content
            </div>
            <h1 className="font-display text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Master the Art of <br/>
              <span className="text-primary italic">Reptile Husbandry</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-stone-300 font-sans leading-relaxed">
              Discover comprehensive care guides and step-by-step DIY enclosure blueprints designed to help your scaly friends thrive in a naturalistic habitat.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/care-guides" className="flex h-12 items-center gap-2 rounded-lg bg-primary px-6 text-base font-bold text-background-dark hover:bg-green-400 transition-all hover:scale-105 shadow-lg shadow-primary/20">
                View Care Guides
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
              <Link to="/diy-builds" className="flex h-12 items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 text-base font-bold text-white hover:bg-white/10 backdrop-blur-sm transition-all">
                <span className="material-symbols-outlined">construction</span>
                Start a Build
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-8 border-t border-white/10 pt-8">
              {[
                { label: 'Species Guides', val: '50+' },
                { label: 'Community Builds', val: '2k+' },
                { label: 'Vet Approved', val: '100%' }
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl font-bold text-white">{stat.val}</p>
                  <p className="text-xs text-stone-400 uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Species Guides */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white">Featured Species Guides</h2>
            <p className="mt-2 text-slate-600 dark:text-stone-400 max-w-2xl">
              Essential knowledge for keeper success. Select a species to learn about diet, habitat, and lighting.
            </p>
          </div>
          <Link className="hidden sm:flex items-center gap-1 text-sm font-bold text-primary hover:text-green-400 transition-colors" to="/species">
            View all species <span className="material-symbols-outlined text-lg">arrow_right_alt</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredSpecies.map((species) => (
            <SpeciesCard key={species.id} species={species} />
          ))}
        </div>
      </section>

      {/* Latest DIY Enclosures */}
      <section className="bg-sand/30 dark:bg-forest-green/20 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-primary font-bold tracking-wider text-sm uppercase mb-1 block">Get Building</span>
              <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white">Latest DIY Enclosures</h2>
            </div>
            <Link to="/diy-builds" className="hidden sm:flex items-center gap-1 text-sm font-bold text-primary hover:text-green-400 transition-colors">
              View all builds <span className="material-symbols-outlined text-lg">arrow_right_alt</span>
            </Link>
          </div>

          <div className="flex gap-6 overflow-x-auto hide-scroll pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
            {featuredProjects.map((project) => (
              <DIYProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <NewsletterCTA />
    </>
  );
};

export default HomePage;
