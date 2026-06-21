import {
  addDivider,
  addFooter,
  addWrappedText,
  atsPdfTheme,
  createPdfRuntime,
  type PdfRuntime,
} from "@/components/product/shared/export/pdf";

export type ImprovedCvPdfContent = {
  fileName: string;
  name: string;
  role: string;
  contact: string;
  summaryTitle: string;
  summary: string;
  experienceTitle: string;
  experienceRole: string;
  experienceCompany: string;
  experiencePeriod: string;
  experienceBullets: string[];
  skillsTitle: string;
  skills: string[];
};

export async function downloadImprovedCvPdf(cv: ImprovedCvPdfContent) {
  const { jsPDF } = await import("jspdf");

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "pt",
    format: "a4",
  });

  const runtime = createPdfRuntime({
    doc,
    margin: 54,
    initialY: 52,
  });

  doc.setProperties({
    title: `${cv.name} - Improved CV`,
    subject: "Improved CV",
    author: cv.name,
    creator: "ATS Platform",
  });

  addCvHeader(runtime, cv);
  addCvSectionTitle(runtime, cv.summaryTitle);

  addWrappedText({
    runtime,
    text: cv.summary,
    fontSize: 10.5,
    lineHeight: 16,
    color: atsPdfTheme.text,
  });

  addCvSectionTitle(runtime, cv.experienceTitle);
  addExperience(runtime, cv);

  addCvSectionTitle(runtime, cv.skillsTitle);

  addWrappedText({
    runtime,
    text: cv.skills.join(" · "),
    fontSize: 10.5,
    lineHeight: 16,
    color: atsPdfTheme.text,
    fontStyle: "bold",
  });

  addFooter({ runtime });

  doc.save(cv.fileName);
}

function addCvHeader(runtime: PdfRuntime, cv: ImprovedCvPdfContent) {
  const { doc, margin } = runtime;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(25);
  runtime.setTextColor(atsPdfTheme.text);
  doc.text(cv.name, margin, runtime.y);

  runtime.moveY(22);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  runtime.setTextColor(atsPdfTheme.accentStrong);
  doc.text(cv.role, margin, runtime.y);

  runtime.moveY(18);

  addWrappedText({
    runtime,
    text: cv.contact,
    fontSize: 9.5,
    lineHeight: 14,
    color: atsPdfTheme.muted,
  });

  runtime.moveY(6);

  addDivider({
    runtime,
    gapAfter: 4,
  });
}

function addCvSectionTitle(runtime: PdfRuntime, title: string) {
  const { doc, margin, pageWidth } = runtime;

  runtime.ensureSpace(34);
  runtime.moveY(14);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  runtime.setTextColor(atsPdfTheme.text);
  doc.text(title.toUpperCase(), margin, runtime.y);

  runtime.moveY(8);

  runtime.setDrawColor(atsPdfTheme.border);
  doc.setLineWidth(0.7);
  doc.line(margin, runtime.y, pageWidth - margin, runtime.y);

  runtime.moveY(16);
}

function addExperience(runtime: PdfRuntime, cv: ImprovedCvPdfContent) {
  const { doc, margin, pageWidth } = runtime;

  runtime.ensureSpace(42);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11.5);
  runtime.setTextColor(atsPdfTheme.text);
  doc.text(cv.experienceRole, margin, runtime.y);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  runtime.setTextColor(atsPdfTheme.softMuted);

  const periodWidth = doc.getTextWidth(cv.experiencePeriod);
  doc.text(cv.experiencePeriod, pageWidth - margin - periodWidth, runtime.y);

  runtime.moveY(15);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  runtime.setTextColor(atsPdfTheme.muted);
  doc.text(cv.experienceCompany, margin, runtime.y);

  runtime.moveY(18);

  cv.experienceBullets.forEach((bullet) => {
    addBullet(runtime, bullet);
    runtime.moveY(2);
  });
}

function addBullet(runtime: PdfRuntime, text: string) {
  const { doc, margin, contentWidth } = runtime;
  const bulletX = margin + 6;
  const textX = margin + 20;
  const bulletWidth = contentWidth - 20;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  runtime.setTextColor(atsPdfTheme.text);

  const lines = doc.splitTextToSize(text, bulletWidth) as string[];

  lines.forEach((line, index) => {
    runtime.ensureSpace(16);

    if (index === 0) {
      doc.text("•", bulletX, runtime.y);
    }

    doc.text(line, textX, runtime.y);
    runtime.moveY(16);
  });
}
