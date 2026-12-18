const puppeteer = require("puppeteer");
(async () => {
  const b = await puppeteer.launch({args:["--no-sandbox"]});
  const p = await b.newPage();
  await p.setViewport({width:1440,height:900});
  await p.goto("file://"+process.cwd()+"/dist/index.html",{waitUntil:"networkidle0",timeout:90000});
  await new Promise(r=>setTimeout(r,1000));
  for (const [sel,name] of [["#contact","s_contact"],["#journey","s_journey"]]) {
    await p.evaluate((s)=>document.querySelector(s).scrollIntoView({block:"start"}), sel);
    await new Promise(r=>setTimeout(r,1500));
    await p.screenshot({path:`/tmp/${name}.png`});
  }
  await b.close();
})();
