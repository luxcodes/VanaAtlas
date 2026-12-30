export type State = "Pending" | "Approved" | "Rejected" | "Needs information";
export type Submission = {
  id: string;
  submitter: string;
  repo: string;
  path: string;
  proposed: unknown;
  state: State;
  submitted: string;
};
export function identity(repo: string, path: string) {
  const url = new URL(repo);
  if (
    url.origin !== "https://github.com" ||
    !/^\/[\w.-]+\/[\w.-]+\/?$/.test(url.pathname)
  )
    throw Error("Expected GitHub project");
  return (
    url.pathname
      .replace(/\/$/, "")
      .replace(/\.git$/i, "")
      .toLowerCase() +
    ":" +
    path.replace(/^\.\//, "").replace(/\/$/, "").toLowerCase()
  );
}
export function review(
  submission: Submission,
  to: Exclude<State, "Pending">,
  actor: string,
  notes: string,
) {
  if (submission.state !== "Pending")
    throw Error("Review requires pending submission");
  return {
    id: submission.id,
    from: submission.state,
    to,
    actor,
    notes,
    at: new Date().toISOString(),
  };
}
