const interests = ["徒步", "爬山", "游泳"];

export function Interests() {
  return (
    <section id="interests" className="mt-8 scroll-mt-24 border-t border-line pt-5">
      <h3 className="text-sm font-semibold text-heading">兴趣爱好</h3>
      <ul className="mt-3 flex flex-wrap gap-2">
        {interests.map((interest) => (
          <li key={interest} className="glass rounded-full px-3 py-1.5 text-xs text-muted">
            {interest}
          </li>
        ))}
      </ul>
    </section>
  );
}
