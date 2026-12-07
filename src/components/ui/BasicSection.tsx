
import { ReactNode } from "react";

interface BasicSectionProps {
    id: string;
    number: string;
    title: string;
    children: ReactNode;
    layout?: "sidebar" | "stacked";
    background?: string;
    foreground?: string;
    titleLayout?: "default" | "inline";
}

export default function BasicSection({
    id,
    number,
    title,
    children,
    layout = "sidebar",
    background = "var(--background)",
    foreground = "var(--foreground)",
    titleLayout = "default"
}: BasicSectionProps) {
    return (
        <section
            id={id}
            className="section border-b border-hairline py-12 md:py-20"
            style={{
                backgroundColor: background,
                color: foreground
            }}
        >
            <div className="page-container">

                <div
                    className={
                        layout === "sidebar"
                            ? "grid grid-cols-1 md:grid-cols-[180px_minmax(0,1fr)] gap-6 md:gap-16"
                            : "flex flex-col gap-6 md:gap-10"
                    }
                >
                    <div
                        className={
                            titleLayout === "inline"
                                ? "flex items-center gap-3"
                                : "flex flex-col gap-2"
                        }
                    >
                        <span className="text-xs md:text-sm">
                            {number}
                        </span>

                        {titleLayout === "inline" && (
                            <span aria-hidden="true">·</span>
                        )}

                        <h2
                            className={
                                titleLayout === "inline"
                                    ? "text-sm! font-normal!"
                                    : "text-xl! md:text-2xl! font-bold"
                            }
                        >
                            {title}
                        </h2>
                    </div>

                    <div className="min-w-0">
                        {children}
                    </div>

                </div>
            </div>
        </section>
    );
}
