
import { useEffect, useState } from 'react';
import { Award, ExternalLink, Maximize2, X } from 'lucide-react';
import { CERTIFICATIONS, Certification } from '../data/certifications';
import { MediaFrame } from './MediaFrame';

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  useEffect(() => {
    if (!selectedCert) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  return (
    <section
      id="certifications"
      className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400 mb-2">
            Certifications
          </p>

          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
            Verified coursework &amp; technical credentials.
          </h2>

          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            Focused training in Python programming, data structures, algorithms,
            and data science.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.id}
              className="group rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B1224] overflow-hidden flex flex-col transition-colors duration-150 hover:border-indigo-400/60 dark:hover:border-indigo-500/50"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(cert)}
                aria-label={`View ${cert.issuer} ${cert.title} certificate`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-[#060B18] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
              >
                <MediaFrame
                  src={cert.imageUrl}
                  alt={cert.imageAlt}
                  fallbackTitle={`${cert.issuer} — ${cert.title}`}
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />

                <span
                  aria-hidden="true"
                  className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-slate-950/75 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-150 backdrop-blur-sm"
                >
                  <Maximize2 className="w-4 h-4" />
                </span>
              </button>

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-2.5">
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                    <Award className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Issued by {cert.issuer}</span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-slate-950 dark:text-white leading-snug">
                    {cert.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {cert.focus}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="inline-flex items-center justify-center gap-2 w-fit px-4 py-2 rounded-xl text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
                >
                  View Certificate
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    Verify Credential
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative w-full max-w-5xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1224] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 p-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                  Issued by {selectedCert.issuer}
                </p>

                <h3
                  id="cert-modal-title"
                  className="font-display text-lg font-semibold text-slate-950 dark:text-white"
                >
                  {selectedCert.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="w-full h-[65vh] bg-slate-100 dark:bg-[#060B18]">
              <iframe
                src={selectedCert.certificateUrl}
                title={`${selectedCert.issuer} ${selectedCert.title} certificate`}
                className="w-full h-full border-0"
              />
            </div>

            <div className="p-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {selectedCert.focus}
              </p>

              <a
                href={selectedCert.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
              >
                Open Full PDF
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
