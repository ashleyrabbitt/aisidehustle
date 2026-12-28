// Reviewed 27 December 2026. Apply at load time so the directory, matcher,
// printable guide and starter workspace all use the same edition of each idea.
const kdp = ['KDP content and AI guidelines', 'https://kdp.amazon.com/en_US/help/topic/G200644110'];
const discloseBook = 'Tell KDP about AI-generated text, translations and images, including cover art, even after substantial editing. Brainstorming or polishing work you created yourself counts as AI assistance and does not require that disclosure.';
const etsy = ['Etsy’s rules for AI creations', 'https://www.etsy.com/seller-handbook/article/1275449912004'];
const discloseEtsy = 'Etsy prohibits standalone AI prompt bundles, AI-generated functional instructions such as recipes and patterns, and automated listings without individual creative input. Disclose AI use in your listing description when offering AI creations.';
const fiverr = ['Fiverr guidelines for AI work', 'https://help.fiverr.com/hc/en-us/articles/37554976380177-Using-AI-on-Fiverr-Guidelines-for-freelancers-and-clients'];
const ftc = ['FTC disclosure guide for creators', 'https://www.ftc.gov/system/files/documents/plain-language/1001a-influencer-guide-508_1.pdf'];
const tiktok = ['TikTok commercial disclosure settings', 'https://support.tiktok.com/en/business-and-creator/creator-and-business-accounts/promoting-a-brand-product-or-service'];
const youtube = [
  ['YouTube monetization policies', 'https://support.google.com/youtube/answer/1311392?hl=en'],
  ['YouTube AI disclosure rules', 'https://support.google.com/youtube/answer/14328491?hl=en']
];
const source = ([name, url]) => ({ name, url });
const phase = (name, description, ...tasks) => ({
  name, description, tasks: tasks.map(([title, description]) => ({title, description}))
});
const offer = (name, price, ...features) => ({name, price, features});
const decide = (question,...options) => ({question,options:options.map(([choice,pickIf,nextStep])=>({choice,pickIf,nextStep}))});
const repeat = decide('Is a second test worthwhile?',
  ['Repeat', 'Someone asked for a specific next version and the costs fit.', 'Change one thing and record the result alongside the first test.'],
  ['Pause', 'Interest stopped at compliments, or expenses exceeded your limit.', 'Ask what people use today. Revisit the problem before buying a tool.']);
const rights = decide('Can you share the sample?',
  ['Use a demonstration', 'The source belongs to someone else or permission is unclear.', 'Recreate the task with your own material and label it as a demonstration.'],
  ['Use an approved excerpt', 'You have written approval covering this use.', 'Check the final edit for private information and agree where and how long it can appear.']);
const review = phase('Keep a record', 'Decide what would make the next attempt worth your time.',
  ['Record the outcome','Separate what people said, what they did and any payments that cleared. Zero sales is a useful result.'],
  ['Count the hidden work','Add preparation, messages, checks, corrections, delivery and support to your hours.'],
  ['Check the return','Subtract actual costs from money received and divide by all hours worked for a before-tax comparison. Count each fee once.'],
  ['Keep a clean example','Save a reusable checklist without customer details. Follow your agreement on deleting source files.'],
  ['Set a stopping rule','Name the evidence you need to spend another hour or another dollar. Stop if it never arrives.']);

