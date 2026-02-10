import Section from "./Section";

const services = [
  {
    title: "Anxiety & Stress Therapy",
    text: "Tools to calm the nervous system and build emotional resilience.",
  },
  {
    title: "Relationship Counseling",
    text: "Support for communication, trust, and connection.",
  },
  {
    title: "Life Transitions",
    text: "Guidance during career shifts, grief, or major change.",
  },
];

export default function Services() {
  return (
    <Section className="bg-[rgb(var(--secondary))]">
      <h3 className="text-3xl font-serif mb-12 text-center">
        Areas of Focus
      </h3>

      <div className="grid md:grid-cols-3 gap-8">
        {services.map((s) => (
          <div
            key={s.title}
            className="bg-white rounded-2xl p-8 shadow-sm"
          >
            <h4 className="text-xl mb-3">{s.title}</h4>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
