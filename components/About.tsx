import Section from "./Section";

export default function About() {
  return (
    <Section>
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <img
          src="/maya.jpg"
          alt="Dr Maya Reynolds"
          className="rounded-3xl"
        />

        <div>
          <h3 className="text-3xl mb-4 font-serif">
            Meet Dr. Maya Reynolds
          </h3>

          <p className="mb-4">
            Dr. Reynolds is a licensed psychologist who helps adults navigate
            anxiety, relationships, and major life changes.
          </p>

          <p>
            Her approach blends compassion with practical strategies grounded in
            research-backed therapies.
          </p>
        </div>
      </div>
    </Section>
  );
}
