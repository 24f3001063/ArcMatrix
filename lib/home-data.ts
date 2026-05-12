import {
  Archive,
  Binary,
  BookOpenCheck,
  Braces,
  ClipboardCheck,
  FileText,
  GitBranch,
  Layers3,
  LibraryBig,
  Network,
  PenLine,
  Route,
  ScanSearch,
  ShieldCheck,
  Sigma,
  Workflow
} from "lucide-react";

export const navItems = ["Home", "Architecture", "Workflow Demo", "About"];

export const workflowStates = [
  "Queued",
  "Ingestion",
  "Parsing",
  "Classification",
  "Frequency Analysis",
  "Weightage Mapping",
  "Prediction",
  "Synthesis",
  "Formatting",
  "Ready"
];

export const sourceTypes = [
  { label: "Syllabus PDF", icon: FileText },
  { label: "Notes", icon: PenLine },
  { label: "Textbooks", icon: LibraryBig },
  { label: "PYQs", icon: Archive }
];

export const agents = [
  {
    name: "Librarian Agent",
    role: "Academic ingestion engine",
    icon: BookOpenCheck,
    outputs: ["Source matrix", "Topic hierarchy", "Scope exceptions"],
    signal: "Parsing confidence 91%"
  },
  {
    name: "Strategist Agent",
    role: "Exam intelligence engine",
    icon: Sigma,
    outputs: ["Recurrence hierarchy", "Weightage map", "Study sequence"],
    signal: "Recurrence confidence 84%"
  },
  {
    name: "Examiner Agent",
    role: "Assessment simulation engine",
    icon: ScanSearch,
    outputs: ["Question pathways", "Distractor logic", "Scoring traps"],
    signal: "Prediction confidence 78%"
  },
  {
    name: "Formatter Agent",
    role: "Academic publication engine",
    icon: ClipboardCheck,
    outputs: ["Revision packs", "Structured notes", "Print exports"],
    signal: "Output readiness 88%"
  }
];

export const modes = [
  {
    name: "Written Mode",
    icon: Braces,
    focus: "Long-form answers, derivations, diagrams, modular structures.",
    outputs: "10-mark frameworks, formula sheets, publication-ready notes"
  },
  {
    name: "CBT Mode",
    icon: Binary,
    focus: "Rapid recall, MCQs, distractor logic, elimination patterns.",
    outputs: "Synthetic MCQs, recall sheets, question banks"
  }
];

export const timeModes = [
  ["Panic", "24 hours", "High-yield concepts only"],
  ["Recovery", "3 days", "Recurrence-driven revision"],
  ["Strategic", "1 week", "Balanced sequencing"],
  ["Full Synthesis", "Complete", "Deep conceptual mapping"]
];

export const systemSignals = [
  { label: "Governance", value: "Branch rules visible", icon: ShieldCheck },
  { label: "Traceability", value: "Every output linked to sources", icon: Route },
  { label: "Orchestration", value: "BOB routes agent tasks", icon: Workflow },
  { label: "Explainability", value: "Confidence and re-analysis states", icon: GitBranch },
  { label: "Structure", value: "Academic source matrix", icon: Layers3 },
  { label: "Coordination", value: "Multi-agent reconciliation", icon: Network }
];
