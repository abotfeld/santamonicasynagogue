import {
  ArrowRight,
  Calendar,
  CalendarPlus,
  Clock,
  Heart,
  Mail,
  MapPin,
  Navigation,
  Share2,
  Sparkles,
  Users,
} from "lucide-react";
import { PageHero } from "../components/PageHero";
import { PageLayout } from "../components/PageLayout";
import { CONTACT } from "../content/site";

// Menorah Lighting on the Third Street Promenade, Saturday Dec 5, 2026,
// second night of Hanukkah. Downtown Santa Monica invited the congregation;
// Rabbi Shira Freidlin lights the menorah. Facts from the flyer and the
// congregation email of Dec 1, 2026.

const TITLE = "Menorah Lighting with The Santa Monica Synagogue";
const PLACE =
  "Third Street Promenade, 1400 block (between Santa Monica Blvd. and Broadway), Santa Monica, CA";
const PAGE_URL = "https://www.thesms.org/menorah-lighting.html";

const CALENDAR_URL =
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  `&text=${encodeURIComponent(TITLE)}` +
  "&dates=20261205T170000/20261205T180000&ctz=America/Los_Angeles" +
  `&details=${encodeURIComponent(
    `Rabbi Shira Freidlin lights the menorah on the second night of Hanukkah. Bring family and friends. Details: ${PAGE_URL}`,
  )}` +
  `&location=${encodeURIComponent(PLACE)}`;

const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("1400 Third Street Promenade, Santa Monica, CA");

const SHARE_SUBJECT = "Join me at the Menorah Lighting on the Promenade, Dec 5";
const SHARE_BODY = `I'm going to the Menorah Lighting on the Third Street Promenade with The Santa Monica Synagogue. Saturday, December 5, 5:00 PM, second night of Hanukkah. Come with me!\n\n${PAGE_URL}`;
const SHARE_MAIL = `mailto:?subject=${encodeURIComponent(SHARE_SUBJECT)}&body=${encodeURIComponent(SHARE_BODY)}`;
const SHARE_SMS = `sms:?&body=${encodeURIComponent(SHARE_BODY)}`;

const DINNER_URL = "https://www.thesms.org/form/2026-hanukkah-celebration";

const body =
  "text-[var(--color-ink)]/85 text-[1.18rem] md:text-[1.22rem] leading-[1.7]";

const REASONS = [
  {
    icon: Sparkles,
    title: "Light up the city together",
    text: "Downtown Santa Monica invited our congregation to light the menorah for the whole city. The more of us stand there, the brighter our community shines.",
  },
  {
    icon: Users,
    title: "Bring the whole family",
    text: "Kids love watching a giant menorah come to life on the Promenade. It is outdoors and free, and a wonderful Hanukkah memory.",
  },
  {
    icon: Heart,
    title: "Invite a friend",
    text: "Have a friend who is curious about Jewish life or about our synagogue? This is the easiest first step: no tickets, no registration, just come.",
  },
];

const GOOD_TO_KNOW = [
  "Free and open to everyone. No registration needed.",
  "Please come a few minutes early, so we can stand together near the menorah.",
  "It is outdoors and gets cool after sunset. Bring a warm layer.",
  "Public parking structures are on 2nd Street and 4th Street, a short walk from the Promenade. The Metro E Line (Downtown Santa Monica station) is a few blocks away.",
];

function CtaButtons({ light = false }) {
  const second = light ? "sms-btn sms-btn-ghost" : "sms-btn sms-btn-outline";
  return (
    <div className="flex flex-wrap items-center gap-4">
      <a
        href={CALENDAR_URL}
        target="_blank"
        rel="noreferrer"
        className="sms-btn sms-btn-primary !text-[1.1rem] !px-7 !py-4"
      >
        <CalendarPlus className="h-5 w-5" />
        Add to my calendar
      </a>
      <a
        href={MAP_URL}
        target="_blank"
        rel="noreferrer"
        className={`${second} !text-[1.1rem] !px-7 !py-4`}
      >
        <Navigation className="h-5 w-5" />
        Get directions
      </a>
    </div>
  );
}

