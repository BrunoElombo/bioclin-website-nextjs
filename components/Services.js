import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

export default function Services({ dict }) {
  const { services } = dict;

  return (
    <section id="services" className="band scroll-mt-24 bg-surface">
      <div className="shell">
        <SectionHeading
          eyebrow={services.eyebrow}
          title={services.title}
          subtitle={services.subtitle}
        />

        {/* Eight disciplines: four columns, two even rows. Three columns would
            leave a two-card orphan row. */}
        <ul className="mt-phi-5 grid gap-phi-2 sm:grid-cols-2 lg:grid-cols-4">
          {services.items.map((item) => (
            <li
              key={item.title}
              className="group relative overflow-hidden rounded-phi-3 border border-line bg-canvas p-phi-3 transition-colors duration-200 hover:border-brand-400"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 w-0 bg-accent-400 transition-[width] duration-300 group-hover:w-full"
              />
              <span className="inline-flex h-13 w-13 items-center justify-center rounded-phi-2 bg-brand-100 text-brand-700 transition-colors duration-200 group-hover:bg-brand-600 group-hover:text-on-dark">
                <Icon name={item.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-phi-3 font-sans text-title font-bold text-brand-900">
                {item.title}
              </h3>
              <p className="mt-phi-1 text-small text-ink-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
