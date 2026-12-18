const puppeteer = require("puppeteer");
(async () => {
  const b = await puppeteer.launch({args:["--no-sandbox"]});
  const p = await b.newPage();
  await p.setViewport({width:1440,height:900});
  await p.goto("file://"+process.cwd()+"/dist/index.html",{waitUntil:"networkidle0",timeout:90000});
  await new Promise(r=>setTimeout(r,1500));
  const h = await p.$("header");
  await h.screenshot({path:"/tmp/hdr.png"});
  // also check what element is at the logo point
  const el = await p.evaluate(()=>{
    const e=document.elementFromPoint(130,40);
    return e ? e.tagName+"."+e.className : "none";
  });
  console.log("element at 130,40:", el);
  await b.close();
})();
