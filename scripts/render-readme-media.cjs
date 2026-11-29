"use strict";
// Render documentation from the same AFM-backed player used by the workbench.
const fs = require("node:fs"), path = require("node:path"), cp = require("node:child_process");
const crypto = require("node:crypto"), {pathToFileURL} = require("node:url");
const {chromium} = require(process.env.AIRBOAT_SQUARE_PLAYWRIGHT || "playwright");
const root = path.resolve(__dirname, ".."), out = path.join(root, "docs/images");
const python = process.env.AIRBOAT_SQUARE_PYTHON || "python";
const encode = [
  "import base64,io,json,sys",
  "from PIL import Image",
  "frames=[Image.open(io.BytesIO(base64.b64decode(x))).convert('RGB') for x in json.load(sys.stdin)]",
  "frames[0].save(sys.argv[1],save_all=True,append_images=frames[1:],duration=40,loop=0,optimize=True)",
].join("\n");
(async () => {
  fs.mkdirSync(out, {recursive:true});
  const browser = await chromium.launch({executablePath:process.env.AIRBOAT_SQUARE_BROWSER, headless:true});
  try {
    const page = await browser.newPage({viewport:{width:1440,height:1050}, reducedMotion:"reduce"});
    await page.goto(pathToFileURL(path.join(root,"docs/product/expression-square-review.html")).href);
    const media = await page.evaluate(() => {
      const data = AIRBOAT_EXPRESSIONS;
      const canvas = (w,h) => Object.assign(document.createElement("canvas"), {width:w,height:h});
      const rounded = (ctx,x,y,w,h,r) => {ctx.beginPath();ctx.roundRect(x,y,w,h,r);};
      const face = (edition,key,frame) => {
        const profile = data[edition][key], decoder = new AirboatEaf(data.assets[profile.file]);
        return {profile,decoder,frame:decoder.frame(frame)};
      };
      const hero = canvas(1440,870), ctx = hero.getContext("2d");
      ctx.fillStyle="#13121a";ctx.fillRect(0,0,1440,870);
      ctx.fillStyle="#c8ff56";ctx.font="600 15px system-ui";ctx.fillText("FACE EXPRESSION / PARAMETRIC WORKBENCH",52,52);
      ctx.fillStyle="#f8f6ff";ctx.font="700 59px system-ui";ctx.fillText("One character. Two screens.",48,130);
      ctx.fillStyle="#aaa6bb";ctx.font="20px system-ui";ctx.fillText("Full performances, independent micro-motion, a shared idle anchor.",52,175);
      const editions = [
        {id:"square",x:48,title:"MOSAICO",sub:"SQUARE POP / SOFT RECTANGLES",accent:"#c8ff56",stats:"21 performances · 29 semantics · 25 fps"},
        {id:"contour",x:740,title:"DESKBOT",sub:"MICRO-MOTION / CIRCULAR VIEWPORT",accent:"#ff95cf",stats:"27 performances · 29 semantics · 25 fps"},
      ];
      for(const edition of editions){
        const x=edition.x;
        ctx.fillStyle="#211f2b";rounded(ctx,x,216,652,602,30);ctx.fill();
        ctx.fillStyle=edition.accent;ctx.font="700 24px system-ui";ctx.fillText(edition.title,x+30,260);
        ctx.fillStyle="#aaa6bb";ctx.font="12px system-ui";ctx.fillText(edition.sub,x+30,286);
        const source=face(edition.id,"idle",0).frame;
        const cx=x+326,cy=482;
        ctx.save();ctx.beginPath();
        if(edition.id==="square")ctx.roundRect(cx-180,cy-180,360,360,42);
        else ctx.arc(cx,cy,180,0,Math.PI*2);
        ctx.clip();ctx.drawImage(source,cx-180,cy-180,360,360);ctx.restore();
        const samples=["happy","confused","tried"];
        for(const [index,key] of samples.entries()){
          const p=data[edition.id][key],d=new AirboatEaf(data.assets[p.file]);
          const image=d.frame(p.range[0]+Math.round((p.range[1]-p.range[0])*.38));
          const fx=x+180+index*108;
          ctx.save();rounded(ctx,fx-42,684,84,84,edition.id==="square"?12:42);ctx.clip();
          ctx.drawImage(image,fx-42,684,84,84);ctx.restore();
        }
        ctx.fillStyle="#c5c0d0";ctx.font="14px system-ui";ctx.fillText(edition.stats,x+30,795);
      }
      const strips={};
      for(const edition of editions){
        const keys=["happy","look_around","tried"],labels=["JOY / REBOUND","CURIOUS / GAZE FIRST","TIRED / HEAVY EYELIDS"];
        const decoders=keys.map(key=>face(edition.id,key,0).decoder);
        const frames=[],strip=canvas(744,286),c=strip.getContext("2d");
        const length=Math.max(...decoders.map(d=>d.asset.frames))+12;
        for(let frame=0;frame<length;frame++){
          c.fillStyle="#13121a";c.fillRect(0,0,744,286);
          for(const [i,decoder] of decoders.entries()){
            c.save();c.beginPath();
            if(edition.id==="square")c.roundRect(i*248+6,6,236,236,25);
            else c.arc(i*248+124,124,118,0,Math.PI*2);
            c.clip();c.drawImage(decoder.frame(Math.min(frame,decoder.asset.frames-1)),i*248+6,6,236,236);c.restore();
            c.fillStyle=edition.accent;c.font="600 11px system-ui";c.fillText(labels[i],i*248+10,267);
          }
          frames.push(strip.toDataURL().split(",")[1]);
        }
        strips[edition.id]=frames;
      }
      return {hero:hero.toDataURL().split(",")[1],strips};
    });
    fs.writeFileSync(path.join(out,"expression-editions.png"),Buffer.from(media.hero,"base64"));
    for(const [edition,frames] of Object.entries(media.strips))cp.execFileSync(python,["-X","utf8","-c",encode,path.join(out,edition+"-motion.gif")],{input:JSON.stringify(frames),maxBuffer:64*1024*1024});
    await page.goto(pathToFileURL(path.join(root,"docs/product/expression-workbench.html")).href+"?square=funny#expressions");
    await page.waitForSelector("#compare[open]");
    await page.locator("#compare-time").fill("1800");await page.locator("#compare-time").dispatchEvent("input");
    await page.locator("#compare-close").click();
    await page.locator("#fit").click();
    await page.screenshot({path:path.join(out,"expression-workbench.png"),fullPage:true});
    const files=["expression-editions.png","square-motion.gif","contour-motion.gif","expression-workbench.png"];
    const packs=["square-pop","contour-review"].map(name=>{
      const directory=path.join(root,"assets",name),manifest=JSON.parse(fs.readFileSync(path.join(directory,"manifest.json")));
      const binary=fs.readFileSync(path.join(directory,manifest.binary));
      const hash=crypto.createHash("sha256").update(binary).digest("hex");
      if(hash!==manifest.binary_sha256)throw Error("Pack hash mismatch: "+name);
      return {directory:"assets/"+name,binary_sha256:hash,performances:Object.keys(manifest.clips).length,semantics:Object.keys(manifest.clips).length+Object.keys(manifest.aliases).length};
    });
    fs.writeFileSync(path.join(out,"expression-editions.json"),JSON.stringify({source:"AFM-backed browser player",fps:25,packs,files:files.map(file=>{const b=fs.readFileSync(path.join(out,file));return {file,bytes:b.length,sha256:crypto.createHash("sha256").update(b).digest("hex")};})},null,2)+"\n");
    console.log(JSON.stringify({result:"rendered",packs,files}));
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
