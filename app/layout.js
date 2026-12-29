import "@fontsource-variable/unbounded";
import "@fontsource-variable/manrope";
import "./globals.css";

export const metadata = {
  title: {
    default: "Ekota | Raise money together",
    template: "%s | Ekota",
  },
  description:
    "Ekota is a community crowdfunding platform. Creators launch campaigns, supporters back them with credits, and every approved credit moves a project forward.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="ekota">
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  );
}
