import { BentoGrid, BentoGridItem } from "@/components/BentoGrid";
import { stack } from "@/components/lib/data";

const Grid = () => {
  return (
    <section
      id="skills"
      className="w-full flex flex-col lg:flex-row gap-6 px-4 sm:px-6 lg:px-0 py-8"
    >
      {/* Left column: Frontend & Mobile + AI */}
      <div className="w-full lg:w-1/4 flex flex-col gap-6">
        <BentoGridItem
          id={1}
          title="Frontend & Mobile"
          className="bg-transparent"
          buttons={stack.frontend.map((text) => ({ text }))}
        />
        <BentoGridItem
          id={6}
          title="AI"
          className="bg-transparent"
          buttons={stack.ai.map((text) => ({ text }))}
        />
      </div>

      {/* Right column: Backend & Cloud, Tools, Data, Work Experience */}
      <div className="w-full lg:w-2/3">
        <BentoGrid className="max-w-none gap-6">
          {/* First row */}
          <BentoGridItem
            id={2}
            title="Backend & Cloud"
            className="md:col-span-4"
            buttons={stack.backend.map((text) => ({ text }))}
          />

          {/* Second row */}
          <BentoGridItem
            id={3}
            title="Tools"
            className="md:col-span-2 bg-transparent"
            buttons={stack.tools.map((text) => ({ text }))}
          />
          <BentoGridItem
            id={4}
            title="Data"
            className="md:col-span-2 bg-transparent"
            buttons={stack.data.map((text) => ({ text }))}
          />

          {/* Third row */}
          <BentoGridItem
            id={5}
            title="Work Experience"
            className="md:col-span-4"
            experiences={[
              {
                role: "Castle and Key Real Estate - Web Developer & Marketing Intern",
                period: "July 2026 - September 2026",
                logo: "/castlenkey.png",
              },
              {
                role: "camb.ai - QA Engineer",
                period: "March 2024 - December 2024",
                logo: "/work.jpg",
              },
            ]}
          />
        </BentoGrid>
      </div>
    </section>
  );
};

export default Grid;