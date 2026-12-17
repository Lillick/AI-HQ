const {send}=require("./_lib/owner");
module.exports=async function handler(req,res){
 if(req.method!=="GET"){res.setHeader("Allow","GET");return send(res,405,{error:"Method not allowed."});}
 const configured=Boolean(process.env.SUPABASE_URL&&process.env.SUPABASE_ANON_KEY);
 return send(res,200,{service:"ai-hq-api",status:configured?"configured":"not-configured",storage:configured?"connected":"not-connected",auth:"supabase-user-token-plus-owner-allowlist",aiRuntime:"not-configured",note:"Configuration presence only; no secrets or user data exposed."});
};