// Each field describes a test a reader can actually do. Keep catalog IDs
// stable so saved plans, deep links and the original calculators still work.
const pilots = {
  'amazon-kdp-low-content': {
    title:'Amazon KDP low-content journals',
    description:'Design a family recipe journal with space for the story behind each dish. Check the printed pages and what one sale could leave after printing.',
    buyer:'A family cook preserving recipes', problem:'Handwritten recipe cards lose context when the family passes them down.',
    tools:['Amazon KDP','Paper and pen','Canva','KDP Print Previewer'],
    skills:['Print design','Handwriting tests','Cover layout','Proofreading'],
    channels:['Cooking clubs','Family reunion organizers','Amazon search'],
    ask:'Ask a cook to write down a recipe and the story of who taught it to them. Watch where they run out of space.',
    phases:[
      phase('Test two pages','Make one repeatable spread before laying out the whole journal.',
        ['Choose the book type','KDP generally treats repetitive fill-in journals and logs as low-content. Coloring and puzzle books usually fall outside that category.'],
        ['Leave room for a memory','Put ingredients and substitutions on the left. Leave the right side for the method, the cook’s name and a family story.'],
        ['Print at actual size','Fold the pages together and write near the binding. Check room for a long ingredient and a second serving size.'],
        ['Try a second dish','Have a different cook use the revised layout without any hints. Keep the test pages private.']),
      phase('Prepare a proof','Confirm rights, select the correct category and inspect a physical copy.',
        ['Document the artwork',discloseBook],
        ['Choose an ISBN option','Mark a qualifying book as low-content. Use your own ISBN or publish without one. The free KDP ISBN is unavailable here.'],
        ['Inspect the proof','Check trim, binding space, cover contrast and ink show-through before publication.']),
      phase('Check the economics','Compare the actual royalty estimate with design and proof costs.',
        ['Check the marketplace','Use KDP’s current estimate for your price, page count, ink and marketplace. Avoid deducting print costs twice.'],
        ['Find the break-even point','If proofs and design cost $24 and you keep $3 per copy, eight sales cover that cash expense. Your time still has a cost.'],
        ['Show the actual format','Describe a blank journal accurately. Ask interested cooks what they would pay after seeing a sample.'])
    ],
    decisions:[decide('Is this a journal or a cookbook?',
      ['Journal','The buyer fills in the same fields on each spread.','Check the low-content box for a qualifying journal.'],
      ['Cookbook','Your own recipes and explanations fill the pages.','Review the regular print-book process and test every recipe.']),repeat],
    prompt:'Review this blank recipe spread [field names and space per field]. Suggest three handwriting tests for a left-handed cook. Flag cramped sections and leave the recipes to the family.',
    offers:[offer('Blank recipe journal','Test $12.99 retail','One proofed layout','An accurate preview of the interior')],
    sources:[['KDP low-content classification and ISBN options','https://kdp.amazon.com/en_US/help/topic/GGE5T76TWKA85DJM'],kdp]
  },
  'etsy-digital-downloads': {
    title:'Etsy printables and digital downloads',
    description:'Turn a baker’s preorder list into a printable pickup sheet. Test it with fictional orders and check what remains after fees and support time.',
    buyer:'A home baker taking preorders', problem:'A customer collects part of a large order and the remaining items get lost in the rush.',
    tools:['Etsy','Google Sheets','Canva','PDF viewer','Home printer'],
    skills:['Printable design','Order tracking','PDF testing','Etsy search'],
    channels:['Local markets','Baking groups that allow product feedback','Etsy search'],
    ask:'Show one baker a filled-in sample. Ask them to mark a partial pickup and tell you what is still on the table.',
    phases:[
      phase('Design the sheet','Use invented orders to find the fields a baker really needs.',
        ['Recreate a rush','Enter three sourdough orders for the same time slot. Give two customers the same first name.'],
        ['Make each order distinct','Include order ID, item, quantity ordered, quantity collected and balance due for pickup.'],
        ['Test an exception','Mark two of three loaves collected. Ask someone else to identify the outstanding loaf.'],
        ['Print in grayscale','Check margins, contrast and room to write. Verify both paper sizes if you promise Letter and A4.']),
      phase('Make one listing','Show the actual download and describe its limits.',
        ['Check creative ownership',discloseEtsy],
        ['Set expectations','State file format, paper size, editability and that no physical item ships. Write and test any directions yourself.'],
        ['Inspect the download','Open the final PDF on a phone and a computer. Remove personal data, comments and any private links.'],
        ['Choose a trial price','Check applicable shop setup, listing, processing, transaction and ad fees. Include time spent answering support questions.']),
      phase('Learn from the first trial','Find the exact step that causes a pause.',
        ['Test discovery','Ask a baker which words they would type to find a sheet like this. Use accurate phrases in the title.'],
        ['Check the preview','View the listing thumbnail at phone size. Make sure the columns are recognizable.'],
        ['Check repeat use','After the next market, ask which fields went unused and what the baker added by hand.'],
        ['Decide on a bundle','Only design another sheet after a buyer identifies a second task and confirms a price.'])
    ],
    decisions:[decide('Should the file be printable or editable?',
      ['Printable','The baker writes at the table.','Supply a low-ink PDF and a sample pickup.'],
      ['Editable','The baker changes quantities before each market.','Test a fresh spreadsheet copy on their device with no access to your master.']),repeat],
    prompt:'Given three fictional orders [rows], list conflicts a baker might miss at pickup. Preserve quantities, flag missing information and suggest fields to test. Do not generate directions for resale.',
    offers:[offer('Pickup sheet','Test $5','One print-ready PDF','One filled-in example with fictional orders')],
    sources:[etsy,['Etsy fee policy','https://www.etsy.com/legal/fees/']]
  },
  'fiverr-ai-pro-stack': {
    title:'Freelance video editing on Fiverr',
    description:'Offer one custom captioned product clip on Fiverr. Make a sample from your own footage, set a revision limit and work out what you keep after fees.',
    buyer:'A shop owner with a product demo',problem:'Viewers watching on mute miss the product name and the key demonstration.',
    skills:['Video editing','Caption correction','Client communication','Project pricing'],
    tools:['Fiverr','Phone camera','CapCut','Caption editor','Google Sheets'],
    channels:['Fiverr search','Matching project briefs','Fiverr portfolio'],
    ask:'Show a short before-and-after example in your Gig. Ask interested buyers about footage length, format, usage rights and delivery date.',
    phases:[
      phase('Build your example','Time one complete vertical edit, including corrections.',
        ['Film a useful answer','Show whether a travel mug fits into a cup holder. Use your own footage and verify the fit.'],
        ['Review the captions','Correct model names, timing and measurements. Play the export muted on a phone.'],
        ['Publish a clear Gig','Specify input length, final duration, aspect ratio, one revision and permitted uses. State how you use AI.']),
      phase('Handle a brief','Keep conversations, orders and payment on Fiverr.',
        ['Read the request','Respond to a matching brief or incoming question. Honor requests to avoid AI or decline the work.'],
        ['Confirm rights','Verify permission for footage, music, voices, likenesses and any third-party processing. Never imitate a person without authorization.'],
        ['Check the facts','Keep claims within the client’s approved evidence. Return unclear product details as questions.'],
        ['Deliver through Fiverr','Send the agreed format, a short change summary and a request to check product details.']),
      phase('Review the order','Compare the completed order with all the time it took.',
        ['Check the fee','Fiverr credits freelancers 80% of a completed order. A $75 example leaves $60 before your expenses.'],
        ['Include revisions','After $5 of expenses and 2.5 hours including buyer messages, that example yields $22 per hour before tax.'],
        ['Check visibility','Compare impressions, clicks, inquiries and completed orders separately. Search placement and orders are uncertain.'],
        ['Test repeat work','Offer a second clip on Fiverr if the client wants one. Quote extra formats separately.'])
    ],
    decisions:[rights,repeat],
    prompt:'Review this authorized caption draft against [verified product facts]. Flag mismatched names, measurements and unsupported claims with timestamps. Mark doubtful words for a human listener.',
    offers:[offer('One vertical edit','Test $75','Up to three minutes of authorized footage','One 20-second clip with checked captions','One revision')],
    sources:[fiverr,['Fiverr order earnings','https://help.fiverr.com/hc/en-us/articles/9234443621137-Your-earnings-page']]
  },
  'prompt-marketplace': {
    title:'Tested AI prompt templates',
    description:'Create a listing prompt for a maker who needs accurate product descriptions. Include examples where the right answer is to ask for missing information.',
    buyer:'A maker with a small online shop',problem:'AI drafts add plausible materials or measurements that the maker never provided.',
    tools:['ChatGPT','Plain text editor','Test log'],skills:['Prompt writing','Copy editing','Quality assurance'],
    channels:['Maker groups','Independent shops','Marketplaces that permit prompt sales'],
    ask:'Give a maker a sample prompt and a fictional product. Watch whether they can identify an unsupported claim on their first try.',
    phases:[
      phase('Write one prompt','Test three different product records.',
        ['Define allowed facts','Ask for an input table with product name, dimensions, finish and care information. Use invented examples.'],
        ['Build a failure case','Remove the finish from the second item. Give the third item conflicting sizes.'],
        ['Check the response','Require questions for the gaps. Reject drafts that infer material, shipping speed or safety claims.']),
      phase('Prepare a sample','Include evidence a buyer can inspect before paying.',
        ['Show a failure and fix','Pair the original unsupported sentence with the corrected question.'],
        ['Check marketplace eligibility',discloseEtsy],
        ['Run a blind trial','Let a new user try the file without coaching. Note model, date, errors and time saved after review.']),
      phase('Test a paid version','Find out whether the maker would pay for the tested workflow.',
        ['Quote a limited package','Explain which inputs, examples, models and updates are included.'],
        ['Count support','If the prompt only works with your help, price the walkthrough separately or simplify the template.'],
        ['Retest after updates','Run the same three cases before claiming compatibility with a new model.'])
    ],
    decisions:[decide('What are buyers asking for?',
      ['Reusable template','The maker repeats the same listing task.','Show how to replace the example facts and run the test.'],
      ['Done-for-you copy','The maker wants a finished listing.','Quote a checked listing with one revision.']),rights,repeat],
    prompt:'Use only [verified product notes] to draft a short listing. List missing or conflicting details as questions, then map each claim to the exact input it came from. Omit any unsupported claims.',
    offers:[offer('Listing prompt and tests','Test $9','One editable template','Three fictional inputs and expected checks')],
    sources:[etsy]
  },
  'daily-cashflow-stack': {
    title:'Paid surveys and small tasks',
    description:'Time a single research task, including screening. Track cleared cash separately from rewards, discounts and pending balances. You may earn nothing.',
    buyer:'A research panel seeking people with relevant experience',problem:'The headline payout leaves out screening, disqualifications and time waiting for a suitable task.',
    tools:['Timer','Private time log'],skills:['Time tracking','Reading study terms','Privacy checks'],
    channels:['Verified research panels','University study directories'],
    ask:'Visit a known panel directly. Read eligibility, data use, the minimum withdrawal amount and how long it takes before funds are available.',
    phases:[
      phase('Screen the opportunity','Set a 30-minute limit and spend nothing.',
        ['Check the employer','Verify the organization independently. Stop if asked to send money, buy training or deposit funds to unlock earnings.'],
        ['Protect your identity','Avoid unexpected links or requests for bank credentials. Check the study’s consent and retention terms.'],
        ['Write a cutoff','Choose how much screening time and information you can reasonably offer.']),
      phase('Time one trial','Measure from login to completion, including unsuccessful attempts.',
        ['Check availability','If no task fits, log the time and stop.'],
        ['Answer honestly','Follow study rules yourself. Never automate responses, fabricate eligibility or send study material to an AI tool.'],
        ['Record the result','Log only duration, disqualifications, compensation and payment status.'],
        ['Check withdrawal terms','Leave pending balances out of cash received until the payment clears.']),
      phase('Compare actual payments','Separate earnings from money you had to spend.',
        ['Separate discounts','A $2 rebate on a purchase is a discount. Buying extra items can wipe out any savings.'],
        ['Count all minutes','A $3 cleared task plus screening that takes 30 minutes total works out to $6 per hour before costs and tax.'],
        ['Stop early','Decline any task that needs more personal information than you are willing to share.'])
    ],
    decisions:[decide('Do the terms make sense?',
      ['Decline','A recruiter wants an upfront payment.','Walk away and report the suspicious listing.'],
      ['Review a trial','The panel is verified and the terms are clear.','Decide whether the data requested is worth the possible payout.']),
      decide('What counts as income in the tracker?',
        ['Cleared payment','The transfer actually arrived.','Use the received amount after fees.'],
        ['Pending balance','The money has yet to arrive.','Record the expected date in a separate column.'])],
    prompt:'Using these fictional totals only [minutes screened, minutes completing tasks, cash received, costs], calculate before-tax hourly return. Exclude pending balances and rebates. Show your arithmetic.',
    offers:[offer('One practice session','$0 upfront','30-minute limit','Cash received tracked separately from points')],
    sources:[['FTC side hustle scam checks','https://consumer.ftc.gov/consumer-alerts/2026/02/how-avoid-side-hustle-scam']]
  },
  'tiktok-shop-seller': {
    title:'TikTok Shop product demonstrations',
    description:'Show shoppers how to check a product’s size before they order. Compare a commission on an eligible sale with the costs of selling your own stock.',
    buyer:'A shopper comparing sizes',problem:'The listing does not show whether a lunch container fits upright in a particular bag.',
    tools:['TikTok Shop','Phone camera','Measuring tape','CapCut'],
    skills:['Short-form video','Product demonstrations','Margin calculations'],
    channels:['TikTok Shop','Existing customer questions'],
    ask:'Pick a real fit question from a product listing. Show the exact item next to a measuring tape, then demonstrate where it fits and where it does not.',
    phases:[
      phase('Choose a role','Check access and costs before buying any inventory.',
        ['Check your account','Look up current requirements for your country and account type. Affiliate creators, linked accounts and sellers have different eligibility rules.'],
        ['Compare income sources','An affiliate may receive a commission on eligible orders. A direct seller collects sales proceeds and covers fulfillment and returns.'],
        ['Choose a question','Record both the opening of the bag and the widest part of the container.'],
        ['Check product approval','Confirm that the exact item and any claims you intend to make are permitted in your market.']),
      phase('Film a size check','Use your own footage and preserve visible dimensions.',
        ['Show both measurements','Include the units and show the lid. Test whether the bag actually closes.'],
        ['Edit for accuracy','AI can suggest shorter captions. Keep real colors, size, fit, contents and performance intact.'],
        ['Disclose the relationship','Turn on TikTok’s commercial content disclosure for promotional posts. Explain compensation in the video and check AI labeling rules separately.'],
        ['Check the link','Match product, variant, quantity and current availability before publishing.']),
      phase('Account for a return','Check settled payments against actual costs.',
        ['Separate views from sales','Record product clicks, completed orders, returns and cleared commission separately.'],
        ['Compare costs','For a direct sale, subtract product, packaging, postage, fees and returns. For an affiliate, start with settled commission.'],
        ['Stress-test a refund','Recalculate one order with zero proceeds and any nonrefundable costs.'],
        ['Use the next question','Choose a second demo only if shoppers still need a different measurement.'])
    ],
    decisions:[decide('Which role fits?',
      ['Affiliate','You can demonstrate an eligible product and want to avoid fulfillment.','Check the exact commission and what happens on returns.'],
      ['Direct seller','You control stock and can handle shipping.','Price packaging and a return before listing.']),repeat],
    prompt:'From these measurements and observations [facts], draft three concise captions. Use the supplied units, identify the exact variant and flag unsupported fit claims. Leave a clear slot for the commercial disclosure.',
    offers:[offer('Affiliate demo','Commission varies','Use actual settlement terms','Account for cancellations'),offer('Direct sale','Set from your costs','Include packaging, shipping and returns')],
    sources:[['US TikTok Shop eligibility','https://seller-us.tiktok.com/university/essay?knowledge_id=6939143037667118&lang=en'],['US TikTok Shop AI requirements','https://seller-us.tiktok.com/university/essay?knowledge_id=491489038501663&lang=en'],tiktok,ftc]
  },
  'ugc-product-reviews': {
    title:'UGC product videos for shops',
    description:'Film a 20-second product demonstration at home. Quote the filming and editing separately from permission to run the clip as an ad.',
    buyer:'A shop owner answering repeated product questions',problem:'Customers ask whether a mug fits beneath a coffee machine with the drip tray in place.',
    tools:['Phone camera','Measuring tape','Caption editor','Usage log'],
    skills:['Short-form video','Product testing','Caption editing','Usage agreements'],
    channels:['Independent shops','Creator briefs','Existing contacts'],
    ask:'Show your own demonstration to a shop owner. Ask which buyer question would justify paying for a similar clip and where the shop plans to use it.',
    phases:[
      phase('Plan the shot','Film one real test with a product you own.',
        ['Seconds 0–3','Show the mug beside the brewer and ask whether the drip tray can stay.'],
        ['Seconds 3–12','Place the empty mug under the spout without a cut so viewers can see the clearance.'],
        ['Seconds 12–20','Show the measured mug height and state the result for this model only.'],
        ['Check on mute','Correct the units, captions and product name. Keep the demonstration visible behind the text.']),
      phase('Price the clip','Agree where the finished video can appear.',
        ['Set delivery terms','Specify one vertical MP4, one caption file, the due date and one revision.'],
        ['Define usage','List approved channels, length of use and whether the deal includes paid ads, editing, exclusivity or raw footage.'],
        ['Keep endorsements honest','Only report experience you actually had. Disclose payment, free products or commissions clearly in the video when relevant.'],
        ['Ask for a decision','Offer one pilot at a stated price. Get written agreement before filming for the shop.']),
      phase('Deliver and review','Compare the quote with all production time.',
        ['Check approvals','Confirm the exact claims, product version and final edit with the buyer.'],
        ['Keep separate records','Log the production fee and any affiliate commissions independently. Views alone do not pay a fixed fee.'],
        ['Track rights','Record usage end dates and ask before showing work in your portfolio.'],
        ['Price a revision','Include setup, reshoots, communication and delivery in the next quote.'])
    ],
    decisions:[],
    prompt:'Turn these observed facts [measurements and result] into a 20-second vertical shot list. Keep the physical test in one take, preserve units, reserve space for disclosure and remove unsupported superlatives.',
    offers:[offer('One demonstration','Test $75','One vertical clip and caption file','One revision','Agree on organic usage separately from paid ads')],
    sources:[ftc,tiktok]
  },
  'ai-voice-service': {
    title:'Narration cleanup for audiobooks',
    description:'Edit a minute of authorized narration and deliver a pronunciation sheet. Use transcript tools to flag possible mistakes, then listen to the whole recording.',
    buyer:'An author preparing an audiobook sample',problem:'A character’s name changes pronunciation between takes.',
    tools:['Audacity','Headphones','Approved transcription software'],
    skills:['Audio editing','Proof listening','Transcript review'],
    channels:['Authors','Independent publishers','Fiverr'],
    ask:'Show an author two versions of your own reading. Agree on a one-minute trial before quoting a whole chapter.',
    phases:[
      phase('Confirm permissions','Agree on recording rights, tools and the delivery standard.',
        ['Check ownership','Use your own voice and writing for the sample. Get written permission before processing someone else’s recording.'],
        ['Check the destination','Ask where the audiobook will be distributed. Check current narration and technical requirements directly.'],
        ['Record a baseline','Save the unedited audio. Mark pauses, repeated words and uncertain pronunciations with timestamps.']),
      phase('Edit one minute','Keep the original performance intact.',
        ['Compare to the script','Use an approved transcript if allowed. Mark discrepancies and listen at normal speed.'],
        ['Resolve a name','Ask for the author’s reference pronunciation. Request a fresh take if needed. Do not synthesize a person’s voice without authorization.'],
        ['Listen end to end','Play the export on headphones and a phone. Check for clipped breaths, harsh edits and level changes.']),
      phase('Quote a chapter','Separate finished duration from actual editing time.',
        ['Measure effort','Count setup, proof listening, corrections and export. Time a longer excerpt before pricing the full project.'],
        ['Define revisions','Specify the number of correction passes, who records pickups and how source changes are priced.'],
        ['Deliver securely','Send approved files through the agreed channel. Remove copies on the agreed date.'])
    ],
    decisions:[decide('What if you hear a wrong word?',
      ['Request a pickup','The approved text differs from the recording.','Send the timestamp and surrounding sentence to the narrator.'],
      ['Keep the take','The author confirms the variation.','Log the choice for future chapters.']),rights,repeat],
    prompt:'Compare [approved transcript] with [approved script]. Return a discrepancy table with timestamps, exact differences and questions. Flag possible names for a listener to verify. Do not invent missing dialogue.',
    offers:[offer('Audio cleanup trial','Quote after timing','One authorized minute','Pronunciation log','One correction pass')],
    sources:[fiverr]
  }
};

