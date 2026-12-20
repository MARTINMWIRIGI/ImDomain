import { useState } from "react";
import { SEOHead } from "@/components/SEOHead";
import { SearchCheck, Zap, ShieldCheck, Accessibility, ExternalLink, FileText, Copy, LoaderCircle } from "lucide-react";

type AuditResult = {
  lighthouseResult?: {
    categories?: Record<string,{score:number|null;title:string}>;
    audits?: Record<string,{id:string;title:string;description:string;score:number|null;scoreDisplayMode:string;displayValue?:string;details?:{items?:Array<Record<string,unknown>>}}>;
    finalUrl?:string;
    fetchTime?:string;
    runtimeError?:{message:string};
  };
  loadingExperience?:{metrics?:Record<string,{percentile:number;category:string}>};
  error?:{message?:string;code?:number;errors?:Array<{message?:string}>};
};
const categories=[{id:"seo",name:"SEO",icon:SearchCheck},{id:"performance",name:"Performance",icon:Zap},{id:"accessibility",name:"Accessibility",icon:Accessibility},{id:"best-practices",name:"Best practices",icon:ShieldCheck}];
const metricIds=["largest-contentful-paint","first-contentful-paint","speed-index","total-blocking-time","cumulative-layout-shift"];
const formatMetric=(v:unknown)=>typeof v==="number"?(v<10?v.toFixed(2):Math.round(v).toLocaleString())+"":String(v??"—");

