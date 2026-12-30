import { useRef, useState, type ChangeEvent } from 'react';
import { Camera, Globe, Mail, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

interface MobileNavProps {
  activeSection: string;
  onNavigate: (id: string) => void;
  photoUrl: string | null;
  onPhotoChange: (url: string | null) => void;
}

export function MobileNav({ activeSection, onNavigate, photoUrl, onPhotoChange }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleSelect = (id: string) => {
    setOpen(false);
    onNavigate(id);
  };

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
    <header className="no-print lg:hidden sticky top-0 z-40 bg-[#10243A] text-white border-b border-[#233C57]">
      <div className="flex h-14 items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setOpen(false);
          }}
          className="flex items-center gap-3 min-w-0"
        >
          <span className="h-8 w-8 shrink-0 overflow-hidden rounded-md bg-[#173B5E] border border-white/20 flex items-center justify-center text-sm font-bold text-white">
            {photoUrl ? (
              <img src={photoUrl} alt="Mushahid" className="h-full w-full object-cover" />
            ) : (
              PROFILE.monogram
            )}
          </span>
          <span className="truncate font-semibold text-sm tracking-tight text-white">
            {PROFILE.name}
          </span>
        </a>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 bg-[#173B5E] text-white hover:bg-[#3B82C4]/30 transition-colors"
        >
          {open ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/12 bg-[#10243A] px-4 py-5 sm:px-6 max-h-[82vh] overflow-y-auto animate-fade-in">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/12">
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#9BC4EA] leading-snug">
                {PROFILE.title}
              </p>
              <p className="mt-0.5 text-[11px] text-white/65">{PROFILE.institutionLine}</p>
            </div>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="shrink-0 inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-[#173B5E] px-2.5 py-1.5 text-[11.5px] font-medium text-white hover:border-[#3B82C4]"
            >
              <Camera className="h-3.5 w-3.5" />
              <span>{photoUrl ? 'Change' : 'Photo'}</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          <nav aria-label="Mobile portfolio sections" className="mt-4 grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`rounded-md px-3 py-2 text-left text-[13px] transition-colors ${
                    isActive
                      ? 'bg-[#173B5E] text-white font-semibold'
                      : 'text-white/75 hover:bg-white/8 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="mt-4 pt-4 border-t border-white/12 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-white/80">
            <a
              href={`mailto:${PROFILE.academicEmail}`}
              className="inline-flex items-center gap-1.5 font-mono hover:text-[#9BC4EA]"
            >
              <Mail className="h-3.5 w-3.5 text-[#3B82C4]" />
              {PROFILE.academicEmail}
            </a>
            <a
              href={PROFILE.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono hover:text-[#9BC4EA]"
            >
              <Globe className="h-3.5 w-3.5 text-[#3B82C4]" />
              {PROFILE.websiteLabel}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
