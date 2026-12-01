"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image, { type StaticImageData } from "next/image";
import type { GitHubProject } from "@/lib/github";
import mtmIcon from "@/assets/mtm.png";
import upbIcon from "@/assets/upb.png";
import digihub1 from "@/assets/ssproject/digihub/1.png";
import digihub2 from "@/assets/ssproject/digihub/2.png";
import digihub3 from "@/assets/ssproject/digihub/3.png";
import digihub4 from "@/assets/ssproject/digihub/4.png";
import jig1 from "@/assets/ssproject/jig/01.png";
import jig3 from "@/assets/ssproject/jig/03.png";
import jig4 from "@/assets/ssproject/jig/04.png";
import jigSystem from "@/assets/ssproject/jig/jig-system.png";

const DIGIHUB_IMAGES = [digihub1, digihub2, digihub3, digihub4];
const JIG_IMAGES = [jigSystem, jig1, jig3, jig4];

/* ── Deteksi afiliasi (logo kecil di samping judul) ─────────────────── */
const MTM_KEYS = ["dov", "andon", "truck", "capex", "mtm", "jig", "kmma", "digihub"];
const UPB_KEYS = ["konser", "ux", "web2"];

function matchesAny(project: GitHubProject, keys: string[]) {
  const hay = `${project.id} ${project.name} ${project.title}`.toLowerCase();
  return keys.some((k) => hay.includes(k));
}

function getAffiliation(project: GitHubProject) {
  if (matchesAny(project, MTM_KEYS)) return { icon: mtmIcon, label: "MTM" };
  if (matchesAny(project, UPB_KEYS)) return { icon: upbIcon, label: "UPB" };
  return null;
}

/* ── Snapshot: hanya gambar statis (isi `previewImage` di REPO_KNOWLEDGE) ── */
function Snapshot({
  project,
  onSelectImage,
}: {
  project: GitHubProject;
  onSelectImage: (src: string | StaticImageData, alt: string) => void;
}) {
  const multiImages =
    project.id === "digihub"
      ? DIGIHUB_IMAGES
      : project.id === "jigfixtures"
        ? JIG_IMAGES
        : null;

  if (multiImages) {
    return (
      <div className="grid grid-cols-2 gap-2.5">
        {multiImages.map((img, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => onSelectImage(img, `${project.title || project.name} snapshot ${idx + 1}`)}
            className="relative w-full aspect-[16/10] overflow-hidden rounded-lg border border-neutral-800/80 dark:border-neutral-800/80 light:border-neutral-300 bg-neutral-950 dark:bg-neutral-950 light:bg-neutral-100 cursor-zoom-in group/snap"
          >
            <Image
              src={img}
              alt={`${project.title || project.name} snapshot ${idx + 1}`}
              fill
              sizes="(max-width: 1024px) 50vw, 260px"
              className="object-cover object-top transition-transform duration-300 group-hover/snap:scale-105"
            />
          </button>
        ))}
      </div>
    );
  }

  if (project.previewImage) {
    return (
      <button
        type="button"
        onClick={() => onSelectImage(project.previewImage!, `${project.title || project.name} snapshot`)}
        className="relative w-full aspect-[16/10] overflow-hidden rounded-lg border border-neutral-800/80 dark:border-neutral-800/80 light:border-neutral-300 bg-neutral-950 dark:bg-neutral-950 light:bg-neutral-100 cursor-zoom-in group/snap block"
      >
        <Image
          src={project.previewImage}
          alt={`${project.title || project.name} snapshot`}
          fill
          sizes="(max-width: 1024px) 100vw, 520px"
          className="object-cover object-top transition-transform duration-300 group-hover/snap:scale-105"
        />
      </button>
    );
  }

  return (
    <div className="w-full aspect-[16/10] rounded-lg border border-dashed border-neutral-700/70 dark:border-neutral-700/70 light:border-neutral-300 bg-neutral-950/40 dark:bg-neutral-950/40 light:bg-neutral-50 flex flex-col items-center justify-center gap-1 text-center px-4">
      <span className="font-mono text-[10px] tracking-widest uppercase text-neutral-500">
        Snapshot
      </span>
      <span className="font-narrow text-xs text-neutral-500">belum diset</span>
    </div>
  );
}

