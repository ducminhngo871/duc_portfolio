import Image from "next/image";
import Link from "next/link";
import NavLinks from "@/components/NavLinks";
import { profile } from "@/data/portfolio";

/* Fixed contents sidebar, shown only in the Magazine style on wide screens */
export default function ContentsRail() {
  return (
    <aside className="only-magazine contents-rail" aria-label="Contents">
      <Link href="/" className="flex items-center gap-3">
        <Image src="/images/logo.svg" alt="" width={36} height={36} />
        <span className="font-semibold text-text">{profile.name}</span>
      </Link>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        {profile.role}
      </p>
      <nav className="mt-8 flex flex-col" aria-label="Contents navigation">
        <NavLinks
          showHome
          linkClassName="border-b border-border px-3 py-2.5 text-[15px] transition-colors"
          activeClassName="bg-bg-card font-semibold text-text"
          idleClassName="text-muted hover:bg-bg-card hover:text-text"
        />
      </nav>
      <p className="mt-auto pt-8 text-sm text-muted">{profile.location}</p>
    </aside>
  );
}
