export type UploadedCvFile = {
  name: string;
  size: number;
  type: string;
  uploadedAt: string;
};

export type AnalysisStatus = "idle" | "analyzing" | "done";

export type SampleJob = {
  role: string;
  text: string;
};
