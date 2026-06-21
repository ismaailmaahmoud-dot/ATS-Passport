import {
  detailedMissingKeywords,
  detailedMissingSkills,
  detailedRecommendations,
  scoreItems,
} from "../data";
import {
  addDivider,
  addFooter,
  addSectionTitle,
  addWrappedText,
  atsPdfTheme,
  createPdfRuntime,
  getScoreColor,
  type PdfRuntime,
} from "@/components/product/shared/export/pdf";

const reportMeta = {
  title: "ATS CV Match Report",
  role: "Frontend Developer",
  company: "Acme Inc.",
  date: "May 20, 2024",
  overallScore: 85,
  afterFixesScore: 92,
  potentialLift: "+7%",
};

export async function downloadResultsReport() {
  const { jsPDF } = await import("jspdf");

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "pt",
    format: "a4",
  });

  const runtime = createPdfRuntime({
    doc,
    margin: 42,
    initialY: 42,
  });

  doc.setProperties({
    title: reportMeta.title,
    subject: "CV and Job Description Match Report",
    author: "ATS Platform",
    creator: "ATS Platform",
  });

  addReportHeader(runtime);
  addMetaRow(runtime);
  addScoreLift(runtime);

  addDivider({ runtime });

  addSectionTitle({
    runtime,
    title: "Match Details",
    subtitle:
      "A quick breakdown of the most important matching signals in this CV analysis.",
  });

  scoreItems.forEach((item) => {
    addProgressBar({
      runtime,
      label: item.title,
      score: item.score,
      status: item.description,
    });
  });

  addDivider({ runtime });

  addSectionTitle({
    runtime,
    title: "Missing Skills",
    subtitle:
      "Add these only if they honestly match your real experience, projects, coursework, or practical training.",
  });

  detailedMissingSkills.forEach((item) => {
    addMissingSkillCard({
      runtime,
      skill: item.skill,
      priority: item.priority,
      description: `Where to add: ${item.whereToAdd}. Advice: ${item.advice}`,
    });
  });

  addDivider({ runtime });

  addSectionTitle({
    runtime,
    title: "Missing Keywords",
    subtitle:
      "Use these terms naturally where they fit your real experience. Avoid keyword stuffing.",
  });

  detailedMissingKeywords.forEach((item) => {
    addMissingKeywordRow({
      runtime,
      keyword: item.keyword,
      count: `${item.found}/${item.expected}`,
      priority: item.priority,
      placement: item.placement,
      suggestion: item.suggestion,
    });
  });

  addDivider({ runtime });

  addSectionTitle({
    runtime,
    title: "Recommendations",
    subtitle:
      "Start with the highest-impact fixes before downloading or rescanning the CV.",
  });

  detailedRecommendations.forEach((item, index) => {
    addRecommendationCard({
      runtime,
      title: item.title,
      impact: item.impact,
      description: item.description,
      highlighted: index === 0,
    });
  });

  addFooter({ runtime });

  doc.save("ATS-CV-Match-Report.pdf");
}