const youtubeRules = [
  ['Check originality','Use your own demonstration and commentary. YouTube can decline monetization for repetitive, mass-produced content. Rights to footage alone do not establish originality.'],
  ['Review AI disclosure','Use YouTube’s AI disclosure setting for realistic synthetic scenes or meaningful alterations. Review the current upload rules before publishing.'],
  ['Check eligibility','Review Earn in YouTube Studio for your country, feature and account status. Allow for review and plan for zero ad revenue.']
];
const youtubeOffers = [offer('Viewer-supported channel','Revenue varies','Track actual payouts and production costs'),offer('Disclosed sponsorship','Negotiate separately','Agree on review rights, placement and usage')];
const videoChoice = decide('Which video would help the viewer?',
  ['A short answer','One shot clearly resolves the problem.','Lead with the result and show the test.'],
  ['A full tutorial','A missing step could change the outcome.','Keep the complete sequence and add chapter labels.']);
pilots['youtube-automation'] = {
  title:'AI-assisted YouTube tutorials',
  description:'Record one software task from start to finish. Use AI to draft timestamps and captions, then verify every step against your own recording.',
  buyer:'A viewer trying to fix a spreadsheet',problem:'An export dropped the leading zero from a product code.',
  tools:['Screen recorder','Spreadsheet','Caption editor','YouTube Studio'],skills:['Screen recording','Technical writing','Video editing'],
  channels:['YouTube search','Software communities'],
  ask:'Ask a viewer to import a fictional 0123 product code after watching. Check whether their result still starts with zero.',
  phases:[
    phase('Record one fix','Demonstrate a mistake and the corrected import.',
      ['Start with a clean file','Use a fictional CSV and hide notifications, user names and unrelated tabs.'],
      ['Show the comparison','Import once as a number and again as text. Zoom in on the difference.'],
      ['Check the wording','Read every caption and confirm that column names and menu labels match the recording.']),
    phase('Test comprehension','Watch a new user repeat the task.',
      ['Locate the pause','Ask which click they had to replay and enlarge that moment.'],
      ['Write a precise title','Name the software, task and result. State the version in the description.'],
      ['Make a follow-up','Choose a real question from a viewer. Recheck the original guide after interface changes.']),
    phase('Review publishing rules','Separate time saved editing from any money the channel earns.',...youtubeRules)
  ],
  decisions:[videoChoice,rights,repeat],
  prompt:'Turn this transcript of my screen recording [text] into short chapter headings. Keep supplied timestamps, flag missing clicks and list labels a human needs to compare with the screen.',
  offers:youtubeOffers,sources:youtube
};
pilots['faceless-youtube-channel'] = {
  title:'Faceless YouTube demonstrations',
  description:'Build a hands-only tutorial around a real household problem. Show the entire process and use AI to spot missing steps in your narration.',
  buyer:'A viewer organizing a shallow drawer',problem:'The organizer looks right in a photo but catches on the drawer frame.',
  tools:['Phone camera','Measuring tape','Video editor','YouTube Studio'],skills:['Overhead filming','Storytelling','Video editing'],
  channels:['YouTube search','Home organization communities'],
  ask:'Show a viewer your hands-only clip and ask which three measurements they would take before ordering an organizer.',
  phases:[
    phase('Frame the problem','Film the drawer opening, interior and clearance using your own materials.',
      ['Show the snag','Open the drawer and show exactly what catches.'],
      ['Measure the space','Keep the tape visible while reading width, depth and clearance at the narrowest point.'],
      ['Check the fit','Use a paper mockup before recommending any particular organizer.'],
      ['Check the frame','Remove personal mail and reflections. Keep the scale readable on a phone.']),
    phase('Make the edit useful','Watch the tutorial without sound.',
      ['Write captions','Pair each measurement with the correct shot and unit.'],
      ['Explain the failure','Show why exterior dimensions alone gave the wrong answer.'],
      ['Check a fresh viewer','Ask someone to repeat the test on their own drawer and describe what was missing.'],
      ['Plan the next video','Use an unanswered question about dividers or clearances instead of repeating the same template.']),
    phase('Review the channel','Confirm rights and eligibility before forecasting income.',...youtubeRules,
      ['Disclose compensation','If you earn a commission, explain it in the video and near the link. Use the platform’s disclosure features where applicable.'])
  ],
  decisions:[videoChoice,repeat],
  prompt:'Review this original drawer-fitting script [text]. List missing measurements, shots a viewer needs to see, and claims that go beyond the test. Suggest plain captions using only the supplied numbers.',
  offers:youtubeOffers,sources:[...youtube,ftc]
};

