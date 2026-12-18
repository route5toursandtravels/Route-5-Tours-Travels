const puppeteer = require("puppeteer");
(async () => {
  const b = await puppeteer.launch({args:["--no-sandbox"]});
  const p = await b.newPage();
  await p.setViewport({width:1440,height:900});
  await p.goto("file://"+process.cwd()+"/dist/index.html",{waitUntil:"networkidle0",timeout:90000});
  await new Promise(r=>setTimeout(r,1500));
  const info = await p.evaluate(()=>{
    const h=document.querySelector("header");
    const r=h.getBoundingClientRect();
    const cs=getComputedStyle(h);
    return {rect:{x:r.x,y:r.y,w:r.width,h:r.height}, z:cs.zIndex, pos:cs.position, vis:cs.visibility, op:cs.opacity, cls:h.className, scrollY:window.scrollY};
  });
  console.log(JSON.stringify(info,null,1));
  await p.screenshot({path:"/tmp/top.png"});
  await b.close();
})();