function TechStackIcon({ name }: { name: string }) {
  const key = name.toLowerCase();
  const cls = "w-3.5 h-3.5 shrink-0";

  if (key.includes("next")) {
    return (
      <svg viewBox="0 0 180 180" fill="none" className={cls}>
        <circle cx="90" cy="90" r="90" className="fill-neutral-900 dark:fill-white light:fill-neutral-900" />
        <path
          d="M149.508 157.52L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.165 149.508 157.52Z"
          className="fill-white dark:fill-black light:fill-white"
        />
        <rect x="115" y="54" width="12" height="72" className="fill-white dark:fill-black light:fill-white" />
      </svg>
    );
  }
  if (key.includes("nest")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={cls}>
        <path
          d="M19.86 11.46c-.22-3.27-2.2-6.19-5.17-7.55-2.82-1.29-6.25-.99-8.82.77C3.25 6.46 1.77 9.57 2.04 12.7c.2 2.41 1.44 4.69 3.38 6.13.38.28.86-.21.62-.61-.52-.87-.79-1.91-.71-2.92.11-1.39.87-2.72 2.02-3.49 1.07-.72 2.43-.96 3.7-.72 1.25.23 2.41.97 3.09 2.05.51.81.72 1.8.61 2.75-.08.67-.37 1.31-.81 1.82-.28.33.09.83.48.66 2.13-.91 3.86-2.71 4.65-4.89.38-1.03.55-2.13.48-3.23l.31.21z"
          fill="#E0234E"
        />
      </svg>
    );
  }
  if (key.includes("postgres")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={cls}>
        <path
          d="M17.13 4.07c-1.39-.74-3.11-.85-4.63-.52-.83-.35-1.76-.52-2.67-.41-1.85.22-3.51 1.4-4.24 3.12-.7 1.65-.56 3.63.33 5.17.61 1.06 1.59 1.93 2.75 2.33.11 1.51.49 3.09 1.48 4.27.67.79 1.72 1.27 2.76 1.04.93-.21 1.67-.98 1.91-1.9.22-.84.15-1.73.11-2.59 1.15-.19 2.27-.69 3.1-1.52 1.18-1.18 1.75-2.88 1.59-4.54-.16-1.81-1.15-3.53-2.74-4.45h.25z"
          stroke="#336791"
          strokeWidth="2"
          fill="#336791"
          fillOpacity="0.2"
        />
      </svg>
    );
  }
  if (key.includes("mongo")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={cls}>
        <path
          d="M12 2.5C9.5 6.5 7 9.8 7 13.5c0 3.2 2.1 5.8 5 6.8 2.9-1 5-3.6 5-6.8 0-3.7-2.5-7-5-11z"
          fill="#47A248"
          fillOpacity="0.2"
          stroke="#47A248"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M12 10v11.5" stroke="#47A248" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (key.includes("prisma")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={cls}>
        <path
          d="M19.2 17.5L12.7 3.2a1 1 0 0 0-1.8 0L4.8 17.5a1 1 0 0 0 .9 1.4h12.6a1 1 0 0 0 .9-1.4z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M11.8 3.6v14.8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    );
  }
  if (key.includes("minio")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={cls}>
        <path d="M12 2L4 6.5v11L12 22l8-4.5v-11L12 2z" fill="#C72C48" fillOpacity="0.2" stroke="#C72C48" strokeWidth="2" />
        <path d="M7.5 15V9l4.5 3.5L16.5 9v6" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (key.includes("jest")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={cls}>
        <path d="M7 4h10l-2 6 3 8a4 4 0 0 1-3.8 5H9.8A4 4 0 0 1 6 18l3-8-2-6z" fill="#99425B" fillOpacity="0.2" stroke="#C21325" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="10" cy="17" r="1.2" fill="#C21325" />
        <circle cx="14" cy="17" r="1.2" fill="#C21325" />
      </svg>
    );
  }
  if (key.includes("flutter")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={cls}>
        <path d="M14.314 2L3.5 12.814l3.343 3.343L21 2h-6.686z" fill="#47C5FB" />
        <path d="M14.314 11.9L8.557 17.657 11.9 21h6.686l-5.757-5.757L18.586 9.5h-4.272v2.4z" fill="#00569E" />
        <path d="M8.557 17.657L11.9 14.314l3.343 3.343L11.9 21l-3.343-3.343z" fill="#00B5F8" />
      </svg>
    );
  }
  if (key.includes("dart")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={cls}>
        <path d="M5 7l7-4 8 8-4 8-8-2-3-10z" fill="#0175C2" />
        <path d="M5 7l10 10-7 0-3-10z" fill="#13B9FD" />
      </svg>
    );
  }
  if (key.includes("vite")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={cls}>
        <path d="M21 4L12 20 3 4l9 3 9-3z" fill="#646CFF" fillOpacity="0.25" stroke="#BD34FE" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M13 4l-3 7h4l-2 6" stroke="#FFEA83" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (key.includes("react")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={cls}>
        <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#61DAFB" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(120 12 12)" />
      </svg>
    );
  }

  return null;
}

