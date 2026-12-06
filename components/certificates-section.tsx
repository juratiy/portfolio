"use client";

import {useState} from "react";
import {ArrowUpRight,Download,FileText,Maximize2,ShieldCheck,X} from "lucide-react";
import PortfolioModal from "@/components/portfolio-modal";

type Certificate = {
  id:string;
  image:{url:string};
  kind:string;
  title:string;
  issuer:string;
  result:string;
  resultLabel:string;
  description:string;
  facts:{label:string;value:string}[];
  date:string;
  dateLabel:string;
  filename:string;
};

export default function CertificatesSection({lang}:{lang:string}){
  const uz=lang==="uz",t=(en:string,uzbek:string)=>uz?uzbek:en;
  const [selected,setSelected]=useState<string|null>(null);
  const documents:Certificate[]=[
    {
      id:"english-b2",image:{url:"/assets/certificates/english-b2.svg"},
      kind:t("LANGUAGE PROFICIENCY","TIL BILISH DARAJASI"),
      title:t("English Language · B2","Ingliz tili · B2"),
      issuer:t("Agency for Assessment of Knowledge and Competences","Bilim va malakalarni baholash agentligi"),
      result:"B2",resultLabel:t("Proficiency level","Til bilish darajasi"),
      description:t("English gives me access to ideas, people, and opportunities beyond my own borders. Earning this B2 certificate is a meaningful step toward studying internationally—and toward the future I’m working for in aviation. I see it as a foundation to keep building on, not a finish line.","Ingliz tili menga o‘z muhitimdan tashqaridagi g‘oyalar, insonlar va imkoniyatlarga yo‘l ochadi. B2 sertifikati xalqaro ta’lim va aviatsiyadagi kelajak maqsadlarim sari muhim qadam bo‘ldi. Men buni yakuniy manzil emas, yanada rivojlantirishim kerak bo‘lgan poydevor deb bilaman."),
      facts:[{label:t("Overall score","Umumiy ball"),value:"54"},{label:t("Listening · Reading","Tinglash · O‘qish"),value:"62 · 62"},{label:t("Writing · Speaking","Yozish · Gapirish"),value:"45 · 45"},{label:t("Valid until","Amal qilish muddati"),value:"26 Nov 2028"}],
      date:"2026-11-27",dateLabel:t("Issued","Berilgan sana"),filename:"Juratbek-English-B2-preview.svg"
    },
    {
      id:"sat-1130",image:{url:"/assets/certificates/sat-1130.svg"},
      kind:t("STANDARDIZED TEST","XALQARO IMTIHON"),
      title:"SAT · College Board",
      issuer:"College Board",
      result:"1130",resultLabel:t("Total SAT score","Umumiy SAT bali"),
      description:t("The SAT gave me a clear way to measure where I am and what I need to work on next. Mathematics is currently my strongest section, with 700 points. I’m proud of that progress, while staying realistic about the work still ahead—especially in Reading and Writing.","SAT menga hozirgi darajamni va keyingi rivojlanish nuqtalarimni aniqroq ko‘rishga yordam berdi. Hozircha matematika eng kuchli yo‘nalishim — 700 ball. Bu natijadan mamnunman, shu bilan birga Reading and Writing bo‘yicha ham oldinda ish ko‘pligini bilaman."),
      facts:[{label:t("Math","Matematika"),value:"700"},{label:t("Reading & Writing","O‘qish va yozish"),value:"430"},{label:t("Test date","Imtihon sanasi"),value:"7 Nov 2026"},{label:t("Score percentile","Percentil"),value:"66th"}],
      date:"2026-11-07",dateLabel:t("Test date","Imtihon sanasi"),filename:"Juratbek-SAT-1130-preview.svg"
    },
    {
      id:"ai-100",image:{url:"/assets/certificates/artificial-intelligence.svg"},
      kind:t("TECHNOLOGY & INNOVATION","TEXNOLOGIYA VA INNOVATSIYA"),
      title:t("Using Artificial Intelligence","Sun’iy intellektdan foydalanish"),
      issuer:"IT STUDY · Lifelong Learning",
      result:"100/100",resultLabel:t("Course score","Kurs natijasi"),
      description:t("I’m interested in how new tools can turn curiosity into something useful. This course gave me another reason to explore artificial intelligence thoughtfully—not as a shortcut, but as a technology to understand, question, and apply responsibly. I’m especially curious about how it may shape learning, design, and aviation.","Yangi texnologiyalar qiziqishni foydali natijaga aylantirishiga qiziqaman. Bu kurs sun’iy intellektni shunchaki oson yo‘l emas, balki tushunish, savol berish va mas’uliyat bilan qo‘llash kerak bo‘lgan texnologiya sifatida o‘rganishga undadi. Ayniqsa, uning ta’lim, dizayn va aviatsiyaga ta’siri meni qiziqtiradi."),
      facts:[{label:t("Final score","Yakuniy ball"),value:"100/100"},{label:t("Completed","Tugatilgan sana"),value:"20 Oct 2026"},{label:t("Provider","Platforma"),value:"IT STUDY"},{label:t("Awarding body","Beruvchi tashkilot"),value:"DEDC"}],
      date:"2026-10-20",dateLabel:t("Completed","Tugatilgan sana"),filename:"Juratbek-AI-course-preview.svg"
    }
  ];
  const active=documents.find(document=>document.id===selected);
  const formatDate=(value:string)=>new Intl.DateTimeFormat(uz?"uz-UZ":"en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(value+"T12:00:00Z"));
  const facts=(document:Certificate)=><dl className="certificate-facts">{document.facts.map(fact=><div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>;
  return <>
    <section className="certificates-section section-shell" id="certificates" aria-labelledby="certificates-title">
      <div className="section-heading certificates-heading"><div><span className="eyebrow">09 / {t("LEARNING, DOCUMENTED","BILIMIMNING HUJJATDAGI AKSI")}</span><h2 id="certificates-title">{t("Certificates.","Sertifikatlarim.")}<br/><em>{t("Steps toward the horizon.","Ufqlar sari qadamlar.")}</em></h2></div><p>{t("Each result marks a point in a longer process: learning, testing myself, and staying curious about what comes next.","Har bir natija uzoqroq jarayonning bir nuqtasi: o‘rganish, o‘zimni sinash va keyingi imkoniyatlarga qiziqish bilan qarash.")}</p></div>
      <div className="certificates-grid">{documents.map((document,index)=><article className="certificate-card" key={document.id}>
        <button className="certificate-preview" onClick={()=>setSelected(document.id)} aria-label={`${t("Open certificate details","Sertifikat tafsilotlarini ochish")}: ${document.title}`}><img src={document.image.url} alt={document.title+" — "+t("portfolio-designed preview","portfolio uchun tayyorlangan ko‘rinish")} loading="lazy" decoding="async" width="1200" height="760"/><span className="certificate-preview-number">0{index+1} / {t("ACHIEVEMENT","YUTUQ")}</span><span className="certificate-expand" aria-hidden="true"><Maximize2 size={19}/></span></button>
        <div className="certificate-card-body"><span className="eyebrow"><FileText size={12}/>{document.kind}</span><h3>{document.title}</h3><p className="certificate-issuer">{document.issuer}</p><div className="certificate-result"><strong>{document.result}</strong><span>{document.resultLabel}</span></div>{facts(document)}<p className="certificate-description">{document.description}</p><div className="certificate-card-footer"><time dateTime={document.date}>{formatDate(document.date)}</time><button className="text-link" onClick={()=>setSelected(document.id)}>{t("Read my reflection","Izohni o‘qish")}<ArrowUpRight size={16}/></button></div></div>
      </article>)}</div>
      <p className="certificates-note"><ShieldCheck size={16}/>{t("These are portfolio-designed summary previews, not scans of the original documents. Personal reference numbers and QR codes are not displayed.","Bular asl hujjatlarning skani emas, portfolio uchun tayyorlangan qisqa ko‘rinishlardir. Shaxsiy raqamlar va QR kodlar ko‘rsatilmagan.")}</p>
    </section>
    {active&&<PortfolioModal labelId="certificate-viewer-title" onClose={()=>setSelected(null)} wide><div className="certificate-viewer"><div className="certificate-viewer-top"><span className="eyebrow">{active.kind}</span><button className="icon-button" onClick={()=>setSelected(null)} aria-label={t("Close details","Tafsilotlarni yopish")}><X size={21}/></button></div><div className="certificate-document-image"><img src={active.image.url} alt={active.title}/></div><div className="certificate-viewer-details"><div><h3 id="certificate-viewer-title">{active.title}</h3><p>{active.issuer}</p><p><strong>{active.result}</strong> · {active.resultLabel}</p>{facts(active)}<p>{active.dateLabel}: <time dateTime={active.date}>{formatDate(active.date)}</time></p><p>{active.description}</p></div><div className="certificate-document-links"><a className="button button-dark" href={active.image.url} download={active.filename}><Download size={16}/>{t("Download preview","Ko‘rinishni yuklab olish")}</a><p><ShieldCheck size={13}/>{t("A designed summary preview; original document details are kept private.","Portfolio uchun tayyorlangan qisqa ko‘rinish; asl hujjat tafsilotlari maxfiy saqlanadi.")}</p></div></div></div></PortfolioModal>}
  </>;
}
