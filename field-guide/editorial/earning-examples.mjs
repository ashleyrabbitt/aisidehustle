// All briefs and dollar amounts are fictional practice scenarios, in USD.
export const examples = [
  {
    id:'automation', label:'Organizing', title:'Sort quote requests for a contractor',
    image:'fence-quote', alt:'A fence installer taking notes for an estimate beside a cedar fence',
    text:'Sell a local installer a review sheet with drafts for each unique request. An owner who quotes jobs between site visits needs to know who is waiting and which facts are missing.',
    steps:[
      'Put three fictional messages in a sheet. Include one missing a ZIP code and material, one complete request and one duplicate. Give each row a reference number.',
      'Give AI the messages and the owner’s required fields. Ask for the missing facts, one next action and a draft. Keep the inbox disconnected.',
      'Check that the duplicate is held and no draft promises a price or date. Hand over the sheet, the exceptions and a one-page checklist. Ask the owner to approve every reply.'
    ],
    sample:['Incoming message','“Can you put up 80 feet of fence next Friday?”','Owner review','“Which ZIP code is the project in, and what material do you have in mind? I’ll check the schedule before confirming Friday.”'],
    prompt:'Classify these fictional fence inquiries as ready for review, missing details or possible duplicate. Required fields are ZIP code, length and material. Use only supplied facts. Return a row ID, missing fields and one draft reply per unique request. Ask for any missing details. Do not quote, confirm dates or send anything.\n1. Can you install 80 feet next Friday?\n2. Cedar, 60 feet, ZIP 33411, ref B.\n3. Following up on ref B, 60 feet of cedar in 33411.',
    pitch:'Could I show you three sample inquiries and the two replies I’d put in your review queue? If the format helps, I can set up the same handoff for one type of job.',
    model:[150,0,15,6], math:'One $150 pilot with $15 in costs over six hours leaves $22.50 per hour.',
    next:['/blog/small-business-ai-automation-services','Compare five automation services'], plan:'automation-consultant'
  },
  {
    id:'video', label:'Filming', title:'Make a 20-second product video',
    image:'mug-demo', alt:'A smartphone recording how a green mug fits under an espresso machine',
    text:'A maker hears the same question before each sale. Offer a short, captioned answer the shop can use on a product page.',
    steps:[
      'Choose an object you own and a real question. Film the mug sliding onto the tray, a close-up of the gap and a ruler beside the mug.',
      'Ask AI for captions using only what the footage proves. Check every word on a phone with the sound off.',
      'Agree on where the clip may run and for how long. Deliver one vertical MP4, a caption file and one round of edits. Quote ad rights separately if requested.'
    ],
    sample:['Opening shot','“Will this mug fit under my brewer?”','Final shot','Show the measured height. Invite the viewer to measure from their tray to their spout.'],
    prompt:'Write three short captions for a silent 20-second product demo. Shots show a green mug, the gap under one brewer and a ruler next to the mug. Use only these observations. Leave the measurement blank for me to verify. Never imply every brewer will fit.',
    pitch:'I made a short fit test with my own mug. Which size question do your customers ask most often? I can film one answer for your product page.',
    model:[75,20,5,2.5], math:'For a $75 completed Fiverr order, the 80% seller share is $60. After $5 in costs and 2½ hours, that leaves $22 per hour.',
    next:['/guides/ai-product-video','Follow the three-shot tutorial'], plan:'ugc-product-reviews'
  },
  {
    id:'writing', label:'Writing', title:'Turn a founder interview into LinkedIn posts',
    image:'florist-interview', alt:'A writer taking notes as a florist demonstrates her process',
    text:'Offer a founder one short interview, two distinct drafts and a fact sheet. The client keeps control of their voice and publishing account.',
    steps:[
      'Ask about one recent decision that surprised a customer. Agree on what is private and get permission before recording or using an AI tool.',
      'Ask for two angles on approved notes. Keep the original wording for any direct quote. Delete invented results, customer details and generic advice.',
      'Send the drafts with a source note for each factual claim. Get a correction or approval from the speaker before they publish.'
    ],
    sample:['Interview note','The florist asks about the height of the dinner tables before choosing the vase.','Draft opening','My first centerpiece question is about the tables. Can your guests see each other over the flowers?'],
    prompt:'Use this fictional note for two LinkedIn openings, one about a decision and one about a common question. A florist checks seated sightlines before picking a vase. Give me only the two openings, a fact list and anything the speaker needs to confirm. No invented quotes, results or clients.',
    pitch:'That story about choosing a vase would make a useful post. Would you like to see two possible openings before we scope a short interview and two drafts?',
    model:[120,0,0,4], math:'A $120 package over four hours leaves $30 per hour. An extra hour of revisions lowers that to $24.',
    next:['/guides/linkedin-ghostwriter-vs-agency','Compare a solo writer and an agency'], plan:'ghostwriting-agency'
  },
  {
    id:'templates', label:'Design', title:'Sell a printable pickup sheet',
    image:'bakery-preorders', alt:'Wrapped bread and a bakery preorder list',
    text:'Help a weekend baker hand orders to the right customers during a rush. Start with a sheet they can use with a pen, even if the Wi-Fi fails.',
    steps:[
      'Sketch columns for order number, pickup slot, item count and handoff. Keep names and phone numbers off the practice sheet.',
      'Ask AI for test cases. Print your own layout at actual size and try a split order, a late pickup and an accidental second collection.',
      'Have a baker mark the sheet without instructions. Fix the first confusing field. Offer a printable PDF with a filled example and a clear license for one shop.'
    ],
    sample:['Without a quantity','Order 14 · Collected ✓','After the print test','Order 14 · 3 loaves ordered · 2 collected · 1 still on shelf'],
    prompt:'Create five fictional bread pickup cases to test my printed form, including a partial pickup, a duplicate attempt and a late arrival. Give each an order ID, time slot, ordered quantity, collected quantity and expected balance. Flag impossible entries instead of silently fixing them.',
    pitch:'Could you mark a partial pickup on this page? If it saves you recounting at closing, would a reusable copy for your shop be worth $9?',
    model:[45,0,5,4], math:'Five $9 sales bring in $45. With $5 in total costs and four hours of work, that’s $10 per hour. Zero sales would leave a $5 loss.',
    next:['/field-guide/pocket-product-workshop','Try the bakery spreadsheet'], plan:'etsy-digital-downloads'
  },
  {
    id:'captions', label:'Listening', title:'Fix AI captions before a class goes live',
    image:'studio', alt:'A microphone and computer in an editing studio',
    text:'A course creator may already have auto-captions. Offer to check one lesson against the audio and deliver a corrected subtitle file with a short change log.',
    steps:[
      'Record yourself saying three similar numbers and two names. Export automatic captions from a tool you have permission to use. Keep the original file.',
      'Listen twice. Mark the exact time of every error and check spelling against the lesson notes. Ask the teacher about unclear audio.',
      'Load the corrected file in the player. Watch on mute, check timing and line breaks, then agree on a price for the next lesson based on the minutes you actually spent.'
    ],
    sample:['Auto-caption · 00:12','Pickup closes at fifty.','Checked against the recording','Pickup closes at five fifteen. Flag the time for confirmation if the audio is unclear.'],
    prompt:'Compare this practice caption with the approved transcript. Preserve time codes and report the difference, its impact and the proposed correction. Do not resolve unclear audio yourself. Caption at 00:12: Pickup closes at fifty. Approved transcript: Pickup closes at five fifteen.',
    pitch:'I can check one five-minute lesson against your audio and send back corrected captions plus a list of changes. May I show you a short sample first?',
    model:[45,0,3,2], math:'A $45 lesson with $3 of expenses over two hours leaves $21 per hour. More speakers or unclear audio can increase review time.',
    next:['/guides/get-paid-for-clipping','Add a short editing service'], plan:'ai-video-production'
  },
  {
    id:'review', label:'Research', title:'Evaluate AI answers for a paid project',
    image:'testing', alt:'Two microphones and a notebook set out for a comparison test',
    text:'Remote evaluation projects pay for work that meets a specific brief. Your subject knowledge and ability to justify a correction matter. Availability and acceptance vary.',
    steps:[
      'Practice on a public rule you know well. Write one question, two possible answers and the exact sentence that decides which is supported.',
      'Compare your reasoning with the instructions for a real role. Check location, permitted tools, payment basis, hour caps and whether qualification time is paid. Complete assessments yourself.',
      'Verify the offer inside the employer’s platform. Never deposit money to unlock tasks or a payout. Track paid work separately from screening, rejected tasks and waiting.'
    ],
    sample:['Fictional policy','Returns accepted within 14 days with a receipt.','Evaluation','“Any return within 30 days” fails twice. It changes the deadline and omits the receipt.'],
    prompt:'For personal practice only, write two answers to “Can I return this?” using the fictional rule “Returns accepted within 14 days with a receipt.” Make one answer subtly wrong. Let me identify the problem before showing your explanation. Never use real assessment or client material.',
    pitch:'Practice note for your application — I compared two answers against a return policy, marked the missing condition and wrote a correction tied to the exact rule.',
    model:[60,0,0,4], math:'Three approved hours at a hypothetical $20 each plus one unpaid hour of screening yield $15 per hour of total time.',
    next:['/blog/mercor-remote-ai-freelancing','Check a Mercor offer'], plan:null
  }
];
