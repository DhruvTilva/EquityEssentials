/* Turns Google ads on or off for the whole site:

     node tools/ads.js pub-1234567890123456 1111111111 2222222222 3333333333
     node tools/ads.js off

   The numbers are the AdSense account and three ad units: under a calculator, inside a guide, and at the end of a guide.
   It also changes the privacy policy, because the site then uses cookies, and writes ads.txt. Use it only on the site's own domain:
   Google looks for ads.txt at the start of the address. */
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const DIR = path.join(__dirname, '..'), at = (f) => path.join(DIR, f);

// Guides for people in trouble, and guides about fraud, never have ads. The groups “debt” and “safe” are left out as well.
const QUIET = /^(debt-funds|shares-after-death|stolen-vehicle|money-and-divorce|money-after-death|pay-debt-or-save|cannot-.+|unpaid-wages|medical-debt|divorce-money|when-someone-dies|someone-died|crisis-fund|behind-on-rent|eviction-notice|funeral-costs?|pay-for-funeral|job-lost-mortgage|money-abuse|centrelink-debt|super-death-nomination|super-behind|lost-money-to-fraud|loan-settlement|loan-guarantor|loan-rejected|cheque-bounce|insurance-claim-rejected|lost-your-job|credit-card-minimum-due)$/;
const quiet = (t) => ['debt', 'safe'].includes(t.g.id) || QUIET.test(t.id) || /scam|fraud|fake/.test(t.id);

// What the privacy policy says: [without ads, with ads].
const TEXT = [
  ['We never sell it, because we never receive it.</p>', 'We never receive it. The website shows ads from Google, and Google uses cookies for them.</p>'],
  ['<h2>Cookies and tracking</h2>\n<p>This website sets no cookies, shows no ads and does not track visitors.</p>', `<h2 id="ads">Ads and cookies</h2>
<p>This website is free, and ads help to pay for it. The ads come from Google. We set no cookies ourselves.</p>
<ul><li>Google and its partners may set and read cookies in your browser, and use web beacons or your IP address, to show ads, to count them and to stop fraud.</li><li>They may choose ads from your earlier visits to this website or to other websites. You can turn this off in <a href="https://adssettings.google.com/" rel="noopener">Google’s ad settings</a>, or for many companies at <a href="https://www.aboutads.info/choices/" rel="noopener">aboutads.info</a>.</li><li>In the UK, Switzerland and the European Economic Area, a message from Google asks for your choice first. You can change your choice at any time.</li><li>We do not give Google what you type in a calculator or in your portfolio.</li><li>Guides about scams, debt and other hard times have no ads.</li></ul>
<p><button class="b" id="ad-choices" type="button">Change my choice (UK, Switzerland and Europe)</button></p>
<p>Read <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">how Google uses information from websites that show its ads</a>.</p>`],
  ['We hold nothing except emails that you sent us.', 'We hold nothing except emails that you sent us. For what Google holds, use the links under “Ads and cookies”.'],
  ['<p>We do not sell personal information.</p>', '<p>We do not sell personal information for money. In some US states, letting Google use cookies for ads counts as “sharing” it. You can turn off ads that are chosen for you with the links under “Ads and cookies”.</p>'],
];
const tag = (ads, up, v = '') => `<script src="${up}assets/ads.js${v}" data-client="${ads.client}" data-tool="${ads.tool}" data-guide="${ads.guide}" data-end="${ads.end}" data-privacy="${up}privacy/"></script>\n`;
function policy(html, ads) {
  html = html.replace(/<script src="[^"]*assets\/ads\.js[^\n]*\n/, '');
  for (const [off, on] of TEXT) {
    const is = html.includes(on); if (!is && !html.includes(off)) throw new Error('Not found in the privacy policy: ' + off.slice(0, 60));
    if (is !== !!ads.client) html = html.replace(is ? on : off, () => (is ? off : on));
  }
  return ads.client ? html.replace('</body>', () => tag(ads, '../') + '</body>') : html;
}
module.exports = { quiet, tag, policy };

if (require.main === module) {
  const [who, ...units] = process.argv.slice(2), off = who === 'off', home = JSON.parse(fs.readFileSync(at('content/site.json'), 'utf8')).address;
  if (!off && (!/^pub-\d{16}$/.test(who || '') || units.length !== 3 || !units.every((x) => /^\d{10}$/.test(x)))) { console.error('Give the account (pub- and 16 digits) and three ad units of 10 digits, or: off'); process.exit(1); }
  if (!off && (new URL(home).pathname !== '/' || new URL(home).hostname.endsWith('github.io'))) { console.error('Move the site to its own domain first (tools/address.js).'); process.exit(1); }
  const ads = off ? { client: '', tool: '', guide: '', end: '' } : { client: 'ca-' + who, tool: units[0], guide: units[1], end: units[2] };
  const now = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }), page = at('privacy/index.html');
  const html = policy(fs.readFileSync(page, 'utf8'), ads).replace(/Last updated: [^<]+/, 'Last updated: ' + now);
  fs.writeFileSync(page, html); fs.writeFileSync(at('content/ads.json'), JSON.stringify(ads) + '\n');
  if (off) fs.rmSync(at('ads.txt'), { force: true }); else fs.writeFileSync(at('ads.txt'), `google.com, ${who}, DIRECT, f08c47fec0942fa0\n`);
  execFileSync('python3', ['tools/stamp.py'], { cwd: DIR, stdio: 'inherit' });
  console.log(off ? 'Ads are off.' : 'Ads are on.');
}
