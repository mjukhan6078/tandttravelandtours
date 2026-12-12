import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Agent portal", template: "%s – T&T agent portal" },
  robots: { index: false, follow: false },
};

/** Staff-only area: sign-in at /portal/login, everything else under the (app) group, which requires a session. */
export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      id="main-content"
      className="flex min-h-screen flex-1 flex-col bg-surface text-foreground"
    >
      {children}
    </div>
  );
}
