import Section from "./Section";

export default function Testimonial() {
  return (
    <Section>
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-3xl font-serif leading-relaxed mb-6">
          “Therapy isn’t about fixing what’s broken — it’s about reconnecting
          with your strengths and learning to move forward with clarity.”
        </p>

        <span className="text-sm uppercase tracking-wider">
          — Dr. Maya Reynolds
        </span>
      </div>
    </Section>
  );
}
