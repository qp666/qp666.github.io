import { SectionHeader } from "./SectionHeader";

const interests = ["徒步", "爬山", "游泳"];

export function Interests() {
  return (
    <section id="interests" className="scroll-mt-24 py-16 md:py-20 print-break">
      <div className="section-wrap">
        <SectionHeader index="06" title="兴趣爱好" />
        <ul className="grid max-w-sm grid-cols-3 gap-2.5 sm:gap-3">
          {interests.map((interest) => (
            <li key={interest} className="glass rounded-xl px-3 py-3 text-center text-sm font-medium text-heading sm:py-3.5">
              {interest}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
