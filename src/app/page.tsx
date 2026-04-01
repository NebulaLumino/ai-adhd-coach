"use client";
import { useState } from "react";
import ReactMarkdown from "react-markdown";

const options_presentation = (
    <>
      <option value="combined type">combined type</option>
              <option value="primarily hyperactive">primarily hyperactive</option>
              <option value="primarily inattentive">primarily inattentive</option>
              <option value="not diagnosed but suspect">not diagnosed but suspect</option>
    </>
  );
const options_struggles = (
    <>
      <option value="task initiation">task initiation</option>
              <option value="time blindness">time blindness</option>
              <option value="procrastination">procrastination</option>
              <option value="distractibility">distractibility</option>
              <option value="emotional dysregulation">emotional dysregulation</option>
              <option value="working memory">working memory</option>
              <option value="organization">organization</option>
              <option value="hyperfocus">hyperfocus</option>
    </>
  );
const options_environment = (
    <>
      <option value="home">home</option>
              <option value="work office">work office</option>
              <option value="school">school</option>
              <option value="mixed">mixed</option>
    </>
  );
export default function Page() {
  const [form, setForm] = useState({
          ["presentation"]: "",
          ["struggles"]: "",
          ["environment"]: "",
          ["medication"]: "",
          ["triedSupports"]: "",
          ["goal"]: "",
  });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            "presentation": form["presentation"],
            "struggles": form["struggles"],
            "environment": form["environment"],
            "medication": form["medication"],
            "triedSupports": form["triedSupports"],
            "goal": form["goal"],
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
            style={{ backgroundColor: "hsl(var(--tw-lime-900))", border: "1px solid hsl(var(--tw-lime-500))" }}
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{ color: "hsl(var(--tw-lime-400))" }}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold mb-2">
            <span className="text-lime-400">AI</span> ADHD Life Coach & Executive Function Support
          </h1>
          <p className="text-gray-400 text-base">ADHD-specific strategies, task fragmentation, body-double activity plans.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 mb-8">
<div><label className="block text-sm font-medium text-gray-300 mb-2">ADHD Presentation</label><select value={form["presentation"]} onChange={(e)=>setForm({...form,"presentation":e.target.value})} className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white focus:outline-none">{options_presentation}</select></div>
<div><label className="block text-sm font-medium text-gray-300 mb-2">Main Struggles</label><select value={form["struggles"]} onChange={(e)=>setForm({...form,"struggles":e.target.value})} className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white focus:outline-none">{options_struggles}</select></div>
<div><label className="block text-sm font-medium text-gray-300 mb-2">Typical Environment</label><select value={form["environment"]} onChange={(e)=>setForm({...form,"environment":e.target.value})} className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white focus:outline-none">{options_environment}</select></div>
<div><label className="block text-sm font-medium text-gray-300 mb-2">Medication Status</label><input type="text" value={form["medication"]} onChange={(e)=>setForm({...form,"medication":e.target.value})} placeholder="Enter medication status..." className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none" /></div>
<div><label className="block text-sm font-medium text-gray-300 mb-2">Support Types Tried</label><textarea value={form["triedSupports"]} onChange={(e)=>setForm({...form,"triedSupports":e.target.value})} placeholder="Enter support types tried..." rows={3} className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none resize-none" /></div>
<div><label className="block text-sm font-medium text-gray-300 mb-2">Goal for Today / Week</label><textarea value={form["goal"]} onChange={(e)=>setForm({...form,"goal":e.target.value})} placeholder="Enter goal for today / week..." rows={3} className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none resize-none" /></div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 rounded-xl font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            style={{ backgroundColor: loading ? "hsl(0,0%,12%)" : "hsl(var(--tw-lime-500))" }}
          >
            {loading ? (
              <>
                <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Generating...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                Generate My Plan
              </>
            )}
          </button>
        </form>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-900/30 border border-red-700 text-red-300 text-sm">
            {error}
          </div>
        )}

        {output && (
          <div className="rounded-xl border overflow-hidden" style={{ borderColor: "hsl(0,0%,15%)", backgroundColor: "rgba(20,20,20,0.5)" }}>
            <div className="px-5 py-3 border-b flex items-center gap-2" style={{ borderColor: "hsl(var(--tw-lime-500)/30)" }}>
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "hsl(var(--tw-lime-500))" }} />
              <span className="text-sm font-medium" style={{ color: "hsl(var(--tw-lime-400))" }}>
                Your Generated Plan
              </span>
            </div>
            <div className="p-6 prose prose-invert prose-sm max-w-none whitespace-pre-wrap text-gray-200">
              <ReactMarkdown>{output}</ReactMarkdown>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
