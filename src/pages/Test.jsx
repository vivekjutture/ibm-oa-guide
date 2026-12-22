import data from "../data/data.json";
import PageHead from "../components/PageHead.jsx";
import Section, { PageBody } from "../components/Section.jsx";
import Steps from "../components/Steps.jsx";

export default function Test() {
  const { test } = data;
  return (
    <>
      <PageHead icon="exam" title={test.title} lede={test.lede} />

      <PageBody>
        <div>
          <Steps items={test.facts} connected={false} firstColour={5} />
          <p className="panel mt-10 md:text-center md:text-lg md:text-balance lg:mt-14">
            {test.note}
          </p>
        </div>

        <Section title={test.reportsHeading}>
          <ul className="grid gap-4 md:grid-cols-3 lg:gap-6">
            {test.reports.map((report) => (
              <li key={report.where} className="panel flex flex-col gap-2">
                <h3 className="text-xl leading-snug font-bold">
                  {report.where}
                </h3>
                <p>{report.text}</p>
                <a
                  href={report.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link mt-auto self-start pt-2 font-semibold"
                >
                  {report.source}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[0.95rem] md:text-center md:text-balance">
            {test.reportsNote}
          </p>
        </Section>

        <Section title={test.afterHeading} text={test.afterText}>
          <Steps items={test.after} />
        </Section>
      </PageBody>
    </>
  );
}
