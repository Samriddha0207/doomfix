"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Clock3, ShieldCheck } from "lucide-react";
import "../globals.css";

export default function RunsPage() {
  const [runs, setRuns] = useState<any[]>([]);
  useEffect(() => setRuns(JSON.parse(localStorage.getItem("doomfix-runs") || "[]")), []);
  return <main><header className="topbar"><Link href="/" className="brand"><div className="brandmark">D</div><span>DOOMFIX</span><small>VERIFIED CODE INTELLIGENCE</small></Link><div className="status"><span className="dot" /> AUDIT ENGINE ONLINE</div></header><section className="inner-page"><Link href="/" className="back"><ArrowLeft size={14}/> BACK TO AUDIT</Link><div className="page-heading"><div><p className="eyebrow">AUDIT HISTORY</p><h2>Evidence archive</h2><p className="subhead compact">Every decision is retained with its test output, patch, and verification status.</p></div><div className="archive-count"><b>{String(runs.length).padStart(2,"0")}</b><small>COMPLETED RUNS</small></div></div>{runs.length === 0 ? <div className="panel empty-state"><ShieldCheck size={30}/><h3>No audits yet</h3><p>Run a verified audit and its evidence will appear here.</p><Link href="/">START FIRST AUDIT →</Link></div> : runs.map((run, i) => <div className="panel run-card" key={`${run.created_at}-${i}`}><div className="run-main"><div className="run-icon"><CheckCircle2 size={21}/></div><div><b>{run.issue}</b><p>{run.repository} · {new Date(run.created_at).toLocaleString()}</p></div><span className="pass">{run.verified ? "VERIFIED" : "REVIEW"}</span></div><div className="run-meta"><span><Clock3 size={14}/> {run.duration_ms} ms</span><span><ShieldCheck size={14}/> {Math.round(run.confidence * 100)}% confidence</span><Link href="/">RUN NEW AUDIT →</Link></div></div>)}</section><footer><span>DOOMFIX / RUN HISTORY</span><span>Evidence stored locally in this browser.</span></footer></main>;
}

