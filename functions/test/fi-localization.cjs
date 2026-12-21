const fs = require('fs');
const vm = require('vm');
const assert = require('assert/strict');
const mails = [];
let ratingUrl = '';
let failMail = false;
const sandbox = {
  exports: {}, Buffer, URL, Date, console: {log(){},error(){}},
  process: { env: { SMTP_PASS: 'test-only', GOOGLE_MAPS_API_KEY: 'test-only', TURNSTILE_SITE_KEY: '0x4AAAAAAA_site_key_for_unit_tests', TURNSTILE_SECRET_KEY: 'unit-test-secret' } },
  require(name) {
    if (name === 'firebase-functions/v2/https') return { onRequest: (_, handler) => handler };
    if (name === 'nodemailer') return { createTransport: () => ({ sendMail: async mail => { if (failMail) throw new Error('test failure'); mails.push(mail); } }) };
    if (name === './lead-protection') return require('../lead-protection');
    if (name === 'axios') return { post: async () => ({data:{success:true,hostname:'www.mrcar.ee',action:'lead'}}), get: async url => { ratingUrl = url; return {data:{status:'OK',result:{rating:4.7,user_ratings_total:103,reviews:[]}}}; } };
    throw new Error('Unexpected dependency: ' + name);
  }
};
vm.runInNewContext(fs.readFileSync(require('path').join(__dirname, '..', 'index.js'), 'utf8') + '\nexports.testCustomerEmail = buildCustomerEmail;', sandbox);
const api = sandbox.exports;
function request(body) {
  return {method:'POST', headers:{host:'www.mrcar.ee',origin:'https://www.mrcar.ee',referer:'https://www.mrcar.ee/fi/yhteystiedot'},is:type=>type==='application/json',body:{'cf-turnstile-response':'unit-test-token',...body}};
}
function response() {
  return {code:200,body:null,status(code){this.code=code;return this;},type(){return this;},json(body){this.body=body;return this;},send(body){this.body=body;return this;}};
}
(async () => {
  const body = {name:'Päivi Äijälä',carNumber:'ABC-123',email:'paivi@example.com',phone:'+358 40 123 4567',message:'Öljynvaihto ja jarrujen tarkistus, kiitos.',lang:'fi',hp:'',tsStart:Date.now()-5000,pageUrl:'https://www.mrcar.ee/fi/yhteystiedot',attachments:[{name:'rekisteröintitodistus.pdf',type:'application/pdf',data:Buffer.from('%PDF-1.4\n%%EOF\n').toString('base64')}]};
  const result=response();await api.lead(request(body),result);
  assert.equal(result.code,200);assert.equal(result.body.success,true);assert.equal(result.body.attachmentsAccepted,1);assert.equal(mails.length,2);
  assert.match(mails[0].text,/Kliendi keel:  fi/);assert.match(mails[0].text,/Päivi Äijälä/);assert.equal(mails[0].attachments[0].filename,'rekisteröintitodistus.pdf');
  const customer=mails.find(m=>m.to===body.email);
  assert.equal(customer.subject,'Kiitos! Olemme vastaanottaneet pyyntösi');assert.match(customer.html,/<html lang="fi">/);assert.match(customer.html,/Rekisteritunnus/);assert.match(customer.text,/Öljynvaihto/);assert.doesNotMatch(customer.text,/24/);
  for (const phone of ['+372 5646 1210','+358 40 123 4567']) {const r=response();await api.lead(request({...body,phone,attachments:[]}),r);assert.equal(r.code,200);}
  const invalid=response();await api.lead(request({...body,email:'invalid',phone:'letters'}),invalid);assert.equal(invalid.code,400);assert.deepEqual(Array.from(invalid.body.fields),['email','phone']);assert.equal(invalid.body.message,'Täytä merkityt kentät.');
  const forbidden=response();const badReq=request(body);badReq.headers.origin='https://invalid.example';await api.lead(badReq,forbidden);assert.equal(forbidden.code,403);
  const count=mails.length;const spam=response();await api.lead(request({...body,hp:'bot'}),spam);assert.equal(mails.length,count);
  const upper=response();await api.lead(request({...body,lang:' FI ',email:'invalid'}),upper);assert.equal(upper.body.message,'Täytä merkityt kentät.');
  failMail=true;const mailError=response();await api.lead(request(body),mailError);assert.equal(mailError.code,500);assert.equal(mailError.body.message,'Pyynnön lähettäminen epäonnistui. Yritä uudelleen.');failMail=false;
  const escaped=api.testCustomerEmail('fi','<script>','ABC-123','paivi@example.com','', '<img src=x>');assert.doesNotMatch(escaped.html,/<script>/);assert.match(escaped.html,/&lt;img src=x&gt;/);
  for (const lang of ['et','ru','en','fi']) assert.match(api.testCustomerEmail(lang,'Test','ABC-123','test@example.com','','Message').html,new RegExp('<html lang="'+lang+'">'));
  const rating=response();await api.getGoogleRating({method:'GET',headers:{host:'www.mrcar.ee'},query:{lang:'fi'}},rating);assert.match(ratingUrl,/language=fi&/);assert.equal(rating.body.reviewsCount,103);
  const robots=response();api.robots({headers:{host:'www.mrcar.ee'}},robots);assert.match(robots.body,/Disallow:\nSitemap:/);assert.doesNotMatch(robots.body,/Disallow: \/fi/);
  const previewRobots=response();api.robots({headers:{host:'mrcar-473416.web.app'}},previewRobots);assert.match(previewRobots.body,/Disallow: \//);
  console.log('FI backend checks passed: UTF-8 lead, +358/+372, attachment, FI HTML/text email, validation, origin, honeypot, escaping, locale regression and Google language. SMTP and Google were mocked.');
})().catch(error=>{console.error(error);process.exit(1);});
