// Moves flat files like app__page.tsx into app/page.tsx (lets you upload everything at once from a phone)
const fs=require("fs"),path=require("path");
for(const f of fs.readdirSync(".")){
  if(!f.includes("__")) continue;
  const dest=f.split("__").join("/");
  fs.mkdirSync(path.dirname(dest),{recursive:true});
  fs.copyFileSync(f,dest);
}
