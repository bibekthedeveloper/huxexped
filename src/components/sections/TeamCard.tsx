import Image from "next/image";
import type { TeamMember } from "@/data/team";

const pill: Record<string, string> = {
  "Co-founder": "bg-bronze text-snow",
  Medical: "bg-brass text-ink",
  "The engine": "bg-ink text-snow",
};

export default function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article data-team-card className="group transition-[translate] duration-500 ease-out hover:-translate-y-2">
      <div className="rounded-[1.75rem] border-2 border-bronze/40 p-1.5 transition-[border-color,box-shadow] duration-500 group-hover:border-bronze group-hover:shadow-[0_24px_48px_-20px_rgb(154_116_50/0.55)]">
        <div className="relative aspect-4/5 overflow-hidden rounded-[1.25rem] bg-ink">
          <div data-team-photo className="absolute inset-x-0 -top-[8%] -bottom-[8%]">
            <Image
              src={member.photo}
              alt={`${member.name}, ${member.role}`}
              fill
              sizes="(min-width: 1024px) 22vw, 46vw"
              className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
            />
          </div>
          <div
            aria-hidden
            className="absolute inset-0 bg-linear-to-t from-ink/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
          <span
            className={`absolute top-3 left-3 rounded-full px-3.5 py-1.5 text-xs font-bold ${pill[member.group] ?? "bg-snow text-ink"}`}
          >
            {member.group}
          </span>
        </div>
      </div>

      <h4 className="relative mt-4 pb-3 font-display text-xl leading-7 font-bold text-bronze transition-colors duration-500 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-8 after:bg-bronze after:transition-[width] after:duration-500 group-hover:text-ink group-hover:after:w-16 md:text-2xl">
        {member.name}
      </h4>
      <p className="mt-1 text-sm font-semibold text-ink">{member.role}</p>
      <p className="mt-1 text-sm text-ink/65 transition-colors duration-500 group-hover:text-bronze">{member.detail}</p>
    </article>
  );
}