import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { resumeApi } from "@/api/resume";

const MAX_FILES = 20;
const MAX_BYTES = 5 * 1024 * 1024;
const UPLOAD_CONCURRENCY = 2;

export function BulkResumeUpload({ disabled, onBusyChange }) {
    const [rows, setRows] = useState([]);
    const [running, setRunning] = useState(false);
    const lock = useRef(false);
    const stop = useRef(false);
    const update = (i, patch) => setRows(prev => prev.map((row, index) => index === i ? { ...row, ...patch } : row));
    const select = (event) => {
        const files = Array.from(event.target.files || []);
        event.target.value = "";
        if (files.length > MAX_FILES) { window.alert(`Select at most ${MAX_FILES} files per batch.`); return; }
        setRows(files.map(file => ({ file, status: /\.(pdf|docx)$/i.test(file.name) && file.size > 0 && file.size <= MAX_BYTES ? "Ready" : "Invalid file", id: null })));
    };
    const run = async () => {
        if (lock.current || disabled) return;
        const jobs = rows.map((row, i) => ({ ...row, i })).filter(row => row.status === "Ready");
        if (!jobs.length) return;
        lock.current = true; stop.current = false; setRunning(true); onBusyChange?.(true);
        try {
            for (let offset = 0; offset < jobs.length && !stop.current; offset += UPLOAD_CONCURRENCY) {
                const chunk = jobs.slice(offset, offset + UPLOAD_CONCURRENCY);
                const uploaded = await Promise.all(chunk.map(async job => {
                    update(job.i, { status: "Uploading" });
                    try {
                        const resume = await resumeApi.upload(job.file);
                        update(job.i, { status: "Uploaded", id: resume.id });
                        return { ...job, id: resume.id };
                    } catch (error) {
                        update(job.i, { status: "Upload failed", error: error.response?.data?.message || "Upload failed" });
                        return null;
                    }
                }));
                // Keep paid scoring sequential for this account to respect existing credit flow.
                for (const job of uploaded.filter(Boolean)) {
                    if (stop.current) break;
                    update(job.i, { status: "Analyzing" });
                    try {
                        const analysis = await resumeApi.analyze(job.id);
                        update(job.i, { status: "Complete", score: analysis.atsScore, source: analysis.analysisSource });
                    } catch (error) {
                        const status = error.response?.status;
                        update(job.i, { status: "Analysis failed", error: error.response?.data?.message || "Analysis failed" });
                        if (status === 401 || status === 403) stop.current = true;
                    }
                }
            }
        } finally {
            lock.current = false; setRunning(false); onBusyChange?.(false);
        }
    };
    return <section className="rounded-2xl border border-[#e4d6dc] bg-[#fffaf2] p-5 dark:border-[#3c2b43] dark:bg-[#17101d] space-y-3">
        <h2 className="text-lg font-semibold">Bulk resume analysis</h2>
        <p className="text-sm opacity-80">Select up to {MAX_FILES} PDF/DOCX files (5 MB each). Two uploads at a time; each analysis uses the usual account credit. Only upload resumes you have permission to process.</p>
        <input type="file" multiple accept=".pdf,.docx" onChange={select} disabled={running || disabled} className="block w-full text-sm" />
        <div className="flex flex-wrap gap-2">
            <button type="button" disabled={disabled || running || !rows.some(r => r.status === "Ready")} onClick={run} className="rounded-lg bg-[#694969] px-4 py-2 text-white disabled:opacity-50">{running ? "Processing…" : "Upload & analyze batch"}</button>
            {running && <button type="button" onClick={() => { stop.current = true; }} className="rounded-lg border px-4 py-2">Stop after current requests</button>}
        </div>
        {rows.length > 0 && <><p className="text-sm">{rows.filter(r => r.status === "Complete").length} / {rows.length} complete</p>
        <div className="max-h-80 overflow-auto space-y-2">{rows.map((r,i) => <div key={i} className="rounded-lg border border-[#e4d6dc] dark:border-[#3c2b43] p-3 text-sm">
            <p className="font-medium break-all">{r.file.name}</p>
            <p>{r.status}{r.score != null ? ` · ATS ${r.score}%` : ""}{r.source ? ` · ${r.source === "groq" ? "Groq AI" : "Local NLP"}` : ""}</p>
            {r.error && <p className="text-red-600 dark:text-red-400">{r.error}</p>}
            {r.id && !running && <Link className="underline" to={`/analysis?resumeId=${r.id}`}>Open analysis / retry</Link>}
        </div>)}</div></>}
    </section>;
}