/* ── Satu baris project (accordion editorial) ───────────────────────── */
function ProjectRow({
  project,
  index,
  isOpen,
  onToggle,
  onSelectImage,
}: {
  project: GitHubProject;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
  onSelectImage: (src: string | StaticImageData, alt: string) => void;
}) {
  const affiliation = getAffiliation(project);
  const title = project.title || project.name;

  return (
    <li className="border-b border-neutral-800/70 dark:border-neutral-800/70 light:border-neutral-200">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="group w-full grid grid-cols-[2rem_2.5rem_1fr_auto] sm:grid-cols-[2.5rem_3rem_1fr_auto_2rem] items-center gap-3 sm:gap-5 py-4 sm:py-5 text-left cursor-pointer transition-colors duration-200 hover:bg-neutral-900/20 dark:hover:bg-neutral-900/20 light:hover:bg-neutral-100/50 rounded-lg px-2 -mx-2"
      >
        <span
          className={`font-narrow text-sm sm:text-base transition-colors duration-200 ${
            isOpen ? "text-neutral-200 dark:text-neutral-200 light:text-neutral-900 font-medium" : "text-neutral-500 group-hover:text-neutral-300 dark:group-hover:text-neutral-300 light:group-hover:text-neutral-700"
          }`}
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* Logo di kanan nomor: logo perusahaan/instansi, atau icon untuk projek mandiri */}
        <span
          className={`relative w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center transition-opacity duration-200 ${
            isOpen ? "opacity-100" : "opacity-70 group-hover:opacity-100"
          }`}
        >
          {affiliation ? (
            <Image src={affiliation.icon} alt={affiliation.label} fill className="object-contain" />
          ) : (
            <svg
              viewBox="0 0 24 24"
              className="w-6 h-6 sm:w-7 sm:h-7 text-neutral-400 dark:text-neutral-400 light:text-neutral-600"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-label="Projek mandiri"
            >
              <polyline points="8 6 2 12 8 18" />
              <polyline points="16 6 22 12 16 18" />
              <line x1="14" y1="4" x2="10" y2="20" />
            </svg>
          )}
        </span>

        <span
          className={`font-narrow italic tracking-tight truncate transition-all duration-300 ${
            isOpen
              ? "text-3xl sm:text-4xl text-white dark:text-white light:text-neutral-950"
              : "text-2xl sm:text-3xl text-neutral-400 dark:text-neutral-400 light:text-neutral-600 group-hover:text-neutral-100 dark:group-hover:text-neutral-100 light:group-hover:text-neutral-900"
          }`}
        >
          {title}
        </span>

        <span className="hidden sm:block font-narrow text-xs text-neutral-500 truncate max-w-[14rem]">
          {project.category}
        </span>

        <span
          className={`justify-self-end font-mono text-sm transition-transform duration-300 ${
            isOpen ? "rotate-45 text-neutral-200 dark:text-neutral-200 light:text-neutral-900" : "text-neutral-500"
          }`}
          aria-hidden="true"
        >
          +
        </span>
      </button>

      {/* Panel detail: animasi tinggi via grid-template-rows (tanpa re-layout berat) */}
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          {isOpen && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 pb-8 sm:pb-10 sm:pl-[3.75rem]">
              <div className="lg:col-span-6">
                <Snapshot project={project} onSelectImage={onSelectImage} />
              </div>

              <div className="lg:col-span-6 flex flex-col gap-5">
                <p className="font-sans text-sm leading-relaxed text-neutral-300 dark:text-neutral-300 light:text-neutral-700">
                  {project.longSummary || project.description}
                </p>

                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 font-narrow text-xs text-neutral-400 dark:text-neutral-400 light:text-neutral-600"
                    >
                      <TechStackIcon name={tech} />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-5 pt-1 font-narrow text-sm">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-400 dark:text-emerald-400 light:text-emerald-600 hover:text-emerald-300 dark:hover:text-emerald-300 light:hover:text-emerald-700 underline-offset-4 hover:underline"
                    >
                      Open live ↗
                    </a>
                  )}
                  {project.githubUrl && !project.isPrivate && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-300 dark:text-neutral-300 light:text-neutral-700 hover:text-white dark:hover:text-white light:hover:text-black underline-offset-4 hover:underline"
                    >
                      GitHub ↗
                    </a>
                  )}
                  <span className="ml-auto font-mono text-[10px] text-neutral-600 dark:text-neutral-600 light:text-neutral-400">
                    {project.year}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </li>
  );
}

