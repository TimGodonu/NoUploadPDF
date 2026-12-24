import { PDFDocument } from "@cantoo/pdf-lib";
import { getPdfErrorCode, pdfJobMessages, type PdfJob, type PdfJobMessage } from "./protocol";

const workerScope = globalThis as unknown as {
  addEventListener(type: "message", listener: (event: MessageEvent<PdfJob>) => void): void;
  postMessage(message: PdfJobMessage, transfer?: Transferable[]): void;
};

workerScope.addEventListener("message", async (event) => {
  const job = event.data;
  try {
    for (const [index, file] of job.files.entries()) {
      workerScope.postMessage({
        type: "progress",
        id: job.id,
        progress: Math.round((index / Math.max(job.files.length, 1)) * 80),
        message: `Checking ${file.name}`,
      });

      const signature = new TextDecoder().decode(file.bytes.slice(0, 8));
      if (!signature.startsWith("%PDF-")) {
        workerScope.postMessage({
          type: "error",
          id: job.id,
          code: "not-pdf",
          message: pdfJobMessages["not-pdf"],
        });
        return;
      }

      try {
        await PDFDocument.load(file.bytes, { updateMetadata: false });
      } catch (error) {
        const code = getPdfErrorCode(error);
        workerScope.postMessage({ type: "error", id: job.id, code, message: pdfJobMessages[code] });
        return;
      }
    }

    workerScope.postMessage({
      type: "progress",
      id: job.id,
      progress: 100,
      message: "Finishing",
    });
    workerScope.postMessage({
      type: "error",
      id: job.id,
      code: "unavailable",
      message: pdfJobMessages.unavailable,
    });
  } catch (error) {
    const code = getPdfErrorCode(error);
    workerScope.postMessage({ type: "error", id: job.id, code, message: pdfJobMessages[code] });
  }
});