// The canonical site also includes longer, reviewed worksheets for these
// examples. Only extend those editions, never the superseded bulk templates.
const worksheetTitles = {
  'amazon-kdp-low-content':'Plan a reader test',
  'fiverr-ai-pro-stack':'Draft a Fiverr Gig for one product demo',
  'daily-cashflow-stack':'Prepare a blank log',
  'prompt-marketplace':'Write a listing for an original prompt'
};
const pilotEstimates = {
  // Trial hours per week and out-of-pocket budget, using equipment already owned.
  'youtube-automation':[3,6,25], 'faceless-youtube-channel':[3,6,25],
  'ugc-product-reviews':[2,5,25], 'tiktok-shop-seller':[3,6,30],
  'amazon-kdp-low-content':[4,8,50], 'etsy-digital-downloads':[2,5,25],
  'prompt-marketplace':[2,4,25], 'fiverr-ai-pro-stack':[3,6,25],
  'ai-voice-service':[3,6,25]
};
function estimate(id) {
  if (id === 'daily-cashflow-stack') return {startupCost:'$0',budgetMin:0,budgetMax:0,weeklyMin:0.5,timeCommitment:'30 minutes for one test',timeToStart:'1 day'};
  const [weeklyMin,weeklyMax,budgetMax] = pilotEstimates[id];
  return {
    weeklyMin, timeCommitment:weeklyMin+'-'+weeklyMax+' hours/week',
    budgetMin:0, budgetMax, startupCost:'$0-$'+budgetMax+' for practice with existing equipment',
    timeToStart:'1 week for a sample'
  };
}
function applyPilot(book, pilot) {
  const { title, description, buyer, problem, tools, skills, channels, ask, phases, decisions, prompt, offers, sources } = pilot;
  const existing = worksheetTitles[book.id] && book.resources.aiPrompts?.[0]?.task === worksheetTitles[book.id]
    ? book.resources : {};
  return {
    ...book, title, description, tools, skills, offers, ...estimate(book.id),
    audience:{role:buyer,painPoints:[problem]},
    customerPlan:{primaryChannels:channels,launchStrategy:ask,firstCustomerTactics:[followUps[book.id]]},
    steps:phases.map(p=>p.name),
    phases:[...phases,review],
    resources:{
      ...existing,
      aiPrompts:[{task:'Try this with an example',prompt},...(existing.aiPrompts || [])],
      decisionTrees:existing.decisionTrees || decisions,
      validationSources:sources.map(source)
    }
  };
}

