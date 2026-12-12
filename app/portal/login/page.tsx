import { ImageUp, Inbox, Tags } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import PortalLogin from "@/components/portal/PortalLogin";
import { MIN_PASSWORD, getAgent, setupPending } from "@/lib/portal/auth";

export const metadata = { title: "Sign in" };
export const dynamic = "force-dynamic";

const POINTS = [
  {
    icon: Tags,
    text: "Change a price and the website shows it straight away.",
  },
  {
    icon: ImageUp,
    text: "Add a package with its flyer, or a hotel with its photo.",
  },
  { icon: Inbox, text: "Read every query customers send from the website." },
];

const Logo = () => (
  <span className="inline-flex self-start rounded-xl bg-white px-3 py-2">
    <Image
      src="/images/logo.png"
      alt="T&T Travel and Tours"
      width={758}
      height={329}
      className="h-9 w-auto"
      preload
    />
  </span>
);

export default async function PortalLoginPage() {
  if (await getAgent()) redirect("/portal");
  const setup = await setupPending();

  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
      <aside className="relative isolate hidden overflow-hidden bg-navy p-10 text-white lg:flex lg:flex-col xl:p-14">
        <Image
          src="/makka.jpg"
          alt=""
          fill
          sizes="55vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/60 via-navy/75 to-navy/95" />
        <Logo />
        <div className="mt-auto max-w-md">
          <p className="font-heading text-[2.5rem] leading-[1.1] font-bold tracking-tight">
            The office desk for rates, packages and queries.
          </p>
          <ul className="mt-9 space-y-4 text-[0.95rem] text-white/85">
            {POINTS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3">
                <Icon
                  className="mt-0.5 size-5 shrink-0 text-teal"
                  aria-hidden
                />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <main className="flex flex-col px-6 py-8 sm:px-10">
        <div className="lg:hidden">
          <Image
            src="/images/logo.png"
            alt="T&T Travel and Tours"
            width={758}
            height={329}
            className="h-10 w-auto"
          />
        </div>
        <div className="flex flex-1 items-center justify-center py-10">
          <PortalLogin
            mode={setup ? "setup" : "login"}
            minPassword={MIN_PASSWORD}
          />
        </div>
        <p className="text-center text-sm">
          <Link
            href="/"
            className="text-muted-foreground underline-offset-4 hover:text-navy hover:underline"
          >
            Back to the T&T website
          </Link>
        </p>
      </main>
    </div>
  );
}
