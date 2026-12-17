const {send}=require("./_lib/owner");
module.exports=async function handler(req,res){
 if(req.method!=="GET"){res.setHeader("Allow","GET");return send(res,405,{error:"Method not allowed."});}
 const storage=Boolean(process.env.SUPABASE_URL&&process.env.SUPABASE_ANON_KEY);
 const owner=Boolean(process.env.AI_HQ_OWNER_USER_ID);
 const model=Boolean(process.env.OPENAI_API_KEY);
 return send(res,200,{
  service:"ai-hq-api",
  status:storage&&owner?"configured":"not-configured",
  storage:storage?"connected":"not-connected",
  ownerGuard:owner?"configured":"missing",
  auth:"supabase-session-plus-owner-allowlist-plus-row-level-security",
  aiRuntime:model&&owner?"configured-manual-one-job-at-a-time":"not-configured",
  execution:"manual-owner-trigger-only",
  externalActions:"disabled",
  note:"Configuration presence only; no secrets or user data exposed."
 });
};
