const puppeteer = require("puppeteer");
(async () => {
  const b = await puppeteer.launch({args:["--no-sandbox"]});
  const p = await b.newPage();
  await p.setViewport({width:1440,height:900});
  await p.goto("file://"+process.cwd()+"/dist/index.html",{waitUntil:"networkidle0",timeout:90000});
  await new Promise(r=>setTimeout(r,1200));
  const overflow = await p.evaluate(()=>({
    sw: document.documentElement.scrollWidth, iw: window.innerWidth,
    sh: document.body.scrollHeight
  }));
  console.log("desktop", JSON.stringify(overflow));
  for (const [sel,name] of [["#contact","s_contact"],["#journey","s_journey"]]) {
    const el = await p.$(sel);
    await el.screenshot({path:`/tmp/${name}.png`});
  }
  const f = await p.$("footer");
  await f.screenshot({path:"/tmp/s_footer.png"});
  await p.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));
  await new Promise(r=>setTimeout(r,800));
  await p.screenshot({path:"/tmp/s_end.png"});

  await p.setViewport({width:390,height:844});
  await p.goto("file://"+process.cwd()+"/dist/index.html",{waitUntil:"networkidle0",timeout:90000});
  await new Promise(r=>setTimeout(r,1000));
  const ov2 = await p.evaluate(()=>({sw: document.documentElement.scrollWidth, iw: window.innerWidth}));
  console.log("mobile", JSON.stringify(ov2));
  await p.click('button[aria-label="Toggle menu"]');
  await new Promise(r=>setTimeout(r,500));
  await p.screenshot({path:"/tmp/s_menu.png"});
  await b.close();
})();
