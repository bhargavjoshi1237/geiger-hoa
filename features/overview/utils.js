// Overview helpers and copy; pure data with no JSX so node tests can cover it.

export const PRODUCT_NAME = "Geiger HOA";

export const PRODUCT_SUMMARY = "Run a self-managed HOA or condo association from one shared Geiger workspace.";

// What the foundation actually does today; nothing here may describe an unbuilt module.
export const FOUNDATION_CAPABILITIES = [
  "Sign in with your existing Geiger account",
  "Open a shared Geiger project",
  "Carry your organization's team access with you (read-only)",
];

// The v1 plan for self-managed HOAs and condos under ~150 units, US-first; every entry is planned, none is built.
export const PLANNED_MODULES = [
  { key: "association", title: "Association & units", description: "Set up each association with its units, lots and parcels." },
  { key: "owners", title: "Owners directory", description: "Owners, contact details and occupancy for every unit." },
  { key: "dues", title: "Dues & assessments", description: "Regular dues and special assessments, with owner autopay and payment fees shown up front." },
  { key: "funds", title: "Fund accounting", description: "Separate operating and reserve funds, with bank reconciliation." },
  { key: "owner-portal", title: "Owner portal", description: "Owners check their balance, pay, and open documents and the directory." },
  { key: "board-portal", title: "Board portal", description: "Board roles and one shared view of finances, requests and votes." },
  { key: "announcements", title: "Announcements", description: "Notices to owners by email and in-app." },
  { key: "records", title: "Records website", description: "A public website with an official records page, designed around Florida's HB 1203, HB 1021 and HB 913 posting rules." },
  { key: "violations", title: "Violations", description: "Track violations with letter templates and a hearing step." },
  { key: "architectural", title: "Architectural requests", description: "Owners submit architectural (ARC) requests for the board to review and decide." },
  { key: "voting", title: "E-voting", description: "Electronic voting for board decisions and member elections." },
  { key: "minutes", title: "Meeting minutes", description: "Meeting notices, minutes and recordings kept with the association's records." },
];

// Read-only facts about the open workspace, shaped for the overview tiles.
export function overviewFacts(project, user) {
  return [
    { key: "project", label: "Project", value: project?.name || "No project", hint: "Shared across Geiger" },
    { key: "session", label: "Session", value: user ? "Connected" : "Signed out", hint: user?.email || "Sign in through Geiger Studio" },
    { key: "access", label: "Your access", value: project?.inheritedRole || "None", hint: "Inherited from your Geiger team" },
  ];
}
