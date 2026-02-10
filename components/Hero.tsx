import Section from "./Section";

export default function Hero() {
  return (
    <Section className="bg-[rgb(var(--secondary))] pt-32">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <div>
          <p className="uppercase tracking-widest text-sm mb-4">
            Therapy Practice
          </p>

          <h2 className="text-6xl font-serif leading-tight mb-8">
            Compassionate Therapy for Anxiety & Life Transitions
          </h2>

          <p className="text-lg max-w-xl mb-10">
            Dr. Maya Reynolds offers thoughtful, evidence-based therapy in a calm
            and welcoming environment.
          </p>

          <div className="flex gap-4">
            <button className="btn-primary">Schedule a Consultation</button>
            <button className="px-6 py-3 rounded-full border">
              Learn More
            </button>
          </div>
        </div>

        <div className="rounded-[2rem] overflow-hidden aspect-[4/5]">
          <img
            src="/hero.jpg"
            alt="Therapy office"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </Section>
  );
}
