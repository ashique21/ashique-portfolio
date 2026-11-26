import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import TagPill from "@/components/ui/TagPill";
import type { Project } from "@/lib/data";

type ProjectCardProps = {
  project: Project;
  index: number;
  featured?: boolean;
};

export default function ProjectCard({
  project,
  index,
  featured = false,
}: ProjectCardProps) {
  const { title, year, description, tags, href, image } = project;

  const body = (
    <>
      <div
                className={`relative overflow-hidden rounded-2xl border border-line bg-mist transition-colors duration-300 group-hover:border-ink ${
          featured ? "aspect-[16/8]" : "aspect-[16/10]"
        }`}
      >
        {image ? (
          <Image
            src={image}
            alt={`Screenshot of ${title}`}
            fill
            sizes={featured ? "(min-width: 768px) 70vw, 100vw" : "(min-width: 768px) 35vw, 100vw"}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full flex-col justify-between p-6">
            <span className="font-mono text-xs text-muted">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="max-w-xs font-serif text-3xl italic leading-tight text-charcoal sm:text-4xl">
              {title}
            </span>
          </div>
        )}
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <h3 className="text-2xl font-medium tracking-tight">{title}</h3>
        <div className="flex shrink-0 items-center gap-3 pt-1">
          {year && <span className="font-mono text-xs text-muted">{year}</span>}
          {href && (
            <ArrowUpRight
              size={20}
              className="text-muted transition-colors group-hover:text-ink"
            />
          )}
        </div>
      </div>

      <p className="mt-3 max-w-xl leading-relaxed text-muted">{description}</p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <li key={tag}>
            <TagPill>{tag}</TagPill>
          </li>
        ))}
      </ul>
    </>
  );

  const className = "group block";

  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {body}
    </a>
  ) : (
    <div className={className}>{body}</div>
  );
}