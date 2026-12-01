"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import mtmIcon from "@/assets/mtm.png";
import upbIcon from "@/assets/upb.png";
import iot1Img from "@/assets/exp/iot1.jpg";
import iot2Img from "@/assets/exp/iot2.png";
import iot3Img from "@/assets/exp/iot3.png";
import webinarImg from "@/assets/exp/webinar.jpg";
import mtm01Img from "@/assets/exp/mtm/01.jpg";
import mtm02Img from "@/assets/exp/mtm/02.jpg";
import mtm03Img from "@/assets/exp/mtm/03.jpeg";
import mtm04Img from "@/assets/exp/mtm/04.jpeg";

interface RoleItem {
  title: string;
  inlineSubtitle?: string;
  employmentType: string;
  inlineEmploymentType?: boolean;
  period: string;
  description?: string | null;
  images?: (typeof mtmIcon)[];
}

interface ExperienceItem {
  company: string;
  affiliation?: string;
  logo: typeof mtmIcon;
  roles: RoleItem[];
}

const experiences: ExperienceItem[] = [
  {
    company: "PT Menara Terus Makmur",
    affiliation: "Member of Astra group",
    logo: mtmIcon,
    roles: [
      {
        title: "Digitalization Staff",
        inlineSubtitle: "- Fullstack Developer & User Interface QA",
        employmentType: "Internship",
        period: "May 2026 – Nov 2026",
        images: [mtm01Img, mtm02Img, mtm03Img, mtm04Img],
        description:
          "Berperan sebagai Fullstack Developer dengan fokus kekuatan di sisi frontend, sekaligus menjalankan tanggung jawab User Interface QA untuk menstandarisasi UI/UX seluruh aplikasi lintas developer agar memiliki konsistensi dan ciri khas yang seragam. Terbiasa mencari solusi alternatif yang kreatif saat menghadapi hambatan teknis maupun kebutuhan proyek.\n\nDi luar peran teknis, aktif membantu menjaga ritme tim dengan pendekatan emotional intelligence, mengamati dinamika secara tenang, berdiskusi empat mata ketika rekan developer menemui kendala, dan bersama-sama mencari jalan keluar yang tepat.",
      },
    ],
  },
  {
    company: "Universitas Pelita Bangsa",
    affiliation: "Mahasiswa",
    logo: upbIcon,
    roles: [
      {
        title: "IoT Engineer",
        inlineSubtitle: "- Lead Project & Blynk Integrator",
        employmentType: "",
        period: "Apr 2025 – Aug 2025",
        description:
          "Program pengabdian masyarakat di Graha Cikarang, merancang dan membangun perangkat Soil Moisture Sensor berbasis IoT, memimpin koordinasi proyek, serta mengintegrasikan pemantauan kelembapan tanah secara real-time melalui platform Blynk.",
        images: [iot1Img, iot2Img, iot3Img],
      },
      {
        title: "Webinar Speaker",
        employmentType: "Narasumber",
        inlineEmploymentType: true,
        period: "19 Dec 2024",
        description: "Topic: UI/UX Architecture with Java & Android Studio — Membagikan pengalaman teknis seputar keseimbangan estetika dan performa dalam pengembangan UI/UX.",
        images: [webinarImg],
      },
    ],
  },
];

