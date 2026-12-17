const fs=require("fs"),path=require("path");
for(const f of fs.readdirSync(".")){
  if(!f.includes("__")) continue;
  const dest=f.split("__").join("/");
  fs.mkdirSync(path.dirname(dest),{recursive:true});
  fs.copyFileSync(f,dest);
  if(process.env.VERCEL) fs.unlinkSync(f);
}
