type Check = { id:string; title:string; description:string; score:number; scoreDisplayMode:string; displayValue?:string };
const blockedHost = (host:string) => {
  const h=host.toLowerCase().replace(/^\[|\]$/g,"");
  if (h==="localhost" || h.endsWith(".localhost") || h.endsWith(".local") || h==="::1" || h==="0.0.0.0") return true;
  const m=h.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (!m) return false;
  const [a,b]=[Number(m[1]),Number(m[2])];
  return a===10 || a===127 || a===0 || (a===169&&b===254) || (a===172&&b>=16&&b<=31) || (a===192&&b===168) || a>=224;
};
const count=(html:string,re:RegExp)=>[...html.matchAll(re)].length;
const has=(html:string,re:RegExp)=>re.test(html);
function check(id:string,title:string,description:string,ok:boolean):Check {
  return {id,title,description,score:ok?1:0,scoreDisplayMode:"numeric"};
}
export default async function handler(req:any,res:any) {
  res.setHeader("Cache-Control","no-store");
  if(req.method!=="POST"){res.setHeader("Allow","POST");return res.status(405).json({error:"Method not allowed"});}
  let target:URL;
  try {
    const raw=typeof req.body==="string"?JSON.parse(req.body||"{}"):req.body||{};
    target=new URL(String(raw.url||""));
    if(!["http:","https:"].includes(target.protocol)||!target.hostname.includes(".")||blockedHost(target.hostname)||target.username||target.password) throw new Error();
  } catch { return res.status(400).json({error:"Enter a valid public HTTP or HTTPS website URL."}); }
  if(target.protocol!=="https:" && target.protocol!=="http:") return res.status(400).json({error:"Only public websites can be audited."});
  try {
    let response:Response|undefined;
    let current=target;
    for(let i=0;i<5;i++){
      response=await fetch(current.toString(),{redirect:"manual",signal:AbortSignal.timeout(20000),headers:{"User-Agent":"ImperialEnterpriseSEOAudit/1.0 (+https://imperialenterprise.co.ke)","Accept":"text/html,application/xhtml+xml"}});
      if([301,302,303,307,308].includes(response.status)){
        const location=response.headers.get("location");
        if(!location) break;
        current=new URL(location,current);
        if(!["http:","https:"].includes(current.protocol)||blockedHost(current.hostname)) throw new Error("The website redirected to a blocked or unsupported address.");
        continue;
      }
      break;
    }
    if(!response || !response.ok) return res.status(422).json({error:`The website returned HTTP ${response?.status||"error"}. Check that it is public and try again.`});
    const type=response.headers.get("content-type")||"";
    if(!type.includes("text/html") && !type.includes("application/xhtml+xml")) return res.status(422).json({error:"The URL did not return an HTML webpage. Enter a page URL, not an image or document."});
    const reader=response.body?.getReader();
    if(!reader) throw new Error("Could not read the website response.");
    const chunks:Uint8Array[]=[];let size=0;
    while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>1_500_000){await reader.cancel();break;}chunks.push(value);}
    const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length;}
    const html=new TextDecoder().decode(bytes);
    const title=(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]||"").replace(/<[^>]+>/g,"").trim();
    const description=html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["'][^>]*>/i)?.[1]||html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["'][^>]*>/i)?.[1]||"";
    const h1=count(html,/<h1\b[^>]*>/gi), images=[...html.matchAll(/<img\b[^>]*>/gi)].map(x=>x[0]);
    const missingAlt=images.filter(x=>!has(x,/\balt\s*=/i)).length;
    const links=[...html.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>/gi)].map(x=>x[1]);
    const internal=links.filter(x=>x.startsWith("/")||x.startsWith(current.origin)).length;
    const canonical=has(html,/<link\b[^>]*rel=["']canonical["']/i);
    const viewport=has(html,/<meta\b[^>]*name=["']viewport["']/i);
    const lang=has(html,/<html\b[^>]*lang=["'][^"']+["']/i);
    const robots=html.match(/<meta[^>]+name=["']robots["'][^>]+content=["']([^"']+)["']/i)?.[1]||"";
    const checks:Check[]=[
      check("page-title","Unique page title","Add a descriptive HTML title that clearly identifies this page.",!!title&&title.length>=10&&title.length<=60),
      check("meta-description","Meta description","Add a useful meta description, ideally around 120–160 characters.",!!description&&description.length>=70&&description.length<=170),
      check("single-h1","Main heading (H1)","Use one clear H1 heading that describes the page's main topic.",h1===1),
      check("viewport","Mobile viewport","Include a responsive viewport meta tag for mobile browsers.",viewport),
      check("image-alt","Image alternative text",missingAlt===0? "All detected images include alt attributes.":"Add meaningful alt text to images; decorative images should use alt=\"\".",missingAlt===0),
      check("canonical","Canonical URL","Declare a canonical URL to help search engines identify the preferred page.",canonical),
      check("html-language","HTML language","Declare the page language on the html element.",lang),
      check("indexability","Indexability directive","Avoid noindex directives if this page should appear in search results.",!/(^|[,\s])noindex([,\s]|$)/i.test(robots)),
      check("structured-data","Structured data","Add relevant Schema.org JSON-LD where appropriate.",has(html,/<script[^>]+type=["']application\/ld\+json["']/i)),
      check("internal-links","Internal navigation links","Provide crawlable internal links to related pages.",internal>=2),
      check("https","Secure HTTPS","Serve the page securely over HTTPS.",current.protocol==="https:"),
    ];
    const groups=[
      {id:"seo",title:"On-page SEO",ids:["page-title","meta-description","single-h1","canonical"]},
      {id:"content",title:"Content & images",ids:["single-h1","image-alt","internal-links"]},
      {id:"mobile",title:"Mobile readiness",ids:["viewport","html-language","https"]},
      {id:"indexability",title:"Indexability & trust",ids:["indexability","structured-data","canonical","https"]},
    ];
    const categories:Record<string,{title:string;score:number}>={};
    for(const g of groups){const items=checks.filter(c=>g.ids.includes(c.id));categories[g.id]={title:g.title,score:items.reduce((n,c)=>n+c.score,0)/items.length};}
    const audits:Record<string,Check>={};
    for(const c of checks) audits[c.id]=c;
    return res.status(200).json({lighthouseResult:{finalUrl:current.toString(),fetchTime:new Date().toISOString(),categories,audits}});
  } catch(e) {
    return res.status(502).json({error:e instanceof Error?e.message:"The website could not be fetched. Please try again."});
  }
}
