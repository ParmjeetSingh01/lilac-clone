import Section from "./Section";

export default function OurOffice() {
  return (
    <Section>
      <div className="grid md:grid-cols-2 gap-14 items-center">
        <div>
          <h3 className="text-4xl font-serif mb-4">
            A Calm Space for Healing
          </h3>

          <p className="mb-5 max-w-lg">
            Dr. Maya Reynolds offers therapy in a thoughtfully designed office
            created to feel peaceful, private, and welcoming. The space is
            intended to help you slow down, settle in, and feel supported from
            the moment you arrive.
          </p>

          <p className="mb-5 max-w-lg">
            Both in-person and hybrid sessions are available, giving you
            flexibility while maintaining a warm, personal experience.
          </p>

          <p className="text-sm opacity-80">
            Comfortable seating • Soft natural light • Confidential setting
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <img
            src="/hero.jpg"
            alt="Therapy office interior"
            className="rounded-2xl object-cover h-full"
          />
          <img
            src="/hero.jpg"
            alt="Counseling room"
            className="rounded-2xl object-cover h-full"
          />
        </div>
      </div>
    </Section>
  );
}
