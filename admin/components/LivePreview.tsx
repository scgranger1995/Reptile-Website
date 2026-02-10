import React from 'react';
import type {
  SpeciesGuide,
  CareGuideArticle,
  DIYProject,
  ArticleSection,
} from '../../types';

interface LivePreviewProps {
  type: 'species' | 'care-guide' | 'diy-project';
  data: SpeciesGuide | CareGuideArticle | DIYProject | Record<string, unknown>;
  isOpen?: boolean;
  onClose: () => void;
}

const SectionRenderer: React.FC<{ sections: ArticleSection[]; numbered?: boolean }> = ({
  sections,
  numbered = false,
}) => (
  <div className="space-y-6">
    {sections.map((section, index) => (
      <div key={index}>
        <h3 className="text-lg font-bold text-white mb-2">
          {numbered && (
            <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-primary/15 text-primary text-xs font-bold mr-2">
              {index + 1}
            </span>
          )}
          {section.heading}
        </h3>
        <p className="text-stone-300 text-sm leading-relaxed whitespace-pre-wrap">
          {section.content}
        </p>
      </div>
    ))}
  </div>
);

const SpeciesPreview: React.FC<{ data: SpeciesGuide }> = ({ data }) => (
  <div className="space-y-6">
    {/* Hero Image */}
    {data.image && (
      <div className="rounded-xl overflow-hidden">
        <img
          src={data.image}
          alt={data.name}
          className="w-full h-48 object-cover"
        />
      </div>
    )}

    {/* Title */}
    <div>
      <h2 className="text-2xl font-bold text-white">{data.name || 'Untitled Species'}</h2>
      {data.scientificName && (
        <p className="text-primary italic mt-1">{data.scientificName}</p>
      )}
    </div>

    {/* Tags */}
    {data.tags && data.tags.length > 0 && (
      <div className="flex flex-wrap gap-2">
        {data.tags.map((tag) => (
          <span
            key={tag}
            className="bg-primary/10 text-primary text-xs px-2 py-1 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>
    )}

    {/* Quick Facts */}
    <div className="grid grid-cols-2 gap-3">
      {data.difficulty && (
        <div className="bg-[#112112] rounded-lg p-3 border border-stone-700">
          <p className="text-xs text-stone-500 uppercase tracking-wider">Difficulty</p>
          <p className="text-white font-medium text-sm mt-0.5">{data.difficulty}</p>
        </div>
      )}
      {data.lifespan && (
        <div className="bg-[#112112] rounded-lg p-3 border border-stone-700">
          <p className="text-xs text-stone-500 uppercase tracking-wider">Lifespan</p>
          <p className="text-white font-medium text-sm mt-0.5">{data.lifespan}</p>
        </div>
      )}
      {data.adultSize && (
        <div className="bg-[#112112] rounded-lg p-3 border border-stone-700">
          <p className="text-xs text-stone-500 uppercase tracking-wider">Adult Size</p>
          <p className="text-white font-medium text-sm mt-0.5">{data.adultSize}</p>
        </div>
      )}
      {data.nativeRange && (
        <div className="bg-[#112112] rounded-lg p-3 border border-stone-700">
          <p className="text-xs text-stone-500 uppercase tracking-wider">Native Range</p>
          <p className="text-white font-medium text-sm mt-0.5">{data.nativeRange}</p>
        </div>
      )}
      {data.diet && (
        <div className="bg-[#112112] rounded-lg p-3 border border-stone-700 col-span-2">
          <p className="text-xs text-stone-500 uppercase tracking-wider">Diet</p>
          <p className="text-white font-medium text-sm mt-0.5">{data.diet}</p>
        </div>
      )}
    </div>

    {/* Summary */}
    {data.summary && (
      <p className="text-stone-300 text-sm leading-relaxed">{data.summary}</p>
    )}

    {/* Sections */}
    {data.sections && data.sections.length > 0 && (
      <SectionRenderer sections={data.sections} />
    )}
  </div>
);

const CareGuidePreview: React.FC<{ data: CareGuideArticle }> = ({ data }) => (
  <div className="space-y-6">
    {/* Category Badge */}
    {data.category && (
      <span className="inline-block bg-primary/15 text-primary text-xs font-medium uppercase tracking-wider px-3 py-1 rounded-full">
        {data.category}
      </span>
    )}

    {/* Title */}
    <h2 className="text-2xl font-bold text-white">{data.title || 'Untitled Care Guide'}</h2>

    {/* Meta */}
    <div className="flex items-center gap-4 text-xs text-stone-500">
      {data.author && <span>By {data.author}</span>}
      {data.date && <span>{data.date}</span>}
      {data.readTime && <span>{data.readTime} read</span>}
      {data.difficulty && (
        <span className="bg-stone-800 px-2 py-0.5 rounded text-stone-300">
          {data.difficulty}
        </span>
      )}
    </div>

    {/* Image */}
    {data.image && (
      <div className="rounded-xl overflow-hidden">
        <img
          src={data.image}
          alt={data.title}
          className="w-full h-48 object-cover"
        />
      </div>
    )}

    {/* Excerpt */}
    {data.excerpt && (
      <p className="text-stone-300 text-sm leading-relaxed italic border-l-2 border-primary pl-4">
        {data.excerpt}
      </p>
    )}

    {/* Sections */}
    {data.sections && data.sections.length > 0 && (
      <SectionRenderer sections={data.sections} />
    )}
  </div>
);

const DIYProjectPreview: React.FC<{ data: DIYProject }> = ({ data }) => (
  <div className="space-y-6">
    {/* Title */}
    <h2 className="text-2xl font-bold text-white">{data.title || 'Untitled DIY Project'}</h2>

    {/* Meta */}
    <div className="flex flex-wrap items-center gap-3 text-xs">
      {data.difficulty && (
        <span className="bg-primary/15 text-primary px-2 py-1 rounded-full">
          {data.difficulty}
        </span>
      )}
      {data.time && (
        <span className="bg-stone-800 text-stone-300 px-2 py-1 rounded-full flex items-center gap-1">
          <span className="material-symbols-outlined text-xs">schedule</span>
          {data.time}
        </span>
      )}
      {data.cost && (
        <span className="bg-stone-800 text-stone-300 px-2 py-1 rounded-full flex items-center gap-1">
          <span className="material-symbols-outlined text-xs">payments</span>
          {data.cost}
        </span>
      )}
    </div>

    {/* Image */}
    {data.image && (
      <div className="rounded-xl overflow-hidden">
        <img
          src={data.image}
          alt={data.title}
          className="w-full h-48 object-cover"
        />
      </div>
    )}

    {/* Description */}
    {data.description && (
      <p className="text-stone-300 text-sm leading-relaxed">{data.description}</p>
    )}

    {/* Materials */}
    {data.materials && data.materials.length > 0 && (
      <div>
        <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-lg">
            inventory_2
          </span>
          Materials
        </h3>
        <ul className="space-y-1">
          {data.materials.map((material, i) => (
            <li key={i} className="flex items-start gap-2 text-stone-300 text-sm">
              <span className="material-symbols-outlined text-primary text-sm mt-0.5">
                check
              </span>
              {material}
            </li>
          ))}
        </ul>
      </div>
    )}

    {/* Tools */}
    {data.tools && data.tools.length > 0 && (
      <div>
        <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-lg">
            handyman
          </span>
          Tools
        </h3>
        <ul className="space-y-1">
          {data.tools.map((tool, i) => (
            <li key={i} className="flex items-start gap-2 text-stone-300 text-sm">
              <span className="material-symbols-outlined text-primary text-sm mt-0.5">
                check
              </span>
              {tool}
            </li>
          ))}
        </ul>
      </div>
    )}

    {/* Steps */}
    {data.steps && data.steps.length > 0 && (
      <div>
        <h3 className="text-lg font-bold text-white mb-3">Build Steps</h3>
        <SectionRenderer sections={data.steps} numbered />
      </div>
    )}

    {/* Suitable Species */}
    {data.suitableSpecies && data.suitableSpecies.length > 0 && (
      <div>
        <h3 className="text-lg font-bold text-white mb-2">Suitable Species</h3>
        <div className="flex flex-wrap gap-2">
          {data.suitableSpecies.map((species) => (
            <span
              key={species}
              className="bg-primary/10 text-primary text-xs px-2 py-1 rounded-full"
            >
              {species}
            </span>
          ))}
        </div>
      </div>
    )}
  </div>
);

const LivePreview: React.FC<LivePreviewProps> = ({
  type,
  data,
  isOpen = true,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-[#1C241D] border border-stone-800 rounded-xl w-full max-w-2xl mx-4 my-8 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-700">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-xl">
              visibility
            </span>
            <h2 className="text-white font-bold">Live Preview</h2>
            <span className="text-xs bg-stone-800 text-stone-400 px-2 py-0.5 rounded">
              {type}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-stone-400 hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {type === 'species' && (
            <SpeciesPreview data={data as SpeciesGuide} />
          )}
          {type === 'care-guide' && (
            <CareGuidePreview data={data as CareGuideArticle} />
          )}
          {type === 'diy-project' && (
            <DIYProjectPreview data={data as DIYProject} />
          )}
        </div>
      </div>
    </div>
  );
};

export default LivePreview;
