import Link from "next/link";
import { requireDashboardSession } from "@/lib/dashboard-auth";
import { prisma } from "@/lib/prisma";
import { invite } from "@/lib/account-actions";
import {
  Field,
  Notice,
  Submit,
  InviteLink,
} from "@/components/workspace-controls";

export default async function Team({
  searchParams,
}: {
  searchParams: Promise<{
    error?: string;
    success?: string;
    token?: string;
    projectId?: string; role?:string;
  }>;
}) {
  const { user } = await requireDashboardSession(["CONTRACTOR"]);
  const person = { select: { name: true, email: true } };
  const { error, success, token, projectId, role } = await searchParams;
  const projects = await prisma.project.findMany({
      where: { contractorId: user.id, ...(projectId ? { id: projectId } : {}) },
      orderBy: { name: "asc" },
      select: {
        id: true,
        name: true,
        clientUser: person,
        members: { select: { role: true, user: person } },
      },
    });
  return (
    <section className="in-team mx-auto max-w-5xl space-y-5 pb-10">
      <header>
        <h1 className="font-serif text-3xl">{projectId && projects[0] ? projects[0].name : "Project team"}</h1>
        {projectId && <Link href="/contractor/team">All project teams →</Link>}
        <p className="mt-1 text-stone-600">
          Invite clients and workers to a specific project. Workers are
          unlimited.
        </p>
      </header>
      <Notice error={error} success={success} />
      {token && <InviteLink key={token} token={token} />}
      {projectId && !projects.length ? <p role="status">This project is unavailable. Choose another flat.</p> : projects.length === 0 ? (
        <Link
          className="inline-block rounded-xl bg-emerald-900 px-5 py-3 text-white"
          href="/contractor/projects?create=1"
        >
          Create your first project
        </Link>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(300px,2fr)_3fr]">
          <form
            action={invite}
            className="space-y-4 rounded-2xl border border-stone-200 bg-white p-5"
          >
            <h2 className="text-xl font-semibold">Invite someone</h2>
            <label className="block text-sm font-medium">
              Project
              <select
                className="mt-1 block min-h-12 w-full rounded-xl border bg-white px-3 text-base font-normal"
                name="projectId"
                defaultValue={projectId ?? ""}
                required
              >
                <option disabled value="">
                  Select project
                </option>
                {projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.name}
                  </option>
                ))}
              </select>
            </label>
            <fieldset>
              <legend className="mb-2 text-sm font-medium">
                Project access
              </legend>
              <div className="flex gap-5">
                {[
                  ["LABOR", "Worker"],
                  ["USER", "Client"],
                ].map(([value, label]) => (
                  <label
                    key={value}
                    className="flex min-h-10 cursor-pointer items-center gap-2"
                  >
                    <input
                      name="role"
                      type="radio"
                      defaultChecked={value === (role==="client"?"USER":"LABOR")}
                      value={value}
                      required
                    />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>
            <Field name="email" type="email" label="Recipient email" />
            <Submit label="Create invitation link" />
          </form>
          <div className="min-w-0 space-y-4">
            {projects.map((project) => {
              const people = project.members.filter(
                (m) =>
                  m.role !== "CONTRACTOR" &&
                  m.user.email !== project.clientUser?.email,
              );
              return (
                <article
                  key={project.id}
                  className="space-y-3 rounded-2xl border border-stone-200 bg-white p-5"
                >
                  <h2 className="text-lg font-semibold">
                    <Link
                      href={
                        "/contractor/projects/" + encodeURIComponent(project.id)
                      }
                    >
                      {project.name} →
                    </Link>
                  </h2>
                  {project.clientUser && (
                    <Person {...project.clientUser} role="USER" />
                  )}
                  {people.map((m) => (
                    <Person key={m.user.email} {...m.user} role={m.role} />
                  ))}
                  {!project.clientUser && people.length === 0 && (
                    <p className="text-sm text-stone-600">
                      No clients or workers have joined yet.
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
function Person({
  name,
  email,
  role,
}: {
  name: string;
  email: string;
  role: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-t pt-3">
      <div className="min-w-0 break-words">
        <strong>{name}</strong>
        <p className="text-sm text-stone-600">{email}</p>
      </div>
      <span className="rounded-lg bg-emerald-50 px-3 py-1 text-sm text-emerald-900">
        {role === "USER" ? "Client" : "Worker"}
      </span>
    </div>
  );
}