export function MenorahLightingPage() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="Second night of Hanukkah · Invited by Downtown Santa Monica"
        title={
          <>
            Menorah Lighting on the{" "}
            <span className="sms-swash sms-swash-bright">Promenade</span>
          </>
        }
        intro={
          <>
            <p>
              Downtown Santa Monica has invited our congregation to light the
              menorah on the Third Street Promenade.{" "}
              <strong className="text-white">Rabbi Shira Freidlin</strong> will
              light it on the second night of Hanukkah, and we want our whole
              SMS family standing beside her.
            </p>
            <ul className="space-y-2 pt-2 text-white text-[1.15rem]">
              <li className="flex items-center gap-3">
                <Calendar className="h-5 w-5 shrink-0 text-[var(--color-cyan-light)]" />
                <span>
                  <strong>Saturday, December 5, 2026</strong>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-5 w-5 shrink-0 text-[var(--color-cyan-light)]" />
                <strong>5:00 PM</strong>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 mt-1 text-[var(--color-cyan-light)]" />
                <span>
                  Third Street Promenade, 1400 block, between Santa Monica Blvd.
                  and Broadway
                </span>
              </li>
            </ul>
            <div className="pt-5">
              <CtaButtons light />
            </div>
          </>
        }
        next="var(--color-sand)"
      />

      <section className="relative bg-[var(--color-sand)]">
        <div className="container relative py-14 md:py-18">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 items-start [&>*]:min-w-0">
            <figure className="sms-reveal mx-auto w-full max-w-[26rem] lg:sticky lg:top-28">
              <img
                src="/photos/sms-menorah-lighting-2026.jpg"
                alt="Flyer: Menorah Lighting with Rabbi Shira Freidlin, Saturday, December 5, 5:00 PM, Third Street Promenade, 1400 block between Santa Monica Blvd. and Broadway. Bring family and friends. All are welcome."
                width="1000"
                height="1294"
                className="w-full h-auto rounded-[0.8rem] shadow-[0_24px_50px_-24px_rgba(11,58,91,0.45)]"
                loading="lazy"
              />
            </figure>

            <div className="space-y-12">
              <div className="sms-reveal">
                <p className="sms-eyebrow mb-3">Why come</p>
                <h2 className="sms-h2 text-[var(--color-pacific)] mb-6">
                  One night, one menorah, all of us
                </h2>
                <div className="grid gap-5">
                  {REASONS.map(({ icon: Icon, title, text }) => (
                    <div
                      key={title}
                      className="sms-plain-card rounded-[1.25rem] p-6 flex gap-4 items-start"
                    >
                      <Icon className="h-7 w-7 shrink-0 text-[var(--color-turquoise-deep)] mt-1" />
                      <div>
                        <h3 className="font-[family-name:var(--font-display)] text-[var(--color-pacific)] text-[1.35rem] font-semibold mb-1">
                          {title}
                        </h3>
                        <p className="text-[var(--color-ink)]/80 text-[1.1rem] leading-[1.6]">
                          {text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="sms-reveal">
                <p className="sms-eyebrow mb-3">Good to know</p>
                <ul className="space-y-3">
                  {GOOD_TO_KNOW.map((item) => (
                    <li key={item} className={`${body} flex gap-3`}>
                      <span
                        aria-hidden
                        className="mt-[0.7rem] h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--color-turquoise-deep)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-7">
                  <CtaButtons />
                </div>
              </div>

              <div className="sms-reveal sms-plain-card rounded-[1.25rem] p-7">
                <Share2 className="h-7 w-7 text-[var(--color-turquoise-deep)] mb-3" />
                <h3 className="font-[family-name:var(--font-display)] text-[var(--color-pacific)] text-[1.5rem] font-semibold mb-2">
                  Who will you bring?
                </h3>
                <p className="text-[var(--color-ink)]/80 text-[1.1rem] leading-[1.6] mb-5">
                  Send this page to a friend, a neighbor or your family. A
                  personal invitation is the best reason to come.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a href={SHARE_MAIL} className="sms-btn sms-btn-outline">
                    <Mail className="h-5 w-5" />
                    Send by email
                  </a>
                  <a href={SHARE_SMS} className="sms-btn sms-btn-outline">
                    <Share2 className="h-5 w-5" />
                    Send by text
                  </a>
                </div>
              </div>

              <div className="sms-reveal rounded-[1.25rem] bg-[var(--color-pacific)] text-white p-7">
                <p className="sms-eyebrow sms-eyebrow-light mb-2">
                  Keep celebrating
                </p>
                <h3 className="font-[family-name:var(--font-display)] text-[1.55rem] font-semibold mb-2">
                  Shabbat Hanukkah Dinner, Friday, December 11
                </h3>
                <p className="text-white/85 text-[1.1rem] leading-[1.6] mb-5">
                  Shabbat services at 6:00 PM, then a festive dinner on the
                  eighth night of Hanukkah. Bring your hanukkiyah and candles.
                </p>
                <a
                  href={DINNER_URL}
                  target="_top"
                  className="sms-btn sms-btn-primary"
                >
                  Register for the dinner
                  <ArrowRight className="h-5 w-5" />
                </a>
              </div>

              <p className="sms-reveal text-[var(--color-ink)]/80 text-[1.1rem] leading-[1.7]">
                Questions? Email us at{" "}
                <a
                  href={`mailto:${CONTACT.email}?subject=Menorah%20Lighting`}
                  className="text-[var(--color-ocean)] underline underline-offset-4"
                >
                  {CONTACT.email}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
      <div className="h-6" />
    </PageLayout>
  );
}