export default function AppsShowcase({ projects }: { projects: GitHubProject[] }) {
  const sortedProjects = [
    ...projects.filter((p) => matchesAny(p, MTM_KEYS)),
    ...projects.filter((p) => !matchesAny(p, MTM_KEYS)),
  ];

  const [openId, setOpenId] = useState<string | null>(sortedProjects[0]?.id ?? null);
  const [selectedImage, setSelectedImage] = useState<{ src: string | StaticImageData; alt: string } | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (sortedProjects.length === 0) {
    return (
      <div className="py-10 text-neutral-500 font-mono text-xs">Tidak ada aplikasi tersedia.</div>
    );
  }

  return (
    <>
      <ul className="w-full border-t border-neutral-800/70 dark:border-neutral-800/70 light:border-neutral-200">
        {sortedProjects.map((project, i) => (
          <ProjectRow
            key={project.id}
            project={project}
            index={i}
            isOpen={openId === project.id}
            onToggle={() => setOpenId((prev) => (prev === project.id ? null : project.id))}
            onSelectImage={(src, alt) => setSelectedImage({ src, alt })}
          />
        ))}
      </ul>

      {mounted &&
        selectedImage &&
        createPortal(
          <div
            onClick={() => setSelectedImage(null)}
            data-lenis-prevent
            className="fixed inset-0 z-[9999] bg-black/85 dark:bg-black/85 light:bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 cursor-zoom-out overscroll-contain"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-[90vw] max-h-[90vh] flex flex-col items-end cursor-default"
            >
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                aria-label="Close"
                className="mb-2 w-8 h-8 rounded-full bg-neutral-900/90 dark:bg-neutral-900/90 light:bg-white/90 border border-neutral-700/80 dark:border-neutral-700/80 light:border-neutral-300 text-neutral-200 dark:text-neutral-200 light:text-neutral-800 hover:bg-neutral-800 dark:hover:bg-neutral-800 light:hover:bg-neutral-100 flex items-center justify-center text-sm transition-colors cursor-pointer shadow-lg"
              >
                ✕
              </button>

              {typeof selectedImage.src === "string" ? (
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  width={1280}
                  height={800}
                  className="w-[min(88vw,900px)] max-h-[82vh] h-auto object-contain rounded-lg shadow-2xl"
                  priority
                />
              ) : (
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="w-[min(88vw,900px)] max-h-[82vh] h-auto object-contain rounded-lg shadow-2xl"
                  priority
                />
              )}
            </div>
          </div>,
          document.body
        )}
    </>
  );
}

