type InviteMailInput = {
  to: string;
  inviteUrl: string;
  projectName: string;
  role: "LABOR" | "USER";
  invitedByName: string;
};

export async function sendProjectInviteMail(input: InviteMailInput) {
  // Placeholder transport until SMTP provider/env vars are configured.
  // Keeps API deterministic for current implementation phase.
  console.info("[invite-mail] sending invite", {
    to: input.to,
    inviteUrl: input.inviteUrl,
    projectName: input.projectName,
    role: input.role,
    invitedByName: input.invitedByName,
  });

  return { ok: true } as const;
}

