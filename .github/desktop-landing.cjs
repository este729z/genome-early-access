const {chromium} = require('playwright-core');
const assert = require('node:assert/strict');
const expected=[
  [
    "https://github.com/este729z/genome-early-access/releases/download/early-access-macos-arm64-2/GENOME-macOS-AppleSilicon.dmg",
    "6257f4e0ef4393009a9ffe08819c2d5c40452b684507550de356650f10f1b247"
  ],
  [
    "https://github.com/este729z/genome-early-access/releases/download/early-access-windows-x64-2/GENOME-Windows-x64.exe",
    "e9ff661eb60d1da1f0132ae9988d111c267ce51edf9772430eb17ade89d68d20"
  ],
  [
    "https://github.com/este729z/genome-early-access/releases/download/early-access-windows-arm64-2/GENOME-Windows-ARM64.exe",
    "d250ba0f2e62450fce2ab6cbcd21aeb317aa4c621ce5eb590064f3c9927e118e"
  ]
];
const repo='https://github.com/este729z/genome-early-access';
const site='https://este729z.github.io/genome-early-access/';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME});
 try {
  const page=await browser.newPage({serviceWorkers:'block'});
  page.setDefaultTimeout(15000);
  const navigate=async url=>{
    const res=await page.goto(url,{waitUntil:'domcontentloaded'});
    if (res) assert.equal(res.status(),200,url);
  };
  await navigate(repo);
  await page.locator('a[href="'+site+'#home"]').filter({hasText:'Try sample data'}).first().waitFor({state:'attached'});
  for (const [url] of expected) assert(await page.locator('a[href="'+url+'"]').count(),url);
  console.log('Verified anonymous GitHub README, sample data and all 3 download links');
  await navigate(site+'#home');
  await page.locator('main').waitFor();
  assert.match(await page.locator('main').innerText(),/storage|department|northstar/i);
  console.log('Verified sample dashboard');
  for(const width of [1360,390]){
    await page.setViewportSize({width,height:800});
    await navigate(site+'#download');
    const cards=page.locator('#cxPage .dlBuild');
    await cards.first().waitFor({state:'attached'});
    for(const [url,sha] of expected) {
      const card=cards.filter({has:page.locator('a.dlGet[href="'+url+'"]')});
      assert.equal(await card.count(),1,url);
      assert.equal(await card.locator('code').textContent(),sha);
    }
    assert.equal(await cards.locator('a.dlGet[href$=".deb"]').count(),2);
    console.log('Verified three release digests, Linux links and the live download page at',width);
  }
 } finally { await browser.close() }
})().catch(e=>{console.error(e);process.exitCode=1});