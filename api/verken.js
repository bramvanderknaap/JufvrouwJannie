// Tijdelijk: om bronnen te verkennen vanaf Vercel. Wordt weer verwijderd.
const TOEGESTAAN=["wetten.overheid.nl","zoekservice.overheid.nl","repository.officiele-overheidspublicaties.nl","data.rechtspraak.nl","uitspraken.rechtspraak.nl"];
export default async function handler(req,res){
  try{
    const u=new URL(String(req.query.u||""));
    if(!TOEGESTAAN.includes(u.hostname))return res.status(400).json({fout:"host niet toegestaan"});
    const van=Number(req.query.van||0),n=Math.min(Number(req.query.n||3000),20000);
    const zoek=req.query.zoek?String(req.query.zoek):null;
    const r=await fetch(u,{headers:{"user-agent":"DeJunior/0.1"},redirect:"manual"});
    const t=await r.text();
    let start=van;if(zoek){const i=t.indexOf(zoek);start=i<0?0:Math.max(0,i-200)}
    res.status(200).json({status:r.status,location:r.headers.get("location"),type:r.headers.get("content-type"),lengte:t.length,gevonden:zoek?t.indexOf(zoek):undefined,stuk:t.slice(start,start+n)});
  }catch(e){res.status(500).json({fout:String(e)})}
}
