import { useTranslations } from "next-intl";

type ProjectCardProps = {
    title: string;
    description: string;
    image: string;
    technologies: string[];
    link?: string;
};

export default function ProjectCard({ title, description, image, technologies, link }: ProjectCardProps) {
    const t = useTranslations("projects");
    return (
        <article className="flex flex-col gap-4">

            {/* Project image */}
            <div className="aspect-video overflow-hidden rounded-md bg-surface-muted">
                <img 
                    src={image}
                    alt={t("imageAlt", { title })}
                    className="h-full w-full object-cover"
                />
            </div>

            {/* Title and link */}
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-foreground">
                    {title}
                </h3>

                {link && (
                    <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t("visitLink", { title })}
                        className="text-text-secondary hover:text-foreground"
                    >
                        ↗
                    </a>
                )}
            </div>

            {/* Description */}
            <p className="text-sm leading-relaxed text-text-secondary">
                {description}
            </p>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2">
                {technologies.map((technology) => (
                    <span
                        key={technology}
                        className="rounded-full border border-[#DDE1E7] px-3 py-1.5 text-xs text-[#3A424D]"
                    >
                        {technology}
                    </span>
                ))}
            </div>

        </article>
    );
}