export default function Experiences() {
  const [selectedImage, setSelectedImage] = useState<{
    images: (typeof mtmIcon)[];
    index: number;
    title: string;
  } | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedImage(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const openModal = (images: (typeof mtmIcon)[], index: number, title: string) => {
    setSelectedImage({ images, index, title });
  };

  return (
    <section
      id="experiences"
      className="relative w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-10 lg:px-12 pointer-events-auto border-t border-neutral-800/60 dark:border-neutral-800/60 light:border-neutral-200"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-10 sm:mb-12">
          <span className="font-narrow text-[11px] tracking-widest uppercase text-neutral-500 block mb-1">
            02 / Experience
          </span>
          <h2 className="font-narrow text-3xl sm:text-4xl md:text-5xl font-normal italic tracking-tight lowercase text-neutral-100">
            Experience
          </h2>
        </div>

        {/* Minimalist Experience List */}
        <div className="border-t border-neutral-800/60 dark:border-neutral-800/60 light:border-neutral-200 divide-y divide-neutral-800/60 dark:divide-neutral-800/60 light:divide-neutral-200">
          {experiences.map((exp) => {
            const isMultiRole = exp.roles.length > 1;

            return (
              <div
                key={exp.company}
                className="group py-6 sm:py-8 px-2 sm:px-4 -mx-2 sm:-mx-4 transition-colors duration-200 hover:bg-neutral-900/30 dark:hover:bg-neutral-900/30 light:hover:bg-neutral-100/60 rounded-lg"
              >
                {/* Header Perusahaan */}
                <div className="flex items-start gap-4 sm:gap-5 mb-5">
                  <div className="relative w-9 h-9 sm:w-10 sm:h-10 shrink-0 flex items-center justify-center pt-0.5">
                    <Image
                      src={exp.logo}
                      alt={exp.company}
                      className="object-contain w-full h-full"
                    />
                  </div>

                  <div>
                    <h3 className="font-sans text-base sm:text-lg font-medium text-neutral-100 tracking-tight transition-colors duration-200 group-hover:text-white dark:group-hover:text-white light:group-hover:text-black">
                      {exp.company}
                    </h3>
                    {exp.affiliation && (
                      <p className="text-xs text-neutral-400 font-sans mt-0.5">
                        {exp.affiliation}
                      </p>
                    )}
                  </div>
                </div>

                {/* Timeline Jenjang Karir / Role */}
                <div className="relative pl-[3.25rem] sm:pl-[3.75rem]">
                  {/* Garis vertikal timeline gaya LinkedIn jika ada jenjang bertingkat */}
                  {isMultiRole && (
                    <div
                      className="absolute left-[1.125rem] sm:left-[1.25rem] top-2.5 bottom-3.5 w-px bg-neutral-800 dark:bg-neutral-800 light:bg-neutral-300"
                      aria-hidden="true"
                    />
                  )}

                  <div className="space-y-6">
                    {exp.roles.map((role, idx) => (
                      <div key={idx} className="relative">
                        {/* Dot bulat timeline minimalis & netral */}
                        {isMultiRole && (
                          <div
                            className={`absolute -left-[2.125rem] sm:-left-[2.5rem] -translate-x-1/2 top-2 w-2 h-2 rounded-full border transition-colors ${idx === 0
                              ? "bg-neutral-100 dark:bg-neutral-100 light:bg-neutral-900 border-neutral-400 dark:border-neutral-500 light:border-neutral-700 shadow-sm"
                              : "bg-neutral-900 dark:bg-neutral-900 light:bg-white border-neutral-600 dark:border-neutral-700 light:border-neutral-300"
                              }`}
                            aria-hidden="true"
                          />
                        )}

                        {/* Role Title */}
                        <div className="flex items-baseline gap-2 flex-wrap">
                          <span className="font-sans text-base sm:text-lg font-medium text-neutral-200 dark:text-neutral-200 light:text-neutral-800 tracking-tight">
                            {role.title}
                          </span>
                          {role.inlineSubtitle && (
                            <span className="font-sans text-xs sm:text-sm font-normal text-neutral-400/90 dark:text-neutral-400/90 light:text-neutral-500">
                              {role.inlineSubtitle}
                            </span>
                          )}
                          {role.inlineEmploymentType && (
                            <span className="font-narrow text-sm sm:text-base font-normal text-neutral-400 dark:text-neutral-400 light:text-neutral-600 tracking-wide">
                              - {role.employmentType}
                            </span>
                          )}
                        </div>

                        {/* Employment Type & Period di bawah Role */}
                        {((!role.inlineEmploymentType && role.employmentType) || role.period) && (
                          <div className="flex items-center gap-2 text-xs sm:text-sm text-neutral-400 dark:text-neutral-400 light:text-neutral-600 mt-1 font-narrow tracking-wide">
                            {!role.inlineEmploymentType && role.employmentType && (
                              <>
                                <span className="text-sm sm:text-base font-normal text-neutral-300 dark:text-neutral-300 light:text-neutral-700">
                                  {role.employmentType}
                                </span>
                                {role.period && <span className="text-neutral-500">•</span>}
                              </>
                            )}
                            {role.period && (
                              <span className="text-neutral-500">
                                {role.period}
                              </span>
                            )}
                          </div>
                        )}

                        {role.description && (
                          <div className="mt-2 max-w-2xl space-y-2">
                            {role.description.split("\n\n").map((paragraph, pIdx) => (
                              <p
                                key={pIdx}
                                className="text-xs text-neutral-400/90 font-sans leading-relaxed"
                              >
                                {paragraph}
                              </p>
                            ))}
                          </div>
                        )}

                        {role.images && role.images.length > 0 && (
                          <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 max-w-4xl">
                            {role.images.map((img, imgIdx) => (
                              <button
                                key={imgIdx}
                                type="button"
                                onClick={() => openModal(role.images!, imgIdx, role.title)}
                                className="relative w-full aspect-video overflow-hidden rounded-lg border border-neutral-800/80 dark:border-neutral-800/80 light:border-neutral-200 bg-neutral-950 dark:bg-neutral-950 light:bg-neutral-100 cursor-zoom-in group/img"
                              >
                                <Image
                                  src={img}
                                  alt={`${role.title} documentation ${imgIdx + 1}`}
                                  fill
                                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 220px"
                                  className="object-cover transition-transform duration-300 group-hover/img:scale-105"
                                />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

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

              <Image
                src={selectedImage.images[selectedImage.index]}
                alt={`${selectedImage.title} ${selectedImage.index + 1}`}
                className="w-[min(88vw,900px)] max-h-[82vh] h-auto object-contain rounded-lg shadow-2xl"
                priority
              />
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