export default function FreeTools(){
 const [url,setUrl]=useState("");
 const [strategy,setStrategy]=useState<"mobile"|"desktop">("mobile");
 const [result,setResult]=useState<AuditResult|null>(null);
 const [loading,setLoading]=useState(false);
 const [error,setError]=useState("");
 const [business,setBusiness]=useState("");
 const [goal,setGoal]=useState("Generate more qualified enquiries");
 const [budget,setBudget]=useState("KES 30,000 – 60,000");
 const [copied,setCopied]=useState(false);
 const runAudit=async()=>{
  setError("");setResult(null);
  let target:URL;
  try{target=new URL((url.trim().startsWith("https://")||url.trim().startsWith("http://"))?url.trim():"https://"+url.trim());if(!["http:","https:"].includes(target.protocol)||!target.hostname.includes("."))throw new Error();}
  catch{setError("Enter a valid public website address, such as https://example.com.");return;}
  setLoading(true);
  try{
   const endpoint=new URL("https://www.googleapis.com/pagespeedonline/v5/runPagespeed");
   endpoint.searchParams.set("url",target.href);
   endpoint.searchParams.set("strategy",strategy);
   ["performance","accessibility","best-practices","seo"].forEach(c=>endpoint.searchParams.append("category",c));
   const response=await fetch(endpoint.toString(),{signal:AbortSignal.timeout(90000)});
   const data=await response.json() as AuditResult;
   if(!response.ok)throw new Error(data.error?.message||data.error?.errors?.[0]?.message||"Google PageSpeed could not complete this audit. Please try again.");
   if(data.lighthouseResult?.runtimeError)throw new Error(data.lighthouseResult.runtimeError.message||"The website could not be audited.");
   setResult(data);
  }catch(e){setError(e instanceof Error?e.message:"The audit could not be completed. Check the URL and try again.");}
  finally{setLoading(false);}
 };
 const brief=["Business: "+(business||"Not provided"),"Primary goal: "+goal,"Budget guide: "+budget].join("\\n");
 const copyBrief=async()=>{try{await navigator.clipboard.writeText(brief);setCopied(true);setTimeout(()=>setCopied(false),1800);}catch{setCopied(false);}};
 const lr=result?.lighthouseResult;
 const failed=lr?.audits?Object.values(lr.audits).filter(a=>a.score!==null&&a.score<1&&!["notApplicable","manual","informative"].includes(a.scoreDisplayMode)).sort((a,b)=>(a.score??1)-(b.score??1)).slice(0,12):[];
 const scoreColor=(v:number|null|undefined)=>v==null?"text-gray-500":v>=.9?"text-emerald-600":v>=.5?"text-amber-600":"text-red-600";
 return <><SEOHead title="Free Website SEO Auditor & Business Tools | Imperial Enterprise Kenya" description="Run a real Google Lighthouse website audit. Check SEO, mobile performance, accessibility and best practices for your website, free with Imperial Enterprise Kenya." keywords="free website SEO auditor Kenya, Google Lighthouse audit, PageSpeed Insights, website SEO analysis, website performance test Kenya, Imperial Enterprise" canonicalPath="/free-tools"/><div className="bg-white"><section className="bg-secondary text-white py-20"><div className="container mx-auto px-6 max-w-6xl"><p className="text-primary font-bold uppercase tracking-widest text-xs mb-4">Free website intelligence</p><h1 className="text-4xl md:text-6xl font-black max-w-4xl">Find out what is holding your website back.</h1><p className="text-blue-100 text-lg max-w-2xl mt-5">Run a live Google Lighthouse audit and get measured scores for SEO, speed, accessibility and technical best practices.</p></div></section>
 <section className="py-14"><div className="container mx-auto px-6 max-w-5xl space-y-8">
  <article className="border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm"><div className="flex items-center gap-3 mb-3"><SearchCheck className="text-primary" size={28}/><h2 className="text-2xl font-black text-secondary">Free live SEO & website auditor</h2></div><p className="text-sm text-gray-600 mb-6">Enter a publicly accessible website. Google Lighthouse will load and analyse the page; this is a real automated test, not a self-scored checklist.</p><form onSubmit={e=>{e.preventDefault();void runAudit();}} className="space-y-4"><label className="block text-sm font-bold text-secondary">Website URL</label><input value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://yourwebsite.com" type="text" inputMode="url" autoComplete="url" className="w-full border border-gray-300 rounded-xl p-4 text-base" required/><div className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-2">Test device</p><div className="inline-flex rounded-xl bg-gray-100 p-1"><button type="button" onClick={()=>setStrategy("mobile")} className={`px-4 py-2 rounded-lg text-sm font-bold ${strategy==="mobile"?"bg-white shadow text-secondary":"text-gray-600"}`}>Mobile</button><button type="button" onClick={()=>setStrategy("desktop")} className={`px-4 py-2 rounded-lg text-sm font-bold ${strategy==="desktop"?"bg-white shadow text-secondary":"text-gray-600"}`}>Desktop</button></div></div><button type="submit" disabled={loading||!url.trim()} className="inline-flex items-center justify-center gap-2 bg-primary text-white px-7 py-3 rounded-xl font-bold disabled:opacity-60">{loading?<><LoaderCircle size={18} className="animate-spin"/> Auditing website…</>:<>Run free audit <SearchCheck size={18}/></>}</button></div></form>{loading&&<p className="text-sm text-gray-500 mt-5">Google is loading the page and running Lighthouse tests. This can take up to a minute or longer.</p>}{error&&<div role="alert" className="mt-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm">{error}</div>}</article>
  {lr&&<section className="space-y-6"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-widest text-primary">Audit results · {strategy}</p><h2 className="text-2xl font-black text-secondary mt-1">Website health report</h2><p className="text-sm text-gray-500 break-all">{lr.finalUrl||url}</p></div><a href={`https://pagespeed.web.dev/analysis?url=${encodeURIComponent(lr.finalUrl||url)}`} target="_blank" rel="noopener noreferrer" className="text-primary text-sm font-bold inline-flex items-center gap-2">Open Google report <ExternalLink size={15}/></a></div>
   <div className="grid grid-cols-2 md:grid-cols-4 gap-3">{categories.map(c=>{const Icon=c.icon;const score=lr.categories?.[c.id]?.score;return <article key={c.id} className="border rounded-2xl p-5 text-center"><Icon className="mx-auto text-gray-500 mb-2" size={22}/><p className={`text-3xl font-black ${scoreColor(score)}`}>{score==null?"—":Math.round(score*100)}</p><p className="text-xs font-bold text-gray-600 mt-1">{c.name}</p></article>})}</div>
   <article className="border rounded-2xl p-6"><h3 className="font-black text-secondary text-lg mb-4">Key loading metrics</h3><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{metricIds.map(id=>{const a=lr.audits?.[id];return <div key={id} className="bg-gray-50 rounded-xl p-4"><p className="text-xs text-gray-500 font-bold">{a?.title||id}</p><p className="text-xl font-black text-secondary mt-1">{a?.displayValue||"—"}</p></div>})}</div><p className="text-xs text-gray-500 mt-4">Lab measurements vary with network, device emulation and server conditions. Field data may not be available for every site.</p></article>
   <article className="border rounded-2xl p-6"><h3 className="font-black text-secondary text-lg mb-2">Prioritised opportunities</h3><p className="text-sm text-gray-600 mb-5">These are Lighthouse audits that did not receive a full score. Start with the highest-impact issues.</p>{failed.length? <div className="space-y-3">{failed.map(a=><div key={a.id} className="border-b last:border-0 pb-3 last:pb-0"><div className="flex flex-wrap justify-between gap-2"><p className="font-bold text-secondary text-sm">{a.title}</p><span className={`text-xs font-black ${scoreColor(a.score)}`}>{a.score===null?"Manual":Math.round(a.score*100)+" / 100"}</span></div>{a.displayValue&&<p className="text-xs text-primary mt-1">{a.displayValue}</p>}<p className="text-xs text-gray-600 mt-1">{a.description.replace(/\\[([^\\]]+)\\]\\(([^)]+)\\)/g,"$1")}</p></div>)}</div>:<p className="text-sm text-emerald-700 font-semibold">No scored Lighthouse audit failures were returned for this run.</p>}</article>
   <p className="text-xs text-gray-500">This automated report is a technical snapshot, not a guarantee of Google rankings. It audits the submitted page; it does not crawl every URL on the domain or replace Search Console data.</p>
  </section>}
  <article className="border border-gray-200 rounded-2xl p-6 md:p-8"><div className="flex items-center gap-3 mb-4"><FileText className="text-primary" size={26}/><h2 className="text-2xl font-black text-secondary">Website project brief planner</h2></div><p className="text-sm text-gray-600 mb-5">Prepare a short brief before speaking to a developer or digital partner.</p><div className="grid md:grid-cols-2 gap-5"><div><label className="block text-sm font-bold mb-2">Business or project name</label><input value={business} onChange={e=>setBusiness(e.target.value)} placeholder="Your business name" className="w-full border rounded-xl p-3"/></div><div><label className="block text-sm font-bold mb-2">Main business goal</label><select value={goal} onChange={e=>setGoal(e.target.value)} className="w-full border rounded-xl p-3"><option>Generate more qualified enquiries</option><option>Sell products online</option><option>Build brand credibility</option><option>Automate business processes</option><option>Provide information to customers</option></select></div><div><label className="block text-sm font-bold mb-2">Budget guide</label><select value={budget} onChange={e=>setBudget(e.target.value)} className="w-full border rounded-xl p-3"><option>Under KES 30,000</option><option>KES 30,000 – 60,000</option><option>KES 60,000 – 120,000</option><option>KES 120,000+</option><option>Need guidance</option></select></div></div><div className="bg-gray-50 rounded-xl p-4 mt-6"><pre className="whitespace-pre-wrap text-sm text-gray-700 font-sans">{brief}</pre></div><button onClick={copyBrief} className="inline-flex items-center gap-2 bg-secondary text-white px-5 py-3 rounded-xl font-bold mt-5"><Copy size={16}/>{copied?"Copied":"Copy project brief"}</button></article>
 </div></section></div></>;
}