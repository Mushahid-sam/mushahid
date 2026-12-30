import { useRef, type ChangeEvent } from 'react';
import { Camera, Globe, GraduationCap, Mail, MapPin, RotateCcw } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

interface SidebarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
  photoUrl: string | null;
  onPhotoChange: (url: string | null) => void;
}

export function Sidebar({ activeSection, onNavigate, photoUrl, onPhotoChange }: SidebarProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) {
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') {
        onPhotoChange(ev.target.result);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  return (
    <aside className="no-print hidden lg:flex lg:w-[30%] lg:min-w-[300px] lg:max-w-[420px] lg:flex-col bg-[#10243A] text-white lg:sticky lg:top-0 lg:h-screen border-r border-[#233C57]">
      <div className="sidebar-scroll flex-1 overflow-y-auto px-7 py-8 xl:px-8 xl:py-9">
        {/* Profile Photo, Name & Title */}
        <div className="flex flex-col items-center text-center">
          <div className="relative group shrink-0">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title="Click to preview a profile photograph"
              aria-label="Upload profile photograph preview"
              className="relative h-32 w-32 overflow-hidden rounded-full border-2 border-white/25 bg-[#173B5E] flex items-center justify-center transition-colors hover:border-[#3B82C4]"
            >
              {photoUrl ? (
                <img
                  src={photoUrl}
                  alt="Mushahid portrait preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="text-4xl font-bold tracking-tight text-white/90">
                  {PROFILE.monogram}
                </span>
              )}
              <span className="absolute inset-0 bg-[#10243A]/75 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1 text-[11px] font-medium text-white">
                <Camera className="h-4 w-4" />
                <span>{photoUrl ? 'Change' : 'Add Photo'}</span>
              </span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          {photoUrl ? (
            <button
              type="button"
              onClick={() => onPhotoChange(null)}
              aria-label="Reset profile photo to monogram"
              title="Reset to monogram"
              className="mt-2 inline-flex items-center gap-1 text-[11px] text-white/60 hover:text-white transition-colors"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset photo</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="mt-2 inline-flex items-center gap-1 text-[11px] text-[#9BC4EA] hover:text-white transition-colors"
            >
              <Camera className="h-3 w-3" />
              <span>Add profile photo</span>
            </button>
          )}

          <h1 className="mt-4 text-[26px] font-bold tracking-tight text-white leading-tight">
            {PROFILE.name}
          </h1>
          <p className="mt-1.5 text-[12.5px] font-medium leading-snug text-[#9BC4EA] max-w-[260px]">
            {PROFILE.title}
          </p>
          <p className="mt-2 inline-flex items-center gap-1.5 text-[11.5px] text-white/65">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#9BC4EA]" />
            <span>{PROFILE.location}</span>
          </p>
        </div>

        {/* Short Introduction */}
        <p className="mt-5 text-[13px] leading-relaxed text-white/80">
          {PROFILE.sidebarIntro}
        </p>

        {/* Email & Social Links */}
        <div className="mt-6 border-t border-white/12 pt-5 space-y-2.5 text-[12.5px]">
          <a
            href={`mailto:${PROFILE.academicEmail}`}
            className="flex items-center gap-2.5 text-white/85 hover:text-[#9BC4EA] transition-colors break-all"
          >
            <Mail className="h-4 w-4 shrink-0 text-[#3B82C4]" />
            <span className="font-mono text-[12px]">{PROFILE.academicEmail}</span>
          </a>
          <a
            href={PROFILE.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 text-white/85 hover:text-[#9BC4EA] transition-colors break-all"
          >
            <Globe className="h-4 w-4 shrink-0 text-[#3B82C4]" />
            <span className="font-mono text-[12px]">{PROFILE.websiteLabel}</span>
          </a>
          <p className="pt-1 text-[11px] text-white/55">
            Personal:{' '}
            <a
              href={`mailto:${PROFILE.personalEmail}`}
              className="hover:text-white/90 transition-colors font-mono"
            >
              {PROFILE.personalEmail}
            </a>
          </p>
          <p className="text-[11px] text-white/45">
            LinkedIn · Google Scholar · ORCID — links pending
          </p>
        </div>

        {/* Education Summary */}
        <div className="mt-6 border-t border-white/12 pt-5">
          <p className="mb-3 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white/50">
            <GraduationCap className="h-3.5 w-3.5" />
            <span>Education</span>
          </p>
          <div className="space-y-3">
            {PROFILE.educationSummary.map((edu) => (
              <div key={edu.degree} className="text-[12.5px]">
                <p className="font-semibold text-white/95 leading-snug">{edu.degree}</p>
                <p className="mt-0.5 text-white/70 leading-snug">
                  {edu.institution} <span className="text-white/40">·</span>{' '}
                  <span className="font-mono text-[11.5px] tabular-nums text-[#9BC4EA]">
                    {edu.period}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Expertise Summary */}
        <div className="mt-6 border-t border-white/12 pt-5">
          <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white/50">
            Technical Expertise
          </p>
          <ul className="space-y-1 text-[12px] text-white/75">
            {PROFILE.expertiseSummary.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#3B82C4]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Section Navigation */}
        <nav aria-label="Portfolio sections" className="mt-6 border-t border-white/12 pt-5">
          <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white/50">
            Sections
          </p>
          <ul className="grid grid-cols-1 gap-0.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className={`w-full flex items-center justify-between rounded-md px-2.5 py-1.5 text-left text-[13px] transition-colors ${
                      isActive
                        ? 'bg-[#173B5E] text-white font-semibold'
                        : 'text-white/70 hover:bg-white/6 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#3B82C4]" aria-hidden="true" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Subtle Bottom Strip */}
      <div className="border-t border-white/10 px-7 py-3 xl:px-8 text-[11px] text-white/45 font-mono">
        IIT Tirupati · Thermal Engineering
      </div>
    </aside>
  );
}
