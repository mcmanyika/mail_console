import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { ChangePasswordForm } from "@/components/settings/account-forms";
import { SectionDenied } from "@/components/settings/section-denied";
import { PageHeader, Panel, PanelHeader } from "@/components/ui/panel";
import { SkeletonRows } from "@/components/ui/skeleton";
import { gateSection } from "@/lib/data/settings";

export const metadata: Metadata = { title: "Account" };

export default function AccountSettingsPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <>
      <PageHeader title="Account" description="Your sign-in details for this workspace." />
      <Suspense fallback={<SkeletonRows rows={4} />}>
        <Body params={params} />
      </Suspense>
    </>
  );
}

async function Body({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const { slug } = await params;
  const gate = await gateSection(slug, "account");
  if (!gate.allowed) return <SectionDenied slug={slug} section="Account" />;
  const email = gate.ctx.user.email ?? "Unknown";

  return (
    <div className="space-y-6">
      <Panel>
        <PanelHeader title="Sign-in email" description="This is the address you use on the login screen." />
        <div className="px-5 py-4">
          <p className="font-mono text-sm text-ink">{email}</p>
        </div>
      </Panel>

      <Panel className="p-5">
        <h2 className="mb-1 text-[15px] font-semibold text-ink">Change password</h2>
        <p className="mb-4 text-[13px] text-muted">Enter your current password, then choose a new one.</p>
        <ChangePasswordForm />
      </Panel>
    </div>
  );
}
