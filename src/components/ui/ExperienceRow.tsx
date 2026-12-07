type ExperienceRowProps = {
    period: string;
    role: string;
    company: string;
    description: string;
};

export default function ExperienceRow({
    period,
    role,
    company,
    description,
}: ExperienceRowProps) {
    return (
        <div className="flex flex-col gap-3 border-b border-[#DDE1E7] py-6 md:flex-row md:gap-8">

            {/* Period */}
            <div className="w-40 shrink-0 text-sm text-[#4B5563]">
                {period}
            </div>

            {/* Experience details */}
            <div className="flex flex-col gap-2">
                <h3 className="text-base font-semibold text-[#111418]">
                    {role}
                    <span className="font-normal text-[#4B5563]">
                        {" "}· {company}
                    </span>
                </h3>

                <p className="text-sm leading-relaxed text-[#3A424D]">
                    {description}
                </p>
            </div>

        </div>
    );
}