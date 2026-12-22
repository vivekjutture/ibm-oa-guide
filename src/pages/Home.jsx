import data from "../data/data.json";
import ClockBar from "../components/ClockBar.jsx";
import PageHead from "../components/PageHead.jsx";
import Section, { PageBody } from "../components/Section.jsx";
import Steps from "../components/Steps.jsx";

export default function Home() {
  const { home, profile } = data;
  return (
    <>
      <PageHead big icon="braces" title={home.title} lede={home.lede}>
        {profile.name && (
          <p className="mt-3 font-bold md:mt-4 md:text-lg">By {profile.name}</p>
        )}
        <ClockBar clock={home.clock} />
      </PageHead>

      <PageBody>
        <Section title={home.storyHeading}>
          <Steps items={home.story} />
        </Section>

        <section className="panel md:py-12 md:text-center lg:py-16">
          <h2 className="heading text-[clamp(1.75rem,6.4vw,2.5rem)] lg:text-5xl">
            {home.takeawayHeading}
          </h2>
          <p className="mt-3 text-[clamp(1.2rem,2vw,1.6rem)] leading-snug text-balance md:mx-auto md:mt-5 md:max-w-4xl">
            {home.takeaway}
          </p>
        </section>
      </PageBody>
    </>
  );
}
