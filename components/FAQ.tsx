import Section from "./Section";

export default function FAQ() {
  return (
    <Section>
      <h3 className="text-3xl font-serif mb-10 text-center">FAQs</h3>

      <div className="space-y-6 max-w-3xl mx-auto">
        <div>
          <h4 className="font-medium">Do you offer in-person sessions?</h4>
          <p className="text-sm mt-2">
            Yes, in-person and hybrid options are available.
          </p>
        </div>

        <div>
          <h4 className="font-medium">What insurance do you accept?</h4>
          <p className="text-sm mt-2">
            Please reach out to confirm coverage.
          </p>
        </div>
      </div>
    </Section>
  );
}
