import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getPublicContactUi } from "@/lib/contact-public";
import { getPublicSocialLinks } from "@/lib/social-links";

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [socialLinks, contact] = await Promise.all([getPublicSocialLinks(), getPublicContactUi()]);

  return (
    <>
      <SiteHeader />
      <main className="min-w-0 flex-1 overflow-x-hidden">{children}</main>
      <SiteFooter socialLinks={socialLinks} contact={contact} />
    </>
  );
}
