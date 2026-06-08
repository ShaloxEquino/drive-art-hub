import { Mail, Phone } from "lucide-react";
import { RatingForm } from "./RatingForm";

export function Footer() {
  return (
    <footer className="border-t border-white/5 mt-32">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12 py-16 grid lg:grid-cols-[1.2fr_2fr_1.2fr] gap-12">
        <div>
          <div className="font-display tracking-[0.18em] text-2xl">VELOCITY</div>
          <p className="text-sm text-muted-foreground mt-3 max-w-xs">
            Cinematic automotive posters. Printed in archival pigment. Shipped worldwide.
          </p>
          <div className="mt-6 space-y-2 text-sm">
            <a href="tel:+8801814080377" className="flex items-center gap-2 hover:text-[var(--violet-glow)] transition">
              <Phone className="size-4 text-[var(--violet-glow)]" />
              <span dir="ltr">+880 1814-080377</span>
            </a>
            <a href="mailto:business.abdulhyetamim@gmail.com" className="flex items-center gap-2 hover:text-[var(--violet-glow)] transition break-all">
              <Mail className="size-4 text-[var(--violet-glow)]" />
              business.abdulhyetamim@gmail.com
            </a>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-8">
          {[
            { h: "Shop", l: ["All Posters", "Limited Editions", "New Drops", "Bestsellers"] },
            { h: "Studio", l: ["Story", "Press", "Stockists", "Affiliate"] },
            { h: "Support", l: ["Shipping", "Returns", "Care", "Contact"] },
          ].map((c) => (
            <div key={c.h}>
              <div className="text-xs tracking-[0.3em] uppercase text-muted-foreground">{c.h}</div>
              <ul className="mt-4 space-y-2 text-sm">
                {c.l.map((x) => (
                  <li key={x}><a href="#" className="hover:text-[var(--violet-glow)] transition">{x}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div>
          <RatingForm />
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-12 py-6 flex flex-wrap items-center gap-3 justify-between text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} Velocity Posters. All rights reserved.</span>
          <span className="tracking-[0.3em] uppercase">Drive Art · Own Speed</span>
        </div>
      </div>
    </footer>
  );
}
