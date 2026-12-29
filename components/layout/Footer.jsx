import Link from "next/link";
import { FaFacebookF, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import Logo from "./Logo";
import { SOCIAL_LINKS } from "@/lib/constants";

const socials = [
  { href: SOCIAL_LINKS.linkedin, label: "LinkedIn", icon: FaLinkedinIn },
  { href: SOCIAL_LINKS.facebook, label: "Facebook", icon: FaFacebookF },
  { href: SOCIAL_LINKS.github, label: "GitHub", icon: FaGithub },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/70">
            Community crowdfunding for the projects next door. Supporters back campaigns with
            credits, creators turn them into water pumps, libraries and second chances.
          </p>
          <div className="mt-5 flex gap-2">
            {socials.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-paper/20 text-paper/80 transition-colors hover:border-marigold hover:text-marigold"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="font-semibold">Platform</p>
          <ul className="mt-3 space-y-2 text-sm text-paper/70">
            <li><Link href="/campaigns" className="hover:text-marigold">Explore campaigns</Link></li>
            <li><Link href="/register" className="hover:text-marigold">Start a campaign</Link></li>
            <li><Link href="/#how-it-works" className="hover:text-marigold">How it works</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-semibold">Credits</p>
          <ul className="mt-3 space-y-2 text-sm text-paper/70">
            <li>Supporters buy 10 credits for $1</li>
            <li>Creators withdraw $1 per 20 credits</li>
            <li>Withdraw from 200 raised credits</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/10 py-5 text-center text-xs text-paper/50">
        &copy; {new Date().getFullYear()} Ekota. Built by Sarafat Alam Irfan.
      </div>
    </footer>
  );
}
