import { project } from "@/lib/project";

export function About() {
  return (
    <section id="about" className="bg-forest text-white">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-start gap-14 px-6 py-22">
        <div className="reveal flex min-w-0 flex-[1_1_380px] flex-col gap-4">
          <span className="text-sm font-semibold uppercase tracking-[0.12em] text-marigold">
            About the project
          </span>
          <h2 className="m-0 font-display text-[clamp(34px,4vw,48px)] font-extrabold leading-[1.08] tracking-[-0.03em]">
            Free for everyone, built by people who care.
          </h2>
        </div>
        <div className="reveal flex min-w-0 flex-[1.3_1_480px] flex-col gap-4 text-lg leading-[1.7] text-[#d5e8e3]">
          <p className="m-0">
            Thousands of puppies and kittens are born on Sri Lanka’s streets, temple grounds
            and beaches every year — many never get the chance to grow up safe and loved.
            Paws of Lanka brings together the people who rescue them, the families who foster
            them, and the families looking for a new best friend.
          </p>
          <p className="m-0">
            The platform is completely free. There are no fees and we never ask for money —
            anyone can join, share a street animal that needs a home, or adopt one.
          </p>
          <p className="m-0">
            Paws of Lanka is an open-source project, built and maintained by{" "}
            <a href={project.maintainer.url} className="font-semibold text-marigold hover:text-white">
              @{project.maintainer.handle}
            </a>
            . The code is on{" "}
            <a href={project.repoUrl} className="font-semibold text-marigold hover:text-white">
              GitHub
            </a>{" "}
            — contributions are welcome.
          </p>
        </div>
      </div>
    </section>
  );
}
