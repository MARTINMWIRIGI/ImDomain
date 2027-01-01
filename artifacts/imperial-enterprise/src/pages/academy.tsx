import { SEOHead } from "@/components/SEOHead";
import { Link } from "wouter";
import { ArrowRight, BookOpen, BrainCircuit, BriefcaseBusiness, CheckCircle2, Globe, Laptop, Sparkles } from "lucide-react";

const courses = [
  { title: "AI for Entrepreneurs and SMEs", description: "Explore practical ways to apply AI in small businesses, operations and decision-making." },
  { title: "AI for Productivity and Professional Work", description: "Build practical AI-assisted workflows for everyday professional tasks." },
  { title: "AI Skills for Everyday Life, Work & Business", description: "Develop useful AI skills for personal, workplace and business contexts." },
  { title: "AI-Powered Digital Marketing for Small Businesses", description: "Learn how AI can support content, campaigns and digital marketing workflows." },
  { title: "Build Websites with AI: From Idea to Launch", description: "Learn a practical path from a website idea to an online launch using AI tools." },
  { title: "ChatGPT Mastery for Kenyan Small Business Owners", description: "Use ChatGPT more effectively for business communication, planning and daily work." },
  { title: "Prompt Engineering Masterclass", description: "Learn to write clearer prompts and guide AI tools toward more useful results." },
];

export default function Academy() {
  const academyUrl = "https://academy.imperialenterprise.co.ke";
  const programmesUrl = academyUrl + "/programmes";
  return <>
    <SEOHead
      title="Imperial Enterprise Academy | Practical AI & Digital Skills Courses in Kenya"
      description="Explore Imperial Enterprise Academy by Imperial Enterprise Kenya: practical self-paced online courses in AI, ChatGPT, digital marketing, website building and prompt engineering."
      keywords="Imperial Enterprise Academy, online courses Kenya, AI courses Kenya, ChatGPT course Kenya, digital skills training Kenya, AI for small business, digital marketing course Kenya, prompt engineering course"
      canonicalPath="/academy"
      schema={{
        "@context": "https://schema.org",
        "@type": "EducationalOrganization",
        "@id": "https://academy.imperialenterprise.co.ke/#organization",
        "name": "Imperial Enterprise Academy",
        "url": academyUrl,
        "parentOrganization": { "@id": "https://imperialenterprise.co.ke/#organization" },
        "description": "An online learning division of Imperial Enterprise Kenya offering practical self-paced courses in AI and digital skills."
      }}
    />
    <main className="bg-white">
      <section className="bg-secondary text-white py-20 md:py-28">
        <div className="container mx-auto px-6 max-w-6xl">
          <p className="text-primary text-xs font-black uppercase tracking-[0.2em] mb-5">A learning division of Imperial Enterprise Kenya</p>
          <h1 className="text-4xl md:text-6xl font-black leading-tight max-w-4xl">Build practical AI and digital skills for the work ahead.</h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl mt-6 leading-relaxed">Imperial Enterprise Academy helps learners, entrepreneurs and working professionals build useful skills in artificial intelligence, ChatGPT, digital marketing, website creation and prompt engineering through self-paced online learning.</p>
          <div className="flex flex-col sm:flex-row gap-4 mt-9">
            <a href={programmesUrl} className="inline-flex justify-center items-center gap-2 bg-primary text-white px-7 py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors">Explore all programmes <ArrowRight size={18}/></a>
            <a href={academyUrl} className="inline-flex justify-center items-center gap-2 border border-white/30 text-white px-7 py-4 rounded-xl font-bold hover:bg-white/10 transition-colors">Visit the Academy <Globe size={18}/></a>
          </div>
          <p className="text-xs text-blue-200 mt-5">Online learning · Self-paced courses · Learn from anywhere</p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="max-w-3xl mb-12">
            <p className="text-primary text-xs font-black uppercase tracking-widest mb-3">Explore the curriculum</p>
            <h2 className="text-3xl md:text-4xl font-black text-secondary">Courses designed around practical digital capabilities</h2>
            <p className="text-gray-600 mt-4 leading-relaxed">Choose a learning path that matches your goals. The Academy brings together AI literacy, business productivity and hands-on digital skills in one online learning destination.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {courses.map((course, index) => <article key={course.title} className="border border-gray-200 rounded-2xl p-6 hover:border-primary/50 hover:shadow-lg transition-all">
              <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-5">
                {index === 0 ? <BriefcaseBusiness size={22}/> : index === 1 ? <Sparkles size={22}/> : index === 2 ? <BrainCircuit size={22}/> : index === 3 ? <Globe size={22}/> : index === 4 ? <Laptop size={22}/> : <BookOpen size={22}/>}
              </div>
              <h3 className="text-lg font-black text-secondary leading-snug">{course.title}</h3>
              <p className="text-sm text-gray-600 mt-3 leading-relaxed">{course.description}</p>
            </article>)}
          </div>
          <div className="text-center mt-10">
            <a href={programmesUrl} className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors">View course details and enrolment <ArrowRight size={18}/></a>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 md:py-20">
        <div className="container mx-auto px-6 max-w-6xl grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-primary text-xs font-black uppercase tracking-widest mb-3">Part of Imperial Enterprise Kenya</p>
            <h2 className="text-3xl md:text-4xl font-black text-secondary">Technology, digital growth and learning — connected.</h2>
            <p className="text-gray-600 mt-5 leading-relaxed">Imperial Enterprise works with businesses on technology solutions, digital transformation and online visibility. The Academy extends that mission by helping individuals and teams develop practical skills to participate confidently in a changing digital economy.</p>
            <Link href="/services" className="inline-flex items-center gap-2 text-primary font-bold mt-6 hover:underline">Explore business technology and digital growth services <ArrowRight size={17}/></Link>
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
            <h3 className="text-xl font-black text-secondary mb-6">Who can benefit?</h3>
            <ul className="space-y-4">
              {["Entrepreneurs and small-business owners", "Students and lifelong learners", "Professionals building workplace productivity", "Marketing teams and independent creators", "People exploring AI and digital tools"].map(item => <li key={item} className="flex items-start gap-3 text-gray-700"><CheckCircle2 className="text-primary shrink-0 mt-0.5" size={19}/><span>{item}</span></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-black text-secondary">Start learning with Imperial Enterprise Academy</h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">Visit the Academy to review the current programmes, course information and enrolment options.</p>
          <a href={academyUrl} className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-xl font-bold mt-8 hover:bg-blue-700 transition-colors">Go to academy.imperialenterprise.co.ke <ArrowRight size={18}/></a>
        </div>
      </section>
    </main>
  </>;
}
