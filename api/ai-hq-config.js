module.exports = async function handler(req,res){
  if(req.method!=="GET"){res.setHeader("Allow","GET");res.statusCode=405;return res.end();}
  const url=process.env.SUPABASE_URL||"";
  const anon=process.env.SUPABASE_ANON_KEY||"";
  res.setHeader("Content-Type","application/json; charset=utf-8");
  res.setHeader("Cache-Control","no-store");
  res.statusCode=200;
  res.end(JSON.stringify({url:url||null,anonKey:anon||null,ready:Boolean(url&&anon)}));
};
