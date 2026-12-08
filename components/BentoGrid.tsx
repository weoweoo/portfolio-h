import { cn } from "./lib/utils";
import BrutalistButton from "./brutalButton";

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-auto",
        "h-auto w-full",
        className
      )}
    >
      {children}
    </div>
  );
};

type ExperienceItem = {
  role: string;
  period: string;
  logo?: string;
  icon?: React.ReactNode;
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  buttons,
  logo,
  experiences,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  buttons?: { text: string }[];
  id: number;
  logo?: string;
  experiences?: ExperienceItem[];
}) => {
  return (
    <div
      className={cn(
        "group/bento shadow-input flex flex-col space-y-4 rounded-xl",
        "border p-6 sm:p-7 transition duration-200 hover:shadow-2xl border-white/[0.2] bg-zinc-900",
        className
      )}
    >
      <div className="transition duration-200 group-hover/bento:translate-x-1 sm:group-hover/bento:translate-x-2">
        <div className="mt-1 mb-2 font-bold text-neutral-200 text-[16px]">
          <h1>{title}</h1>
        </div>

        {(header || description || logo) && (
          <div className="flex items-start gap-4 mt-2 mb-2 text-neutral-400 text-[22px] pt-4">
            {logo && (
              <img
                src={logo}
                alt="Company logo"
                className="w-12 h-12 sm:w-14 sm:h-14 object-contain flex-shrink-0 rounded-md"
              />
            )}

            <div className="flex flex-col">
              <h3 className="text-neutral-300 text-[18px] sm:text-[20px]">{header}</h3>
              <h5 className="text-neutral-400 text-[16px] sm:text-[18px]">
                {description}
              </h5>
            </div>
          </div>
        )}

        {experiences && experiences.length > 0 && (
          <div className="flex flex-col gap-5 mt-4 pt-2">
            {experiences.map((exp, idx) => (
              <div key={idx} className="flex items-start gap-4">
                {exp.logo ? (
                  <img
                    src={exp.logo}
                    alt={`${exp.role} logo`}
                    className="w-12 h-12 sm:w-14 sm:h-14 object-contain flex-shrink-0 rounded-md"
                  />
                ) : exp.icon ? (
                  <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-md bg-zinc-800 border border-white/[0.15] text-neutral-200 flex-shrink-0">
                    {exp.icon}
                  </div>
                ) : null}

                <div className="flex flex-col">
                  <h3 className="text-neutral-200 text-[18px] sm:text-[20px] leading-snug">
                    {exp.role}
                  </h3>
                  <h5 className="text-neutral-400 text-[16px] sm:text-[18px]">
                    {exp.period}
                  </h5>
                </div>
              </div>
            ))}
          </div>
        )}

        {buttons && buttons.length > 0 && (
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mt-4 pt-4">
            {buttons.map((button, index) => (
              <BrutalistButton
                key={index}
                className="text-base sm:text-lg md:text-[20px] py-2 px-3 sm:px-4"
              >
                {button.text}
              </BrutalistButton>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};