type SkillRowProps = {
    title: string;
    items: string[];
};

export default function SkillRow({ title, items }: SkillRowProps) {
    return (
        <div className="flex flex-col gap-3 border-b border-[#DDE1E7] py-6 md:flex-row md:items-center">
            <h3 className="w-40 shrink-0 text-base font-medium text-[#111418]">
                {title}
            </h3>

            <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                    <span
                        key={item}
                        className="rounded-full border border-[#DDE1E7] px-4 py-2 text-sm text-[#3A424D]"
                    >
                        {item}
                    </span>
                ))}
            </div>
        </div>
    );
}