function addReportHeader(runtime: PdfRuntime) {
  const { doc, margin, contentWidth, pageWidth } = runtime;

  runtime.setFillColor(atsPdfTheme.softRose);
  doc.roundedRect(margin, runtime.y, contentWidth, 96, 14, 14, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  runtime.setTextColor(atsPdfTheme.accentStrong);
  doc.text("AI MATCH REPORT", margin + 18, runtime.y + 24);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(25);
  runtime.setTextColor(atsPdfTheme.text);
  doc.text(reportMeta.title, margin + 18, runtime.y + 55);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  runtime.setTextColor(atsPdfTheme.muted);
  doc.text(
    "Match score, missing skills, keyword gaps, and prioritized CV improvements.",
    margin + 18,
    runtime.y + 76,
  );

  doc.setFont("helvetica", "bold");
  doc.setFontSize(26);
  runtime.setTextColor(atsPdfTheme.accentStrong);
  doc.text(
    `${reportMeta.overallScore}%`,
    pageWidth - margin - 82,
    runtime.y + 50,
  );

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  runtime.setTextColor(atsPdfTheme.emerald);
  doc.text("Great Match", pageWidth - margin - 82, runtime.y + 68);

  runtime.moveY(122);
}

function addMetaRow(runtime: PdfRuntime) {
  const { margin, contentWidth } = runtime;
  const boxGap = 10;
  const boxWidth = (contentWidth - boxGap * 2) / 3;

  addKeyValue({
    runtime,
    label: "Role",
    value: reportMeta.role,
    x: margin,
    boxWidth,
  });

  addKeyValue({
    runtime,
    label: "Company",
    value: reportMeta.company,
    x: margin + boxWidth + boxGap,
    boxWidth,
  });

  addKeyValue({
    runtime,
    label: "Date",
    value: reportMeta.date,
    x: margin + (boxWidth + boxGap) * 2,
    boxWidth,
  });

  runtime.moveY(72);
}

function addKeyValue({
  runtime,
  label,
  value,
  x,
  boxWidth,
}: {
  runtime: PdfRuntime;
  label: string;
  value: string;
  x: number;
  boxWidth: number;
}) {
  const { doc } = runtime;

  runtime.setFillColor(atsPdfTheme.softBlue);
  runtime.setDrawColor(atsPdfTheme.border);
  doc.roundedRect(x, runtime.y, boxWidth, 50, 8, 8, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  runtime.setTextColor(atsPdfTheme.muted);
  doc.text(label.toUpperCase(), x + 12, runtime.y + 17);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  runtime.setTextColor(atsPdfTheme.text);
  doc.text(value, x + 12, runtime.y + 35);
}

function addScoreLift(runtime: PdfRuntime) {
  const { doc, margin, contentWidth } = runtime;

  runtime.setFillColor(atsPdfTheme.softBlue);
  runtime.setDrawColor(atsPdfTheme.border);
  doc.roundedRect(margin, runtime.y, contentWidth, 70, 12, 12, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  runtime.setTextColor(atsPdfTheme.muted);

  doc.text("CURRENT SCORE", margin + 16, runtime.y + 22);
  doc.text("AFTER FIXES", margin + 210, runtime.y + 22);
  doc.text("POTENTIAL LIFT", margin + 405, runtime.y + 22);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);

  runtime.setTextColor(atsPdfTheme.text);
  doc.text(`${reportMeta.overallScore}%`, margin + 16, runtime.y + 50);

  runtime.setTextColor(atsPdfTheme.emerald);
  doc.text(`${reportMeta.afterFixesScore}%`, margin + 210, runtime.y + 50);

  runtime.setTextColor(atsPdfTheme.accentStrong);
  doc.text(reportMeta.potentialLift, margin + 405, runtime.y + 50);

  runtime.moveY(92);
}

function addProgressBar({
  runtime,
  label,
  score,
  status,
}: {
  runtime: PdfRuntime;
  label: string;
  score: number;
  status: string;
}) {
  const { doc, margin, contentWidth } = runtime;

  runtime.ensureSpace(52);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  runtime.setTextColor(atsPdfTheme.text);
  doc.text(label, margin, runtime.y);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  runtime.setTextColor(getScoreColor(score));
  doc.text(`${score}%`, margin + contentWidth - 32, runtime.y);

  runtime.moveY(10);

  doc.setFillColor(229, 235, 245);
  doc.roundedRect(margin, runtime.y, contentWidth, 7, 4, 4, "F");

  runtime.setFillColor(getScoreColor(score));
  doc.roundedRect(
    margin,
    runtime.y,
    Math.max(6, (score / 100) * contentWidth),
    7,
    4,
    4,
    "F",
  );

  runtime.moveY(18);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  runtime.setTextColor(atsPdfTheme.muted);
  doc.text(status, margin, runtime.y);

  runtime.moveY(18);
}

function addMissingSkillCard({
  runtime,
  skill,
  priority,
  description,
}: {
  runtime: PdfRuntime;
  skill: string;
  priority: string;
  description: string;
}) {
  const { doc, margin, contentWidth, pageWidth } = runtime;

  runtime.ensureSpace(76);

  runtime.setFillColor(atsPdfTheme.white);
  runtime.setDrawColor(atsPdfTheme.border);
  doc.roundedRect(margin, runtime.y, contentWidth, 68, 10, 10, "D");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  runtime.setTextColor(atsPdfTheme.text);
  doc.text(skill, margin + 14, runtime.y + 19);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  runtime.setTextColor(getPriorityColor(priority));
  doc.text(priority, pageWidth - margin - 60, runtime.y + 19);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  runtime.setTextColor(atsPdfTheme.muted);

  const lines = doc.splitTextToSize(description, contentWidth - 28) as string[];
  doc.text(lines.slice(0, 2), margin + 14, runtime.y + 39);

  runtime.moveY(80);
}

function addMissingKeywordRow({
  runtime,
  keyword,
  count,
  priority,
  placement,
  suggestion,
}: {
  runtime: PdfRuntime;
  keyword: string;
  count: string;
  priority: string;
  placement: string;
  suggestion: string;
}) {
  const { doc, margin, contentWidth } = runtime;

  runtime.ensureSpace(48);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  runtime.setTextColor(atsPdfTheme.text);
  doc.text(keyword, margin, runtime.y);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);

  runtime.setTextColor(atsPdfTheme.accentStrong);
  doc.text(count, margin + 160, runtime.y);

  runtime.setTextColor(getPriorityColor(priority));
  doc.text(priority, margin + 220, runtime.y);

  runtime.setTextColor(atsPdfTheme.text);
  doc.text(placement, margin + 310, runtime.y);

  runtime.moveY(16);

  addWrappedText({
    runtime,
    text: suggestion,
    x: margin,
    maxWidth: contentWidth,
    fontSize: 8.5,
    lineHeight: 12,
    color: atsPdfTheme.muted,
  });

  runtime.moveY(6);
}

function addRecommendationCard({
  runtime,
  title,
  impact,
  description,
  highlighted,
}: {
  runtime: PdfRuntime;
  title: string;
  impact: string;
  description: string;
  highlighted: boolean;
}) {
  const { doc, margin, contentWidth, pageWidth } = runtime;

  runtime.ensureSpace(92);

  if (highlighted) {
    doc.setFillColor(255, 247, 248);
  } else {
    runtime.setFillColor(atsPdfTheme.softBlue);
  }

  runtime.setDrawColor(atsPdfTheme.border);
  doc.roundedRect(margin, runtime.y, contentWidth, 82, 10, 10, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  runtime.setTextColor(atsPdfTheme.text);
  doc.text(title, margin + 14, runtime.y + 20);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  runtime.setTextColor(
    impact === "High impact" ? atsPdfTheme.emerald : atsPdfTheme.amber,
  );
  doc.text(impact, pageWidth - margin - 82, runtime.y + 20);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  runtime.setTextColor(atsPdfTheme.muted);

  const lines = doc.splitTextToSize(description, contentWidth - 28) as string[];
  doc.text(lines.slice(0, 2), margin + 14, runtime.y + 40);

  runtime.moveY(94);
}

function getPriorityColor(priority: string) {
  if (priority === "High" || priority === "Critical") {
    return atsPdfTheme.accentStrong;
  }

  if (priority === "Medium" || priority === "Important") {
    return atsPdfTheme.amber;
  }

  return atsPdfTheme.emerald;
}
