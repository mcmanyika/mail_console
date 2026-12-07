"use client";

import { changePasswordAction } from "@/lib/actions/auth";
import { ActionField, ActionForm } from "@/components/ui/action-form";
import { Input } from "@/components/ui/form-controls";
import { SubmitButton } from "@/components/ui/submit-button";

export function ChangePasswordForm() {
  return (
    <ActionForm action={changePasswordAction} resetOnSuccess className="max-w-md">
      <ActionField label="Current password" name="currentPassword">
        <Input
          id="currentPassword"
          name="currentPassword"
          type="password"
          autoComplete="current-password"
          required
        />
      </ActionField>
      <ActionField label="New password" name="newPassword" hint="At least 8 characters.">
        <Input id="newPassword" name="newPassword" type="password" autoComplete="new-password" required minLength={8} />
      </ActionField>
      <ActionField label="Confirm new password" name="confirmPassword">
        <Input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
        />
      </ActionField>
      <SubmitButton pendingLabel="Updating…">Update password</SubmitButton>
    </ActionForm>
  );
}
