import { ArrowRight, BookOpen } from "lucide-react";
import { SmartLink } from "../components/SmartLink";
import { LINKS } from "../content/site";

// Homepage block for Dedicate a Siddur (Steve Litvack Memorial Fund), Dec 2026.
// It sits right under the event banners. Light card on purpose, so it does not
// look like one more event. The button opens the ShulCloud form in the same
// window (members stay logged in); "Learn more" opens thesms.org/siddur.html.
export function SiddurFeature() {
  return (
    <section className="relative bg-[var(--color-sand)]">
      <div className="container relative pb-12 md:pb-16">
        <div className="sms-reveal sms-plain-card sms-plain-card-accent rounded-[2rem] overflow-hidden grid md:grid-cols-[0.8fr_1.2fr] items-center">
          <img
            src="/photos/sms-siddur-bookplate.jpg"
            alt="Example of a siddur bookplate: This Siddur is a gift from Miriam Rosen, in honor of her mother, Esther Kaplan."
            className="w-full h-full max-h-[22rem] md:max-h-none object-cover object-top"
            loading="lazy"
          />
          <div className="px-7 py-9 md:px-12 md:py-12 min-w-0">
            <p className="sms-eyebrow mb-3 flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Steve Litvack Memorial Fund
            </p>
            <h2 className="sms-h2 text-[var(--color-pacific)] mb-5">
              Dedicate a <span className="sms-swash">Siddur</span>
            </h2>
            <div className="space-y-4 text-[var(--color-ink)]/85 text-[1.14rem] leading-[1.65] max-w-2xl">
              <p>
                Every Friday night we pray from our beautiful new siddurim,{" "}
                <em>Mishkan T'filah</em>.
              </p>
              <p>
                For <strong>$50</strong>, dedicate one in honor or in memory of
                someone you love. Your words are printed on a bookplate inside
                the book.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 mt-7">
              <a
                href={LINKS.dedicateSiddur}
                target="_top"
                className="sms-btn sms-btn-primary !px-7 !py-4 !text-[1.06rem]"
              >
                Dedicate a Siddur
                <ArrowRight className="h-4.5 w-4.5" />
              </a>
              <SmartLink
                href="/dedicate-a-siddur"
                className="inline-flex items-center gap-1.5 text-[1.04rem] font-semibold text-[var(--color-turquoise-deep)] hover:underline"
              >
                Learn more
                <ArrowRight className="h-4 w-4" />
              </SmartLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