const introductions = {
  'ai-business-consultant':'Time one repetitive task at a small business. Compare a manual version with an AI-assisted version including review, corrections and software costs.',
  'ghostwriting-agency':'Interview a founder about a real customer question. Draft two LinkedIn openings in their voice and get approval for the facts and final wording.',
  'domain-expertise-courses':'Turn one routine from your field into a short paid lesson. Give a learner a realistic mistake to catch and observe their next attempt.',
  'online-courses':'Teach a small group one concrete skill. Run a live practice session before recording lessons or buying a course platform.',
  'self-publishing':'Write an original nonfiction chapter and have a reader try the exercise. '+discloseBook,
  'affiliate-marketing':'Compare two products on one real task. Explain any commission near the recommendation and track credited purchases, reversals and time spent updating the comparison.',
  'ai-app-builder':'Prototype a booking screen that flags duplicate reservations. Demonstrate it with invented customer records before quoting a production build.',
  'ai-wrapper-saas':'Test a focused software subscription on one repeated task. Compare a manual sample with a prototype and estimate the cost of each use, including support.',
  'validate-in-a-weekend':'Show prospective customers one mockup and a price. Ask who would schedule a paid trial before spending money on ads or development.',
  'ai-reseller-operator':'Turn photos and verified measurements into a draft resale listing. Check condition, sold prices, fees and shipping before choosing a price.',
  'amazon-fba-operator':'Evaluate one product using current supplier quotes and Amazon fulfillment fees. Include storage, returns and unsold stock before placing an order.',
  'niche-brand-ecommerce':'Test an original product design with one community. Price a sample, packaging, fulfillment and returns before ordering stock.',
  'ai-tutor':'Prepare a practice question for one learner, verify the answer yourself and ask the learner to explain the correction in their own words.',
  'ai-coaching':'Run a short team workshop on a single work task. Use fictional inputs, practice a review step and ask a participant to repeat the task independently.',
  'ai-research-analyst':'Compare three vendors against a buyer’s requirements. Use AI to organize the table and verify every feature, price and date against the original source.',
  'ai-seo-agency':'Review a business’s search queries and improve one page that misses a customer question. Track clicks and qualified inquiries after the change.',
  'ai-career-services':'Tailor an applicant’s résumé to a real job opening. Map every claim to evidence, get approval for edits and protect the applicant’s private information.',
  'ai-sales-outreach':'Help a business define its ideal customer and prepare a small set of relevant, individually reviewed introductions for permitted channels.',
  'ai-crm-followup-specialist':'Find inquiries missing a next step in a sample CRM export. Flag duplicates, check communication preferences and draft follow-ups for human approval.',
  'local-biz-marketing-agency':'Help a local business improve one service page. Verify service boundaries, prices and availability, then track qualified requests.',
  'experience-based-consulting':'Use your experience to help a client make one operational decision. Compare two options, identify tradeoffs and document the next step.',
  'virtual-assistant':'Turn approved meeting notes into a list of owners, deadlines and questions. Verify each assignment before sharing the draft.',
  'ai-proposal-specialist':'Turn one approved brief into a proposal checklist. Map requirements to evidence and flag dates, costs and commitments that need sign-off.',
  'ai-sop-builder':'Turn one approved demonstration into a procedure. Ask someone new to run it and mark the points where they needed help.'
};

