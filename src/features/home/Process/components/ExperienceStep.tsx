"use client";

interface ExperienceStepProps {
  number: string;
  role: string;
  company: string;
  location: string;
  period: string;
  responsibilities: string[];
  isEven: boolean;
}

export function ExperienceStep({
  number,
  role,
  company,
  location,
  period,
  responsibilities,
  isEven,
}: ExperienceStepProps) {
  return (
    <div
      className={`flex flex-col md:flex-row items-start md:items-center gap-8 mb-16 ${
        isEven ? "md:flex-row-reverse" : "md:flex-row"
      }`}
    >
      <div className={`flex-1 ${isEven ? "" : "md:text-right"} pl-24 md:pl-0`}>
        <div
          className={`text-5xl md:text-7xl font-bold text-black/40 mb-4 ${
            isEven ? "" : "md:text-right"
          }`}
        >
          {number}
        </div>
        <h3
          className={`text-2xl font-bold mb-3 text-black ${
            isEven ? "" : "md:text-right"
          }`}
        >
          {role}
        </h3>
        
        {/* Company - Mise en valeur */}
        <div
          className={`mb-2 ${
            isEven ? "" : "md:text-right"
          }`}
        >
          <span className="text-lg font-bold bg-gradient-to-r from-[#0a2540] via-[#1e3a5f] to-[#3b82f6] bg-clip-text text-transparent">
            {company}
          </span>
          <span className="text-neutral-600 ml-2">- {location}</span>
        </div>

        {/* Period - Mise en valeur */}
        <div
          className={`mb-4 ${
            isEven ? "" : "md:text-right"
          }`}
        >
          <span className="text-sm font-semibold text-[#0a2540] bg-[#0a2540]/10 px-3 py-1 rounded-full">
            {period}
          </span>
        </div>

        {/* Responsibilities - Liste des missions */}
        <div
          className={`${
            isEven ? "" : "md:text-right md:ml-auto"
          } ${isEven ? "max-w-lg" : "md:max-w-lg md:inline-block"}`}
        >
          <div className="text-sm font-semibold text-black/70 mb-2 uppercase tracking-wide">
            Missions effectuées :
          </div>
          <ul className={`space-y-2 text-black/85 ${isEven ? "" : "md:text-right"} list-none`}>
            {responsibilities.map((responsibility, index) => (
              <li key={index} className="flex items-start">
                <span>{responsibility}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative flex items-center justify-center z-10 absolute-vertical-center md:static">
        <div className="w-20 h-20 border-2 border-black/40 flex items-center justify-center bg-neutral-50 group-hover:border-black/60 transition-all duration-300">
          <div className="text-xl font-bold text-black">{number}</div>
        </div>
      </div>

      <div className="flex-1 hidden md:block">
        <div className="h-[2px] w-full bg-black/30"></div>
      </div>
    </div>
  );
}
