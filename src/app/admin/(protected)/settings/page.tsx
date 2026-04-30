import { SettingsForm } from "@/components/admin/settings-form";
import { CONTACT_PHONE_KEY } from "@/lib/contact-public";
import { prisma } from "@/lib/db";

export default async function AdminSettingsPage() {
  const rows = await prisma.siteSetting.findMany({
    where: {
      OR: [{ key: { startsWith: "social_" } }, { key: CONTACT_PHONE_KEY }],
    },
  });

  const initialValues = Object.fromEntries(rows.map((r) => [r.key, r.value]));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-[var(--foreground)]">Site &amp; social</h1>
        <p className="mt-1 max-w-xl text-sm text-[var(--muted)]">
          Phone number and social links on the public site (footer and home).
        </p>
      </div>
      <SettingsForm initialValues={initialValues} />
    </div>
  );
}
