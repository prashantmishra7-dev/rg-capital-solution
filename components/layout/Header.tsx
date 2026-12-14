import { headerCta, mainNav } from "@/data/navigation";
import { loanRepository } from "@/lib/content/loans";
import { Logo } from "./Logo";
import { SiteNav } from "./SiteNav";

export async function Header() {
  const loans = await loanRepository.listCategories();
  const loanLinks = loans.map((l) => ({
    label: l.name,
    href: `/loans/${l.slug}`,
    description: l.useCases[0],
  }));
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Logo />
        <SiteNav items={mainNav} loanLinks={loanLinks} cta={headerCta} />
      </div>
    </header>
  );
}
