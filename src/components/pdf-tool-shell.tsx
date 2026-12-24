"use client";

import { useEffect, useRef, useState } from "react";
import type { PdfTool } from "@/lib/tools";
import {
  getPdfErrorCode,
  pdfJobMessages,
  type PdfJob,
  type PdfJobMessage,
} from "@/lib/pdf-engine/protocol";

type LocalFile = {
  id: string;
  name: string;
  size: number;
  pageCount: number;
  file?: File;
  thumbnails: string[];
};

type DownloadResult = { name: string; bytes: Uint8Array } | null;

function formatSize(size: number) {
  if (size < 1_000_000) return `${(size / 1_000).toFixed(0)} KB`;
  return `${(size / 1_000_000).toFixed(1)} MB`;
}

export function PdfToolShell({ tool }: { tool: PdfTool }) {
  const [files, setFiles] = useState<LocalFile[]>([]);
  const [isBusy, setIsBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [progressMessage, setProgressMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [result, setResult] = useState<DownloadResult>(null);
  const [isDragging, setIsDragging] = useState(false);
  const workerRef = useRef<Worker | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const outputUrlRef = useRef<string | null>(null);
  const jobIdRef = useRef("");

  useEffect(() => {
    const worker = new Worker(new URL("../lib/pdf-engine/worker.ts", import.meta.url), {
      type: "module",
    });
    workerRef.current = worker;
    return () => {
      worker.terminate();
      if (outputUrlRef.current) URL.revokeObjectURL(outputUrlRef.current);
    };
  }, []);

  function clearResult() {
    if (outputUrlRef.current) URL.revokeObjectURL(outputUrlRef.current);
    outputUrlRef.current = null;
    setResult(null);
  }

  async function addFiles(selected: FileList | File[]) {
    if (isBusy || selected.length === 0) return;
    setIsBusy(true);
    setFiles([]);
    setProgress(0);
    setProgressMessage("Opening files");
    setErrorMessage("");
    clearResult();

    const loaded: LocalFile[] = [];
    try {
      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = new URL(
        "pdfjs-dist/build/pdf.worker.min.mjs",
        import.meta.url,
      ).toString();
      for (const [index, file] of Array.from(selected).entries()) {
        setProgress(Math.round((index / selected.length) * 100));
        const prefix = new Uint8Array(await file.slice(0, 8).arrayBuffer());
        const signature = new TextDecoder().decode(prefix);
        if (!signature.startsWith("%PDF-")) {
          throw new Error(pdfJobMessages["not-pdf"]);
        }

        const loadingTask = pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) });
        let thumbnails: string[] = [];
        try {
          const pdfDocument = await loadingTask.promise;
          thumbnails = [];
          for (let pageNumber = 1; pageNumber <= pdfDocument.numPages; pageNumber += 1) {
            const page = await pdfDocument.getPage(pageNumber);
            const viewport = page.getViewport({ scale: 0.28 });
            const canvas = globalThis.document.createElement("canvas");
            const context = canvas.getContext("2d");
            if (!context) throw new Error("Page previews are unavailable in this browser.");
            canvas.width = Math.ceil(viewport.width);
            canvas.height = Math.ceil(viewport.height);
            await page.render({ canvas, canvasContext: context, viewport }).promise;
            thumbnails.push(canvas.toDataURL("image/jpeg", 0.72));
            page.cleanup();
          }
        } catch (error) {
          if (error instanceof Error && /password/i.test(error.name + error.message)) {
            throw new Error(pdfJobMessages.password);
          }
          const code = getPdfErrorCode(error);
          throw new Error(pdfJobMessages[code]);
        } finally {
          await loadingTask.destroy();
        }
        loaded.push({
          id: `${file.name}-${file.lastModified}-${index}`,
          name: file.name,
          size: file.size,
          pageCount: thumbnails.length,
          file,
          thumbnails,
        });
      }
      setFiles(loaded);
      setProgress(100);
      setProgressMessage("Files ready");
    } catch (error) {
      setFiles(loaded);
      setErrorMessage(error instanceof Error ? error.message : pdfJobMessages.damaged);
      setProgressMessage("");
    } finally {
      setIsBusy(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  function handleJobMessage(event: MessageEvent<PdfJobMessage>) {
    const message = event.data;
    if (message.id !== jobIdRef.current) return;
    if (message.type === "progress") {
      setProgress(message.progress);
      setProgressMessage(message.message);
      return;
    }
    setIsBusy(false);
    setProgressMessage("");
    if (message.type === "error") {
      setErrorMessage(message.message);
      return;
    }
    const firstOutput = message.outputs[0];
    if (firstOutput) {
      const bytes = new Uint8Array(firstOutput.bytes);
      setResult({ name: firstOutput.name, bytes });
      setErrorMessage("");
    }
  }

  async function startJob() {
    if (isBusy || files.length === 0 || files.some((file) => !file.file)) return;
    setIsBusy(true);
    setProgress(0);
    setProgressMessage("Preparing files");
    setErrorMessage("");
    clearResult();

    try {
      const transferableFiles = await Promise.all(files.map(async (file) => ({
        name: file.name,
        size: file.size,
        bytes: await file.file!.arrayBuffer(),
      })));
      const job: PdfJob = {
        id: crypto.randomUUID(),
        tool: tool.slug,
        files: transferableFiles,
        options: {},
      };
      jobIdRef.current = job.id;
      setFiles((currentFiles) => currentFiles.map((file) => ({ ...file, file: undefined })));
      const worker = workerRef.current;
      if (!worker) throw new Error("The PDF worker could not start. Refresh the page and try again.");
      worker.onmessage = handleJobMessage;
      worker.onerror = () => {
        setIsBusy(false);
        setProgressMessage("");
        setErrorMessage("The PDF worker stopped unexpectedly. Refresh the page and try again.");
      };
      worker.postMessage(job, transferableFiles.map((file) => file.bytes));
    } catch (error) {
      setIsBusy(false);
      setProgressMessage("");
      setErrorMessage(error instanceof Error ? error.message : pdfJobMessages.damaged);
    }
  }

  function downloadResult() {
    if (!result) return;
    clearResult();
    const blobBytes = new ArrayBuffer(result.bytes.byteLength);
    new Uint8Array(blobBytes).set(result.bytes);
    const blob = new Blob([blobBytes], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = result.name;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
      <div className="space-y-5">
        <div
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setIsDragging(false);
            void addFiles(event.dataTransfer.files);
          }}
          className={`rounded-2xl border-2 border-dashed p-6 text-center transition
            ${isDragging ? "border-teal-600 bg-teal-50" : "border-slate-300 bg-white"}`}
        >
          <p className="font-semibold text-slate-900">Drop PDF files here</p>
          <p className="mt-1 text-sm text-slate-600">Your files stay in this browser.</p>
          <button type="button" disabled={isBusy} onClick={() => fileInputRef.current?.click()}
            className="mt-4 rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white
              hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60">
            Choose PDF files
          </button>
          <input ref={fileInputRef} type="file" accept="application/pdf,.pdf" multiple
            onChange={(event) => void addFiles(event.currentTarget.files ?? [])} className="sr-only" />
        </div>

        {files.length > 0 && (
          <section aria-labelledby="selected-files">
            <h2 id="selected-files" className="mb-3 text-lg font-semibold text-slate-900">Selected files</h2>
            <ul className="space-y-4">
              {files.map((file) => (
                <li key={file.id} className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold text-slate-900">{file.name}</h3>
                    <p className="text-sm text-slate-600">
                      {formatSize(file.size)} · {file.pageCount} {file.pageCount === 1 ? "page" : "pages"}
                    </p>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5">
                    {file.thumbnails.map((thumbnail, index) => (
                      <figure key={index} className="rounded-lg border border-slate-200 bg-slate-50 p-2">
                        {/* Rendered locally from this PDF page by pdf.js. */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={thumbnail} alt={`Page ${index + 1} of ${file.name}`}
                          className="mx-auto h-36 w-full object-contain" />
                        <figcaption className="mt-1 text-center text-xs text-slate-500">
                          Page {index + 1}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Ready when you are</h2>
        <p className="mt-1 text-sm leading-6 text-slate-600">
          Your file is checked in your browser. This tool is still being built.
        </p>
        <div className="mt-5 space-y-2">
          <label htmlFor="job-progress" className="flex justify-between text-sm font-medium text-slate-700">
            <span>{progressMessage || "Progress"}</span>
            <span>{progress}%</span>
          </label>
          <progress id="job-progress" value={progress} max={100}
            className="h-2 w-full overflow-hidden rounded-full accent-teal-700" />
        </div>
        {errorMessage && <p role="alert" className="mt-4 text-sm leading-6 text-rose-700">{errorMessage}</p>}
        <div className="mt-5 grid gap-2">
          <button type="button" onClick={() => void startJob()} disabled={isBusy || files.length === 0}
            className="rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white
              hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-slate-300">
            {isBusy ? "Working…" : "Start processing"}
          </button>
          <button type="button" onClick={downloadResult} disabled={!result || isBusy}
            className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700
              hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50">
            Download result
          </button>
        </div>
      </aside>
    </div>
  );
}
