import SocialIcon from "@/components/SocialIcon";
import { socialProfiles } from "@/data/social";

export default function SocialLinks() {
  return (
    <div className="mx-auto mt-8 w-full max-w-2xl">
      <h3 className="text-center font-serif text-2xl text-gold">Seguimi sui social</h3>

      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {socialProfiles.map((profile) => (
          <li key={profile.id}>
            <a
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full items-center gap-4 rounded-3xl border border-gold/25 bg-[#0B1020]/60 p-5 backdrop-blur transition hover:border-gold/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#D4AF37]/40 text-[#D4AF37]">
                <SocialIcon id={profile.id} size={22} />
              </span>

              <span className="min-w-0">
                <span className="block font-semibold text-ivory transition group-hover:text-gold">
                  {profile.label}
                </span>
                <span className="block break-words text-sm text-ivory/80">{profile.handle}</span>
                <span className="sr-only"> (si apre in una nuova scheda)</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
