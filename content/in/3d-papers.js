module.exports = (x) => ({
  id: 'papers', name: 'Papers and ID', text: 'PAN, Aadhaar and the papers you cannot lose.',
  topics: [
    {
      id: 'link-pan-aadhaar', t: 'PAN not linked with Aadhaar? How to fix it', d: 'Why your PAN stopped working, and the steps to restart it.', find: 'pan aadhaar link status inoperative pan 1000 fee name mismatch pan card inactive',
      short: `If they are not linked, your PAN stops working for many things. Pay the {{pan-link-fee}} late fee on the income tax website, then send the link request. It can take from a few days to a month.`,
      fig: x.flow([['Check the status', '“Link Aadhaar status”'], ['Match your details', 'Name, birth date, gender'], ['Pay the fee', 'On the official website'], ['Send the request', 'With an OTP']], 'Linking in four steps'),
      body: [
        ['What happens if I do not?', ['Tax refunds stop.', 'Tax is cut at a higher rate from your interest and other income.', 'Opening a bank or demat account, or investing in funds, becomes difficult.']],
        ['It says the details do not match', 'Choose which card is wrong and correct that one first. Aadhaar can be changed at an Aadhaar centre or online. PAN can be changed on the Protean or UTIITSL website. Then try again.'],
        ['Does everyone have to link?', 'No. Some people are free from this rule, such as those aged 80 or more, non-residents, and residents of Assam, Meghalaya, and Jammu and Kashmir. Check the current list on the official website.'],
      ],
      avoid: ['Paying the fee on a website that is not incometax.gov.in.', 'Pressing a link in an SMS that says your PAN will be blocked today.', 'Getting a second PAN. It is against the law.'],
      tools: ['tds', 'income-tax'], next: ['kyc-on-hold', 'tax-refund-late', 'upi-safety'], src: [['Income Tax Department', 'https://www.incometax.gov.in/']],
    },
    {
      id: 'name-mismatch', t: 'Your name is different on PAN, Aadhaar and bank papers', d: 'Which one to correct first, so that you do it only once.', find: 'name mismatch spelling mistake surname after marriage pan correction aadhaar name change gazette date of birth wrong',
      short: 'Choose one correct spelling. Fix Aadhaar first if it is wrong, then PAN, then the bank, PF and demat account. Aadhaar allows only two name changes in a lifetime, so check every letter.',
      fig: x.flow([['Aadhaar', 'Only if it is wrong'], ['PAN', 'Match it to Aadhaar'], ['Bank', 'With the new PAN'], ['PF and demat', 'Last']], 'The order that saves work'),
      body: [
        ['Correct Aadhaar', ['Most name changes need a visit to an Aadhaar centre with proof. Small ones can sometimes be done online.', 'The rules changed in September 2026. A completely new name needs a Gazette notice. For a new surname after marriage, take the marriage certificate.', 'Your name can be changed twice, and your date of birth once.']],
        ['Correct PAN', ['Apply only on the Protean or UTIITSL website. The form is called “changes or correction in PAN data”.', 'Use Aadhaar to sign, so you do not need to post papers.', 'Your PAN number stays the same.']],
        ['Correct the bank, PF and demat account', 'Give a request with the new PAN or Aadhaar. For PF, your employer often has to approve it. See [[/pf-claim-rejected|why PF claims are rejected]].'],
        ['Why it matters', 'A small difference can stop a tax refund, a PF claim, a loan or a life insurance payment. It is much easier to fix now than when your family needs the money.'],
      ],
      avoid: ['Applying for a second PAN. It is illegal and has a penalty.', 'Using an agent who asks for your OTP.', 'Changing Aadhaar to match a mistake in another paper.'],
      tools: [], next: ['link-pan-aadhaar', 'pf-claim-rejected', 'kyc-on-hold'], src: [['UIDAI, Aadhaar', 'https://uidai.gov.in/'], ['PAN services, Protean', 'https://www.proteantech.in/']],
    },
    {
      id: 'lost-documents', t: 'Lost your PAN, Aadhaar, licence or property papers?', d: 'How to get each one again.', find: 'duplicate pan reprint download aadhaar driving licence rc marksheet lost sale deed certified copy police report fir',
      short: 'PAN and Aadhaar are easy: the number stays the same, and you can download a copy the same day. Property papers are serious. Report the loss to the police and get a certified copy from the registrar.',
      fig: x.scale([['Same day', 'Aadhaar and e-PAN', 'Download online'], ['A few weeks', 'Licence and vehicle papers', 'Apply on Parivahan'], ['Longer', 'Property papers', 'Police, newspaper and registrar']], 'How hard each one is'),
      body: [
        ['Aadhaar', 'Download it from the myAadhaar website with your number and an OTP. Forgot the number? The same site can find it with your name and mobile number. You can also order a plastic card.'],
        ['PAN', 'Ask for a reprint on the website of Protean or UTIITSL, whichever made your card. The fee is small. An e-PAN by email is as good as the card.'],
        ['Driving licence and vehicle papers', 'Apply for a duplicate on parivahan.gov.in. Until it comes, the copy in [[/digilocker|DigiLocker]] is valid.'],
        ['Property papers', ['Report the loss to the police and keep the copy.', 'Put a notice in a newspaper. Banks and buyers ask for it later.', 'Ask the registrar’s office for a certified copy of the sale deed.', 'If a bank lost them, it must help you get copies and pay you for the delay.']],
      ],
      avoid: ['Paying a website that only looks official.', 'Posting a photo of your papers online to ask if someone found them.', 'Buying a house from someone who has only photocopies and no explanation.'],
      tools: [], next: ['digilocker', 'lost-bank-card', 'property-papers'], src: [['myAadhaar', 'https://myaadhaar.uidai.gov.in/'], ['Parivahan', 'https://parivahan.gov.in/']],
    },
    {
      id: 'digilocker', t: 'What is DigiLocker, and is it valid?', d: 'Keep your official papers on your phone, free.', find: 'digilocker app original driving licence rc marksheet aadhaar pan traffic police accept online documents',
      short: 'It is a free government app that keeps official copies of your papers. Papers that come from the office itself are as valid as the originals. A photo that you upload yourself is not.',
      fig: x.vs('Valid like the original', ['“Issued” papers', 'Driving licence and RC', 'Aadhaar and PAN', 'Many board marksheets'], 'Only a copy for yourself', ['“Uploaded” files', 'Photos of papers', 'Scans you made at home']),
      body: [
        ['How to begin', ['Install DigiLocker from the official app store, or open digilocker.gov.in.', 'Sign up with your mobile number and Aadhaar.', 'Search for the office, such as Transport or your school board.', 'Enter the number on your paper. The official copy appears.']],
        ['Where it helps', ['Showing your licence and vehicle papers to the traffic police.', 'Opening bank and demat accounts.', 'Proving your marks for a college or a job.', 'Getting insurance papers after an accident.']],
        ['Is it safe?', 'The office sends the paper, and you choose who can see it. Use a strong PIN, and keep your mobile number updated.'],
        ['What it cannot do', 'You still need the original paper for things such as a will or a house sale. Some offices also still ask for paper, so do not throw anything away.'],
      ],
      avoid: ['Showing a photo from your gallery instead of the app.', 'Sharing the OTP or PIN with a shop or an agent.', 'Installing the app from a link in a message.'],
      tools: [], next: ['lost-documents', 'name-mismatch', 'fake-app-files'], src: [['DigiLocker', 'https://www.digilocker.gov.in/']],
    },
  ],
});
