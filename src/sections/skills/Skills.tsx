import type { JSX } from "react";

interface SkillItem {
  name: string;
  role: string;
  icon: (props: { className?: string }) => JSX.Element;
}

interface SkillCategory {
  index: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

const skillCategories: SkillCategory[] = [
  {
    index: "01",
    title: "Web & Backend",
    subtitle: "Fullstack Architecture & API",
    items: [
      {
        name: "Next.js",
        role: "Frontend & Fullstack Framework",
        icon: ({ className }) => (
          <svg viewBox="0 0 180 180" fill="none" className={className}>
            <mask id="nextjs-mask" style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="0" y="0" width="180" height="180">
              <circle cx="90" cy="90" r="90" fill="black" />
            </mask>
            <g mask="url(#nextjs-mask)">
              <circle cx="90" cy="90" r="90" className="fill-neutral-900 dark:fill-white light:fill-neutral-900" />
              <path
                d="M149.508 157.52L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.165 149.508 157.52Z"
                className="fill-white dark:fill-black light:fill-white"
              />
              <rect x="115" y="54" width="12" height="72" className="fill-white dark:fill-black light:fill-white" />
            </g>
          </svg>
        ),
      },
      {
        name: "NestJS",
        role: "Scalable Node.js Server Architecture",
        icon: ({ className }) => (
          <svg viewBox="0 0 24 24" fill="none" className={className}>
            <path
              d="M19.86 11.46c-.22-3.27-2.2-6.19-5.17-7.55-2.82-1.29-6.25-.99-8.82.77C3.25 6.46 1.77 9.57 2.04 12.7c.2 2.41 1.44 4.69 3.38 6.13.38.28.86-.21.62-.61-.52-.87-.79-1.91-.71-2.92.11-1.39.87-2.72 2.02-3.49 1.07-.72 2.43-.96 3.7-.72 1.25.23 2.41.97 3.09 2.05.51.81.72 1.8.61 2.75-.08.67-.37 1.31-.81 1.82-.28.33.09.83.48.66 2.13-.91 3.86-2.71 4.65-4.89.38-1.03.55-2.13.48-3.23l.31.21zm-4.51 5.01c.38-1.08.34-2.31-.14-3.36-.56-1.21-1.64-2.16-2.92-2.55-1.36-.42-2.89-.28-4.14.39-1.27.68-2.24 1.87-2.64 3.26-.25.87-.27 1.8-.08 2.68-.83-.99-1.36-2.23-1.49-3.52-.23-2.31.78-4.66 2.62-6.08 1.84-1.43 4.38-1.86 6.61-1.13 2.27.74 4.07 2.62 4.67 4.93.49 1.88.14 3.94-.91 5.57-.61.94-1.45 1.73-2.43 2.27.42-.72.69-1.58.85-2.46z"
              fill="#E0234E"
            />
            <path
              d="M12.95 6.4c1.88.24 3.59 1.38 4.46 3.06.79 1.52.89 3.37.27 4.97-.19.49.46.84.76.41 1.05-1.51 1.37-3.48.87-5.26-.57-2.06-2.17-3.77-4.2-4.46-1.92-.66-4.11-.46-5.87.55-.44.25-.06.92.41.73 1.03-.41 2.19-.54 3.3-.4z"
              fill="#E0234E"
            />
          </svg>
        ),
      },
      {
        name: "Express.js",
        role: "Minimalist Node.js Web Framework",
        icon: ({ className }) => (
          <svg viewBox="0 0 24 24" fill="none" className={className}>
            <text
              x="12"
              y="16"
              textAnchor="middle"
              className="fill-neutral-100 dark:fill-neutral-100 light:fill-neutral-900"
              fontSize="12"
              fontWeight="600"
              fontFamily="sans-serif"
              letterSpacing="-0.5"
            >
              ex
            </text>
          </svg>
        ),
      },
    ],
  },
  {
    index: "02",
    title: "Data & Storage",
    subtitle: "Database, Caching & Object Store",
    items: [
      {
        name: "PostgreSQL",
        role: "Relational Database",
        icon: ({ className }) => (
          <svg viewBox="0 0 24 24" fill="none" className={className}>
            <path
              d="M17.13 4.07c-1.39-.74-3.11-.85-4.63-.52-.83-.35-1.76-.52-2.67-.41-1.85.22-3.51 1.4-4.24 3.12-.7 1.65-.56 3.63.33 5.17.61 1.06 1.59 1.93 2.75 2.33.11 1.51.49 3.09 1.48 4.27.67.79 1.72 1.27 2.76 1.04.93-.21 1.67-.98 1.91-1.9.22-.84.15-1.73.11-2.59 1.15-.19 2.27-.69 3.1-1.52 1.18-1.18 1.75-2.88 1.59-4.54-.16-1.81-1.15-3.53-2.74-4.45h.25z"
              stroke="#336791"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="#336791"
              fillOpacity="0.18"
            />
            <circle cx="10.2" cy="9.2" r="1" fill="#60a5fa" />
            <circle cx="14.5" cy="9.2" r="1" fill="#60a5fa" />
            <path d="M12.5 11.5c0 2.5-.3 5.2.8 6.5" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        name: "Redis",
        role: "In-Memory Data Store & Caching",
        icon: ({ className }) => (
          <svg viewBox="0 0 24 24" fill="none" className={className}>
            <path d="M12 14.5L3 10l9 4.5 9-4.5-9 4.5z" fill="#A41E11" />
            <path d="M12 18.5L3 14l9 4.5 9-4.5-9 4.5z" stroke="#DC382D" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M12 15L3 10.5v2.2L12 17l9-4.3v-2.2L12 15z" fill="#DC382D" opacity="0.85" />
            <path d="M12 4L3 8.5 12 13l9-4.5L12 4z" fill="#DC382D" />
            <polygon points="10.5,7.2 12,5.8 13.5,7.2 12,8.6" fill="#ffffff" />
            <circle cx="15" cy="8.5" r="1" fill="#ffffff" />
            <polygon points="8.5,8.5 10.2,9.3 8.5,10.1" fill="#ffffff" />
          </svg>
        ),
      },
      {
        name: "MinIO",
        role: "S3-Compatible Object Storage",
        icon: ({ className }) => (
          <svg viewBox="0 0 24 24" fill="none" className={className}>
            <path
              d="M12 2L4 6.5v11L12 22l8-4.5v-11L12 2z"
              fill="#C72C48"
              fillOpacity="0.16"
              stroke="#C72C48"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <path
              d="M7.5 15V9l4.5 3.5L16.5 9v6"
              stroke="#E11D48"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ),
      },
      {
        name: "Prisma",
        role: "Next-Generation Node.js & TS ORM",
        icon: ({ className }) => (
          <svg viewBox="0 0 24 24" fill="none" className={className}>
            <path
              d="M19.2 17.5L12.7 3.2a1 1 0 0 0-1.8 0L4.8 17.5a1 1 0 0 0 .9 1.4h12.6a1 1 0 0 0 .9-1.4z"
              stroke="currentColor"
              className="text-neutral-100 dark:text-neutral-100 light:text-neutral-900"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <path
              d="M11.8 3.6v14.8"
              stroke="currentColor"
              className="text-neutral-100 dark:text-neutral-100 light:text-neutral-900"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        ),
      },
    ],
  },
  {
    index: "03",
    title: "Mobile Development",
    subtitle: "Cross-Platform Applications",
    items: [
      {
        name: "Flutter & Dart",
        role: "Multi-Platform Native UI",
        icon: ({ className }) => (
          <svg viewBox="0 0 24 24" fill="none" className={className}>
            <path d="M14.314 2L3.5 12.814l3.343 3.343L21 2h-6.686z" fill="#47C5FB" />
            <path d="M14.314 11.9L8.557 17.657 11.9 21h6.686l-5.757-5.757L18.586 9.5h-4.272v2.4z" fill="#00569E" />
            <path d="M8.557 17.657L11.9 14.314l3.343 3.343L11.9 21l-3.343-3.343z" fill="#00B5F8" />
          </svg>
        ),
      },
    ],
  },
  {
    index: "04",
    title: "Creative & Motion",
    subtitle: "Visual Design, Editing & VFX",
    items: [
      {
        name: "Photoshop",
        role: "Graphic Design & Manipulation",
        icon: ({ className }) => (
          <svg viewBox="0 0 24 24" fill="none" className={className}>
            <rect x="2" y="2" width="20" height="20" rx="4" fill="#001E36" stroke="#31A8FF" strokeWidth="1.5" />
            <text
              x="12"
              y="15.5"
              textAnchor="middle"
              fill="#31A8FF"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              Ps
            </text>
          </svg>
        ),
      },
      {
        name: "Premiere Pro",
        role: "Video Editing & Post-Production",
        icon: ({ className }) => (
          <svg viewBox="0 0 24 24" fill="none" className={className}>
            <rect x="2" y="2" width="20" height="20" rx="4" fill="#00005B" stroke="#9999FF" strokeWidth="1.5" />
            <text
              x="12"
              y="15.5"
              textAnchor="middle"
              fill="#9999FF"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              Pr
            </text>
          </svg>
        ),
      },
      {
        name: "After Effects",
        role: "Motion Graphics & Visual Effects",
        icon: ({ className }) => (
          <svg viewBox="0 0 24 24" fill="none" className={className}>
            <rect x="2" y="2" width="20" height="20" rx="4" fill="#00005B" stroke="#9999FF" strokeWidth="1.5" />
            <text
              x="12"
              y="15.5"
              textAnchor="middle"
              fill="#9999FF"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              Ae
            </text>
          </svg>
        ),
      },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-10 lg:px-12 pointer-events-auto border-t border-neutral-800/60 dark:border-neutral-800/60 light:border-neutral-200"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-10 sm:mb-12">
          <span className="font-narrow text-[11px] tracking-widest uppercase text-neutral-500 block mb-1">
            03 / Capabilities
          </span>
          <h2 className="font-narrow text-3xl sm:text-4xl md:text-5xl font-normal italic tracking-tight lowercase text-neutral-100">
            Skills
          </h2>
        </div>

        {/* Categorized Skills List */}
        <div className="border-t border-neutral-800/60 dark:border-neutral-800/60 light:border-neutral-200 divide-y divide-neutral-800/60 dark:divide-neutral-800/60 light:divide-neutral-200">
          {skillCategories.map((cat) => (
            <div
              key={cat.index}
              className="group py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start"
            >
              {/* Left Column: Category Name */}
              <div className="lg:col-span-4">
                <h3 className="font-sans text-base sm:text-lg font-medium text-neutral-100 dark:text-neutral-100 light:text-neutral-900 tracking-tight">
                  {cat.title}
                </h3>
                <p className="font-narrow text-xs text-neutral-500 mt-0.5 tracking-wide">
                  {cat.subtitle}
                </p>
              </div>

              {/* Right Column: Skills inside Category */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 pl-7 lg:pl-0">
                {cat.items.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <div
                      key={skill.name}
                      className="group/item relative py-3.5 px-4 rounded-lg border border-neutral-800/70 dark:border-neutral-800/70 light:border-neutral-200/80 bg-neutral-900/20 dark:bg-neutral-900/20 light:bg-neutral-50 hover:border-neutral-600 dark:hover:border-neutral-600 light:hover:border-neutral-400 hover:bg-neutral-900/50 dark:hover:bg-neutral-900/50 light:hover:bg-neutral-100/90 transition-colors duration-200 flex items-center gap-3.5"
                    >
                      {/* Stack Icon / Logo (Flat, borderless) */}
                      <div className="w-8 h-8 flex items-center justify-center shrink-0 group-hover/item:scale-110 transition-transform duration-200">
                        <Icon className="w-6 h-6 object-contain" />
                      </div>

                      {/* Skill Name & Role */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-narrow text-lg sm:text-xl italic tracking-tight text-neutral-100 dark:text-neutral-100 light:text-neutral-900 truncate">
                            {skill.name}
                          </span>
                        </div>
                        <p className="font-sans text-[11px] text-neutral-400 dark:text-neutral-400 light:text-neutral-600 mt-0.5 leading-snug truncate">
                          {skill.role}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
