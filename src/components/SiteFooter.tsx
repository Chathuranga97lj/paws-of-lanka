import { project } from "@/lib/project";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-[#bfd6d0]">
      <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-8 px-6 py-14 text-[15px] leading-[1.7]">
        <div className="flex max-w-[360px] flex-col gap-2.5">
          <span className="font-display text-2xl font-extrabold text-white">Paws of Lanka</span>
          <span>
            A free, community platform helping street puppies and kittens in Sri Lanka find
            forever homes.
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <strong className="text-white">Contact</strong>
          <span>[YOUR PHONE] · WhatsApp</span>
          <span>[YOUR EMAIL]</span>
        </div>
        <div className="flex flex-col gap-1">
          <strong className="text-white">Open source</strong>
          <a href={project.repoUrl} className="text-marigold hover:text-white">
            Source code on GitHub
          </a>
          <span>
            Built &amp; maintained by{" "}
            <a href={project.maintainer.url} className="text-marigold hover:text-white">
              @{project.maintainer.handle}
            </a>
          </span>
        </div>
      </div>
      <div className="border-t border-[#1e4740] px-6 py-4.5 text-center text-[13px] text-[#8fb0a8]">
        Paws of Lanka · Free &amp; open source under the{" "}
        <a href={`${project.repoUrl}/blob/main/LICENSE`} className="text-[#8fb0a8] underline hover:text-white">
          MIT License
        </a>{" "}
        · Made with love in Sri Lanka · Pet
        photos from{" "}
        <a href="https://unsplash.com" className="text-[#8fb0a8] underline hover:text-white">
          Unsplash
        </a>
      </div>
    </footer>
  );
}
