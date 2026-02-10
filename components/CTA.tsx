import Section from "./Section";

export default function CTA() {
  return (
    <Section className="bg-[rgb(var(--secondary))]">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h3 className="text-4xl font-serif mb-4">
            Ready to Begin Your Healing Journey?
          </h3>

          <p className="mb-8 max-w-lg">
            Book a free consultation and take the first step toward feeling
            grounded, supported, and understood.
          </p>

          <button className="btn-primary">Schedule a Consultation</button>
        </div>

        <img
          src="/hero.jpg"
          alt="Therapy space"
          className="rounded-3xl"
        />
      </div>
    </Section>
  );
}