const followUps = {
  'amazon-kdp-low-content':'Show the revised proof to a reunion organizer. Ask how many copies the family would actually use at the proposed price.',
  'etsy-digital-downloads':'Ask the baker to try the next pickup without your help. Offer the tested PDF at one stated price and record their answer.',
  'fiverr-ai-pro-stack':'When a matching brief arrives, describe the specific edit you would make and confirm the source length before quoting.',
  'prompt-marketplace':'Offer a paid version with three sample inputs. Ask whether the maker prefers the template or a completed listing service.',
  'daily-cashflow-stack':'Compare the first session against another use of that half hour before signing up elsewhere.',
  'tiktok-shop-seller':'Ask which item or measurement a shopper wants compared next. Check whether the linked listing already answers the question.',
  'ugc-product-reviews':'Offer a short pilot for one product and one channel. Ask the shop to confirm intended usage and the review deadline.',
  'ai-voice-service':'Send the authorized excerpt and a correction log privately. Ask whether the author wants a quote for a full chapter.',
  'youtube-automation':'Invite a viewer to send the next error message without private data. Use it to plan another original demonstration.',
  'faceless-youtube-channel':'Ask what viewers tried before finding the video. Test a follow-up around the most useful missing step.'
};

// Smaller revisions retain the rest of each guide’s task and example library.
// These records are fresh JSON objects, processed once before either export.
export function refreshPlaybook(book) {
  const id = book.id;
  if (pilots[id]) book = applyPilot(book, pilots[id]);
  else if (introductions[id]) book.description = introductions[id];
  const plan = book.customerPlan, r = book.resources;
  for (const group of r.toolComparisons || []) {
    for (const tool of group.options || []) {
      if (!tool.bestFor) tool.bestFor = group.category;
    }
  }
  const addSource = entry => (r.validationSources ??= []).push(source(entry));
  const revise = (stage, index, title, description, deliverable) => {
    book.phases[stage].tasks[index] = {title,description,deliverable};
  };
  switch (id) {
    case 'affiliate-marketing':
      r.whatItTakes = 'Run a fair test with the same inputs in both products. Readers need to see what failed, who should skip the purchase and which terms could change. Budget time for retesting and checking the links.';
      book.steps = ['Identify a buying decision you can test.','Compare two tools on identical inputs.','Read current program rules and disclose compensation.','Report strengths, drawbacks and renewal prices.','Review credited sales, reversals and broken links.'];
      plan.launchStrategy = 'Show a reader the same task in both products. Include a reason to choose neither.';
      plan.firstCustomerTactics = ['Ask which difference matters enough to pay for.','Check permitted channels and attribution rules before applying.','Place a plain-language commission disclosure next to the recommendation.'];
      book.phases[0].tasks[2].tools = ['Awin','Impact','Direct brand programs'];
      r.toolComparisons[0].recommendation = 'Choose a program for a product you have tested. Check channel, region and eligibility rules first.';
      r.toolComparisons[0].options[3] = {name:'Awin',bestFor:'Looking up current advertiser programs'};
      r.commonMistakes[5] = {mistake:'Letting comparisons go stale',why:'Prices, links and renewal terms change.',prevention:'Date the comparison and schedule a link and price check.'};
      r.decisionTrees[0].options[0] = {choice:'Written comparison',pickIf:'Readers need to check several features side by side.',nextStep:'Document one test and recheck terms before each update.'};
      addSource(ftc);
      break;
    case 'newsletter-automation':
      r.decisionTrees[0].options[2].nextStep = 'Check whether a brand or network such as Awin or Impact allows links in email. Disclose commissions next to the recommendation.';
      break;
    case 'high-ticket-affiliate':
      plan.launchStrategy = 'Compare total costs over a year. Check renewal, refund and commission reversal terms directly and disclose compensation before the links.';
      plan.firstCustomerTactics[0] = 'Ask a buyer what would make the cheaper option a better fit. Test that scenario first.';
      r.decisionTrees[1].options[0] = {choice:'Recurring software referral',pickIf:'Customers continue to use the product and the program pays on eligible renewals.',nextStep:'Verify the commission period and check for cancellations, caps and excluded plans.'};
      addSource(ftc);
      break;
    case 'self-publishing':
      plan.launchStrategy = 'Ask a first-time workshop organizer to complete one planning exercise from the draft. Note missing examples and verify all sources before scheduling the launch.';
      book.steps[1] = 'Draft your own chapter and track sources, permissions and AI use.';
      revise(1,0,'Draft and document the chapter',discloseBook,'One original chapter and a record of sources and rights');
      revise(2,3,'Invite honest feedback','Ask readers what was unclear. Avoid incentives, review swaps or requests for positive ratings.','A revision list based on actual reader comments');
      addSource(kdp);
      break;
    case 'ai-business-consultant':
      book.steps = ['Select one repeat task and define a quality check.','Time comparable manual and assisted attempts.','Include review, mistakes and software costs.','Present the result even if the manual version wins.','Agree on a separate scope before implementation.'];
      plan.launchStrategy = 'Ask an owner which task they recently had to redo. Offer to compare two versions on fictional records.';
      plan.firstCustomerTactics = ['Prepare a before-and-after example with invented inputs.','Ask the reviewer which errors would make the result unusable.','Offer a fixed-scope comparison including a recommendation to stop if warranted.'];
      plan.contentIdeas = ['When the review takes longer than the draft','A sample audit with invented records'];
      revise(0,1,'Compare net time','Subtract assisted work and review from the baseline. Allow negative savings. Separate estimated time value from actual cash savings.','A comparison including software and correction costs');
      book.phases[1] = phase('Test the service','Show the limits of one measured comparison.',
        ['Agree on scope','Set a fee or explicitly agree to a demonstration. Keep customer records out of unapproved tools.'],
        ['Compare attempts','Time both versions with the same quality standard. Record any errors that would block use.'],
        ['Explain uncertainty','Report sample size and limitations. Ask before sharing results outside the business.'],
        ['Offer a decision','Ask whether to revise, stop, or quote a limited implementation with a named reviewer.']);
      break;
    case 'ghostwriting-agency':
      plan.launchStrategy = 'Ask a founder about a mistake they corrected. Agree on what can be recorded or processed before interviewing.';
      plan.contentIdeas = ['Two openings for the same story','How an interview becomes a checked LinkedIn post'];
      plan.firstCustomerTactics = ['Write two versions of your own story as a sample.','Ask one founder to select the opening that sounds more like them.','Quote one complete post with a fact check and an approval round.'];
      book.steps = ['Agree on a topic and permissions.','Capture one specific decision and its consequence.','Draft two opening lines using only approved notes.','Verify facts, remove private details and ask the author to approve the final post.'];
      revise(0,2,'Build a permissioned sample','Use your own experience or an approved interview. Ask separately for permission to use client work in your portfolio.','A checked sample post');
      break;
    case 'domain-expertise-courses':
      plan.launchStrategy = 'Teach a supervisor how to spot a missing handoff in a fictional order. Ask them to fix a different order without coaching before proposing team training.';
      revise(2,1,'Check learner outcomes','Collect honest feedback after a second practice attempt. Ask permission before publishing a specific, accurate outcome.','A learner-approved example or a private revision note');
      break;
    case 'online-courses':
      r.decisionTrees[0].options[2].pickIf = 'Learners want a self-paced course and you have time to moderate a community.';
      break;
    case 'ai-coaching':
      book.phases[2].tasks[0].description = 'Turn the most difficult exercise into a self-paced lesson. Budget for questions, software changes and updates.';
      break;
    case 'ai-app-builder':
      plan.launchStrategy = 'Show a studio manager a mock booking conflict. Ask them to resolve it and identify any missing information.';
      plan.firstCustomerTactics = ['Ask for a recent example without personal details.','Test the same time slot twice using fictional bookings.','Quote a prototype separately from hosting, integration, testing and ongoing support.'];
      plan.contentIdeas = ['A duplicate booking warning in action','What a prototype leaves out of the production quote'];
      break;
    case 'ai-wrapper-saas':
      book.steps = ['Choose one repeated task.','Compare a manual example with a small prototype.','Check access controls, errors and costs on invented data.','Offer one buyer a scoped trial with clear cancellation terms.'];
      break;
    case 'photography':
      book.offers[0].features[2] = 'Track actual licenses and ongoing portfolio costs';
      break;
    case 'coach-ai-twin-business':
      book.audience.painPoints[2] = 'Learners need practice between human-led sessions.';
      plan.contentIdeas[1] = 'A coaching question that needs a human response';
      break;
    case 'amazon-fba-operator':
      book.steps[1] = 'Compare landed cost, selling fees, storage and returns against a realistic selling price.';
      plan.contentIdeas[4] = 'Why a promising product failed the margin test';
      break;
    case 'digital-products-empire':
      revise(3,2,'Test one Pinterest preview','Show the real product solving one task. Track outbound clicks and completed sales separately.','One measured listing preview');
      addSource(etsy);
      break;
    case 'mcp-config-consultant':
      plan.firstCustomerTactics[0] = 'Show a read-only demonstration using fictional data and explain where the owner must approve access.';
      revise(2,3,'Prepare a configuration example','Use placeholders for credentials. Document permissions, setup checks and ongoing maintenance.','A sanitized example and setup notes');
      break;
    case 'aiautomation-growth':
      plan.contentIdeas[2] = 'A quote follow-up test that stops when a price is missing';
      break;
    case 'insurance-growth':
      plan.contentIdeas[1] = 'How to check the contact details on a local agency page';
      break;
    case 'realestate-growth':
      plan.contentIdeas[0] = 'What a home buyer needs to see on a neighborhood page';
      break;
    case 'servicebiz-growth':
      plan.firstCustomerTactics[2] = 'Show a sample request for honest feedback and explain how to measure replies.';
      break;
  }
  return book;
}
