export type PdfJob = {
  id: string;
  tool: string;
  files: Array<{ name: string; size: number; bytes: ArrayBuffer }>;
  options: Record<string, unknown>;
};

export type PdfJobErrorCode = "not-pdf" | "damaged" | "password" | "unavailable";

export const pdfJobMessages: Record<PdfJobErrorCode, string> = {
  "not-pdf": "This file is not a PDF. Choose a PDF file and try again.",
  damaged: "This PDF could not be read. Choose another copy or export it again, then try again.",
  password: "This PDF is locked with a password. Choose an unlocked copy to continue.",
  unavailable: "This tool is not built yet. Choose another tool or try again later.",
};

export type PdfJobMessage =
  | { type: "progress"; id: string; progress: number; message: string }
  | {
      type: "result";
      id: string;
      outputs: Array<{ name: string; bytes: ArrayBuffer }>;
    }
  | { type: "error"; id: string; code: PdfJobErrorCode; message: string };

export function getPdfErrorCode(error: unknown): PdfJobErrorCode {
  if (error instanceof Error && /password|encrypt/i.test(error.name + error.message)) {
    return "password";
  }
  return "damaged";
}
