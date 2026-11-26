import { navLinks, siteConfig } from "@/lib/data";
import CurrentYear from "@/components/ui/CurrentYear";

export default function Footer() {

  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto w-full max-w-6xl px-6 py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-lg font-medium">{siteConfig.name}</p>
            <p className="mt-2 max-w-xs text-sm text-paper/60">
              Software Developer crafting modern digital experiences.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-paper/70">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-paper"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-paper/15 pt-6 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between">
                    <p>
            © <CurrentYear /> {siteConfig.name}
          </p>
          <div className="flex items-center gap-6">
            <p>Built with Next.js</p>
            <a href="#top" className="transition-colors hover:text-paper">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}