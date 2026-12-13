const puppeteer=require('puppeteer-core');
const fs=require('fs');
const FPS=30, DUR=16.5;
const TOTAL=Math.round(FPS*DUR);
const START=parseInt(process.argv[2]||'0',10);
const END=Math.min(TOTAL,parseInt(process.argv[3]||String(TOTAL),10));
(async()=>{
  const browser=await puppeteer.launch({
    executablePath:'/usr/bin/chromium', headless:'new', protocolTimeout:120000,
    args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--single-process','--no-zygote','--hide-scrollbars']
  });
  const page=await browser.newPage();
  await page.setViewport({width:1080,height:1920,deviceScaleFactor:1});
  await page.goto('file:///work/repo/index.html?capture=1',{waitUntil:'load'});
  await page.evaluate(()=>{
    document.getElementById('bg').style.display='none';
    document.getElementById('ring1').style.display='none';
    document.getElementById('ring2').style.display='none';
    const im=document.createElement('img');
    im.src='file:///work/repo/bg.png';
    im.style.cssText='position:absolute;inset:0;width:1080px;height:1920px;z-index:0';
    document.getElementById('stage').prepend(im);
    return new Promise(r=>{im.complete?r():im.onload=r;});
  });
  const dir='/work/repo/frames';
  fs.mkdirSync(dir,{recursive:true});
  for(let i=START;i<END;i++){
    await page.evaluate(tt=>window.renderAt(tt),i/FPS);
    await page.screenshot({path:`${dir}/f${String(i).padStart(5,'0')}.png`,type:'png',optimizeForSpeed:true});
    if(i%50===0) console.log('frame',i);
  }
  await browser.close();
  console.log('DONE',START,END);
})().catch(e=>{console.error('ERR',e.message);process.exit(1)});
