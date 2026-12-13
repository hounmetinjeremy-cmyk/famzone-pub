const puppeteer=require('puppeteer-core');
const fs=require('fs');
(async()=>{
 const b=await puppeteer.launch({executablePath:'/usr/bin/chromium',headless:'new',protocolTimeout:120000,
   args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--single-process','--no-zygote']});
 const p=await b.newPage();
 await p.setViewport({width:1080,height:1920,deviceScaleFactor:1});
 await p.goto('file:///work/famzone.html?capture=1',{waitUntil:'load'});
 await p.evaluate(()=>{
   document.querySelectorAll('.scene').forEach(e=>e.style.display='none');document.getElementById('ring1').style.display='none';document.getElementById('ring2').style.display='none';
   window.renderAt(0);
 });
 await new Promise(r=>setTimeout(r,300));
 await p.screenshot({path:'/work/bg.png',type:'png'});
 await b.close();
 console.log('bg ok',fs.statSync('/work/bg.png').size);
})();
