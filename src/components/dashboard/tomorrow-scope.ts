export function planUrl(projectId?: string) {
  return projectId === undefined
    ? "/api/tomorrow"
    : "/api/tomorrow?projectId=" + encodeURIComponent(projectId);
}
export function selectedProject<T extends { id: string }>(
  sites: T[] | undefined,
  projectId: string | undefined,
  choice: string,
) {
  const id = projectId ?? choice;
  return id ? sites?.find((site) => site.id === id) : undefined;
}
