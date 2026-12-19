const {send,authorize,db}=require("./_lib/owner");

const GUIDES = {
  COO: ["Mål och prioritet","Nästa konkreta steg","Beroenden","Klart när","Risker"],
  Research: ["Sökfrågor att använda manuellt","Källor som ska kontrolleras","Bevis som krävs för att kvalificera ett företag","Dubblettkontroll","Status: ej undersökt ännu"],
  Analysis: ["URL och datum för granskning","Observerat problem","Källa/skärmbild","Möjlig påverkan på kunden","Rekommendation","Verifieringsstatus"],
  Sales: ["Personlig öppning","Verifierad observation: [fyll i]","Möjlig kundnytta","Förslag på lågtröskel nästa steg","Utkast – ska granskas före eventuell kontakt"],
  Web: ["Syfte och målgrupp","Föreslagen sidstruktur","Innehåll och funktioner","Mobil och tillgänglighet","Avgränsningar","Kvalitetskontroll före leverans"],
  Marketing: ["Vecka 1: innehållsidéer","Vecka 2: innehållsidéer","Bevis/underlag som behövs","Utkast som kan granskas","Publicering kräver ägarbeslut"],
  Finance: ["Försäljningspris: ange eget antagande","Arbetstid: uppskatta timmar","Direkta kostnader: fyll i faktiska belopp","Riskreserv","Täckningsbidrag före skatt och fasta kostnader"],
  QA: ["Fakta och påståenden","GDPR och personuppgifter","Mobil och tillgänglighet","Länkar och formulär","Säkerhet och behörigheter","Ägarens slutgodkännande"]
};

module.exports = async function handler(req,res) {
  if (req.method !== "POST") { res.setHeader("Allow","POST"); return send(res,405,{error:"Method not allowed."}); }
  const ctx=await authorize(req,res); if(!ctx)return;
  let job;
  try {
    const queued=await db(ctx,"ai_hq_jobs","GET","select=*&owner_id=eq."+ctx.userId+"&status=eq.queued&order=scheduled_at.asc&limit=1");
    job=queued&&queued[0];
    if(!job)return send(res,200,{ok:true,empty:true,message:"Det finns inga köade jobb."});
    const role=String(job.agent_role||"");
    const guide=GUIDES[role];
    if(!guide)return send(res,422,{error:"Agentrollen stöds inte i gratisläget."});
    const claimed=await db(ctx,"ai_hq_jobs","PATCH","id=eq."+job.id+"&owner_id=eq."+ctx.userId+"&status=eq.queued&select=*",{status:"running",started_at:new Date().toISOString(),attempts:(Number(job.attempts)||0)+1,error_summary:null});
    if(!claimed||!claimed.length)return send(res,409,{error:"Jobbet hann ändras. Uppdatera listan."});
    const text="GRATIS ARBETSUNDERLAG – INTE AI-GENERERAT\n\nDetta är en regelbaserad mall som skapats lokalt. Ingen OpenAI-förfrågan har gjorts. Fyll i och granska underlaget manuellt.\n\nUppgift: "+String(job.task_name||"").slice(0,240)+"\nRoll: "+role+"\n\n"+guide.map((item,i)=>(i+1)+". "+item+"\n   [Fyll i / granska]").join("\n")+"\n\nInga företag eller kundfakta har undersökts. Inga kontakter har skickats och inget har publicerats.";
    const saved=await db(ctx,"ai_hq_jobs","PATCH","id=eq."+job.id+"&owner_id=eq."+ctx.userId+"&select=*",{status:"needs_approval",output:{text,mode:"free_template",ai_generated:false,review_required:true,generated_at:new Date().toISOString()},finished_at:new Date().toISOString(),error_summary:null});
    try { await db(ctx,"ai_hq_activity","POST","select=*",{owner_id:ctx.userId,actor:role,event_type:"free_work_template_created",summary:"Gratis arbetsmall skapad: "+String(job.task_name||"").slice(0,160),metadata:{job_id:job.id,role,mode:"free_template"}}); } catch {}
    return send(res,200,{ok:true,job:saved&&saved[0]||null,message:"Gratis arbetsmall skapad. Ingen API-kostnad."});
  } catch(error) {
    if(job?.id){try{await db(ctx,"ai_hq_jobs","PATCH","id=eq."+job.id+"&owner_id=eq."+ctx.userId,{status:"failed",finished_at:new Date().toISOString(),error_summary:"Fel när gratis arbetsmall skulle skapas."});}catch{}}
    return send(res,500,{error:"Kunde inte skapa gratis arbetsmall. Försök igen."});
  }
};
