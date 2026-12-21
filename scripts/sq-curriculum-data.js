/* ==========================================================================
   SPEAKQUEST CURRICULUM, DAILY VOCAB & INFINITY CONVERSATIONS DATA ENGINE
   - 10x Courses (4 Tracks x 40 Modules across 10 Level Stages = 160 Lessons)
   - 10x Topics  (4 Tracks x 30 Modules across 10 Level Stages = 120 Lessons)
   - Daily Word Stream (Level-free calendar Word of the Day + 60 Practical Words)
   - Infinity Conversations Generator (10,000+ everyday combinations + Custom)
   - Rich Detailed Practice Speaking Deck (48 Curated + Endless Everyday Prompts)
   ========================================================================== */
(function initSpeakQuestContentData() {
  const SCENE_IMGS = [
    'assets/speakquest/hero_banner_exact.png',
    'assets/speakquest/course_cafe_clean.png',
    'assets/speakquest/lesson_video_clean.png',
    'assets/speakquest/conv_airport_clean.png',
    'assets/speakquest/topic_work_clean.png',
    'assets/speakquest/welcome_hero_clean.png'
  ];

  // Helper: converts compact tuple specs into full structured Lesson Modules
  function makeMod(id, stageIdx, modOffset, tuple) {
    const [title, situation, dialogue, practice, polite, casual, dont, doIt, tip, p1, m1, p2, m2, takeArr] = tuple;
    return {
      id,
      stage: stageIdx, // 1..10
      title,
      sceneImg: SCENE_IMGS[(stageIdx + modOffset) % SCENE_IMGS.length],
      durationMin: 4 + (stageIdx % 3),
      situation,
      dialogue,
      practice,
      tones: { polite, casual },
      commonFix: { dont, doIt },
      tip,
      vocabSpotlight: [
        { phrase: p1, meaning: m1 },
        { phrase: p2, meaning: m2 }
      ],
      takeaways: takeArr
    };
  }

  // Stage themes (Levels 2 through 10) for 10x expansion across Courses & Topics
  const EXPANSION_SEEDS = [
    // Level 2: Phone Calls, Recharge & OTPs
    {
      stageLabel: 'Level 2: Phone & Mobile',
      items: [
        ['Receiving Unfamiliar Calls', 'Answering an unknown delivery or bank call calmly', 'Hello, may I know who is calling? Good morning, this is Rahul from Express Courier. Could you please speak slowly—my signal is weak here? Sure, I am calling to confirm your address near Sector Ten.', 'May I know who is speaking and how I can help?', 'Hello, may I ask who is calling and regarding what matter?', 'Hi, who is this speaking?', 'Who talking? Tell fast!', 'Hello, may I know who is calling?', 'Start calls calmly with "May I know who is calling?" before sharing details.', 'Signal is weak', 'Mobile voice is breaking due to poor network.', 'Regarding what matter', 'Polite way to ask why someone called.', ['Ask caller identity politely first', 'Mention poor network calmly', 'Never share bank OTPs on unknown calls']],
        ['Mobile Recharge & Data Plan', 'Asking at a mobile shop why internet stopped working', 'Excuse me, my mobile data stopped working even after recharging yesterday. Let me check your SMS confirmation! Here is the recharge message on my phone. Got it—only the top-up went through, not your monthly pack.', 'I recharged yesterday, but my mobile data is not working.', 'Excuse me, could you help check why my data plan has not activated?', 'Hey, my net is not working after recharge—can you check once?', 'Net finish after recharge put!', 'My internet is still not working even after recharging.', 'Keep your SMS confirmation open on screen so shop staff can spot the plan issue fast.', 'Activated', 'Started working on your phone network.', 'Monthly pack', 'Calling + internet plan valid for 28 or 30 days.', ['Explain what happened clearly in past tense', 'Show confirmation SMS at the counter', 'Confirm validity dates cleanly']],
        ['Putting Someone on Hold', 'Asking a caller to wait 30 seconds while you grab a pen', 'Hi, can you note down your consumer number for the bill? Wait one second please, let me find a pen and paper! Take your time—I am right here on the line. Okay, ready—please tell me the number slowly.', 'Please hold on for a moment while I grab a pen.', 'Could you please hold for ten seconds while I check that file?', 'Hold on a second, let me grab a pen!', 'Stop phone, I am finding pen.', 'Could you hold on for a moment, please?', 'Say "Could you hold on for a moment?" instead of putting the phone down silently.', 'Hold on a moment', 'Wait briefly on the call without hanging up.', 'Ready—go ahead', 'Tells the caller you are ready to listen or write.', ['Give callers a clear 10-second warning', 'Thank them for waiting when returning', 'Say digits slowly in groups of three']],
        ['Ending a Call Politely', 'Wrapping up a phone inquiry without sounding abrupt', 'Okay, your parcel will reach between four and six PM today. Thank you so much for confirming the timing! Is there anything else I can assist with? No, that is everything—thanks again and have a safe ride!', 'Thank you for confirming—that is all I needed today!', 'Thank you kindly for your help today. Have a pleasant afternoon!', 'Thanks a lot, that covers everything—talk later!', 'Okay cut the phone now!', 'Thanks for your help—I will let you go now.', 'Always end calls with a warm "Thank you for confirming" rather than hanging up mid-sentence.', 'Confirm the timing', 'Double-check the exact hour promised.', 'Have a safe ride', 'Kind closing phrase especially for delivery or cab riders.', ['Repeat final timing once to avoid mix-ups', 'Close with gratitude before ending', 'Keep tone warm on the final word']]
      ]
    },
    // Level 3: Electricity, Water, Rent & Home Utilities
    {
      stageLabel: 'Level 3: Bills & Utilities',
      items: [
        ['Calling an Electrician or Plumber', 'Reporting a leaking tap or tripped MCB switch', 'Hello, our kitchen sink pipe has started leaking steadily. Where do you live, and is water overflowing? Floor two, Flat 2B—we shut the main valve, can you come by five? Yes, I will bring a new washer around four-thirty.', 'Our kitchen pipe is leaking—when is the earliest you can come?', 'Hello, could you visit today around four PM to repair a leaking kitchen tap?', 'Hi bhaiya, our kitchen tap is leaking badly—can you drop by today?', 'Water falling full kitchen, come urgent!', 'The pipe is leaking—could you visit this afternoon?', 'Say clearly if you already shut off the valve so the repair person knows how urgent it is.', 'Shut the main valve', 'Turned off the water supply to stop flooding.', 'Earliest you can come', 'Respectful way to check the technician’s availability.', ['State exact flat/landmark plus what is broken', 'Ask about visiting charges upfront', 'Confirm approximate arrival hour']],
        ['Checking High Electricity Bill', 'Asking the billing office why this month’s bill jumped', 'Excuse me, our electricity bill doubled this month even though usage was normal. May I check your meter number and last month reading? Yes, here is my consumer number—could there be an average billing error? Let me verify the meter photo right away.', 'Our bill seems much higher than usual—could you check the meter reading?', 'Excuse me, could we verify our meter reading? This month’s bill looks higher.', 'Hi, our bill came double this month—can you check if reading was estimated?', 'Why bill coming double? Mistake happened!', 'There seems to be a jump in this month’s bill—could we recheck the reading?', 'Using "seems higher than usual" invites cooperation instead of defensiveness.', 'Meter reading', 'Exact number units shown on the electric meter.', 'Estimated bill', 'Calculated average instead of actual meter check.', ['Carry previous month bill when visiting counters', 'Say "Could we verify the reading?" calmly', 'Ask for written correction slip if revised']],
        ['Paying Rent & Asking Receipt', 'Confirming monthly rent paid by UPI with landlord', 'Good evening uncle, I have just transferred this month’s rent by UPI. Thank you! Did the message reach your phone yet? Yes, I received it—let me WhatsApp the rent confirmation receipt right away. Thank you, having it helps for office tax records!', 'I have transferred this month’s rent—could you confirm once you receive it?', 'Good evening sir, I have sent the monthly rent via UPI. Kindly confirm receipt.', 'Hi, just sent the rent on UPI—let me know once it shows on your end!', 'Rent money pushed, give paper receipt.', 'I have transferred the rent—please confirm when it shows in your account.', 'Always mention "for office/tax records" cleanly when requesting rent receipts.', 'Transferred via UPI', 'Sent digitally straight from your bank app.', 'Confirm receipt', 'Ask gently whether money arrived safely.', ['Confirm payment smoothly without nagging', 'Request confirmation for records politely', 'Save transaction IDs in a monthly folder']],
        ['Gas Cylinder & Water Supply Inquiry', 'Checking apartment water timings or gas delivery status', 'Excuse me, has the morning water tank supply started in Block C yet? It started five minutes ago on low pressure for ground floor first. Okay, thank you! Also, did our booked cooking gas cylinder arrive at the gate? Yes, the delivery van is parked near Gate One.', 'Has the morning water supply started yet, or is there maintenance?', 'Excuse me, could you let me know what time water supply resumes today?', 'Hey, has the water motor been switched on yet?', 'Water finish, motor on put please.', 'Has the water supply been switched back on yet?', 'Use "switched back on" cleanly when talking about power, fans, pumps, or motors.', 'Switched back on', 'Turned on again after a cut or maintenance.', 'Low pressure', 'Weak water flow reaching upper floors slowly.', ['Ask about maintenance timing calmly', 'Check gate logs politely with guards', 'Report pump/lift faults using flat numbers']]
      ]
    },
    // Level 4: Clinic, Pharmacy & Family Health
    {
      stageLabel: 'Level 4: Clinic & Pharmacy',
      items: [
        ['Booking a Clinic Token', 'Asking reception when the doctor sees evening walk-in patients', 'Good evening! Does Dr. Verma have a walk-in token open right now? Yes, token number eighteen—Wait time is roughly twenty-five minutes. Thank you, I will sit right over here—could you call my name loudly if I step out for water? Sure, no problem at all.', 'What is the approximate wait time for Dr. Verma right now?', 'Good evening, may I take an appointment token for Dr. Verma, please?', 'Hi, how long is the wait for Dr. Verma right now?', 'How much late doctor coming? Give number fast.', 'Could I get a token and know the approximate wait time?', 'Always ask "What is the approximate wait time?" so you can plan calmly.', 'Approximate wait time', 'Roughly how many minutes before your turn comes.', 'Walk-in token', 'Queue slip for patients arriving without prior online booking.', ['Confirm fee & wait time calmly at reception', 'Ask cleanly if follow-up visits are free within 5 days', 'Stay patient when clinics run behind schedule']],
        ['Explaining Symptoms Clearly', 'Telling the doctor exact duration & symptoms calmly', 'What brings you in today? I have had a sore throat and mild fever since Tuesday evening. Have you had any cough or loss of appetite? A dry cough at night, mostly after lying down.', 'I have had a sore throat and mild fever since Tuesday.', 'Good morning Doctor, I have been experiencing a sore throat and mild fever since Tuesday.', 'Doc, my throat has been hurting since Tuesday with a slight fever.', 'I am having fever from two days.', 'I have had a fever for two days (since Tuesday).', 'Use "I have had... for 2 days" or "since Tuesday"—never "I am having from...".', 'Mild fever', 'Low-grade body warmth rather than high spike.', 'Since Tuesday', 'Exact starting day ("since" for start day, "for" for count of days).', ['State start day + main 2 symptoms in one breath', 'Mention medicine allergies right away', 'Say "after lying down" or "after meals" accurately']],
        ['Checking Medicine Dosage at Pharmacy', 'Confirming whether tablets go before or after meals', 'Here are your three prescribed medicines. Should I take this white tablet before breakfast or after dinner? Take the yellow capsule after lunch, and the white pill before breakfast—shall I write it on the strip? Yes please, writing AM/PM on the back helps a lot!', 'Should I take these tablets before meals or after eating?', 'Excuse me, could you write the exact morning and night timing on the tablet strip?', 'Should this go before food or after food—can you mark the packet?', 'Write how much eat pill morning night.', 'Could you please mark whether each tablet goes before or after meals?', 'Always ask the chemist to write "B/F" (before food) or "A/F" (after food) cleanly on strips.', 'Before / after meals', 'Exact timing around food so pills do not upset your stomach.', 'Expiry date', 'Date stamped on strips showing medicine safety.', ['Check dosage timing twice before leaving the counter', 'Confirm expiry dates on sealed bottles', 'Ask clearly if drowsy after taking cough syrup']],
        ['Calling in Sick Respectfully', 'Messaging or calling your workplace when unwell', 'Good morning sir, I am running a high fever today and the doctor advised one day of rest. Sorry to hear that—please rest and take care! I have shared today’s urgent customer list with Neha so nothing stops. Appreciate your planning—message tomorrow morning how you feel.', 'I am unwell with a fever today and have handed over urgent tasks to Neha.', 'Good morning, I am unwell with a fever today and need one day of rest. Neha has my urgent notes.', 'Morning! Down with fever today—shared today’s urgent list with Neha, will check back tomorrow.', 'Fever came, today I absent.', 'I am unwell today and need to take a sick day—my urgent tasks are covered.', 'Always say who is covering your urgent work when calling in sick—bosses value responsibility.', 'Down with a fever', 'Natural, clear way to say you caught a fever.', 'Covered / Handed over', 'Shared key duties with a teammate before resting.', ['Inform early before shift start', 'Name the teammate handling urgent items', 'Update the next morning cleanly']]
      ]
    },
    // Level 5: Delivery Riders, Guards, Repairs & Neighbors
    {
      stageLabel: 'Level 5: Delivery & Neighborhood',
      items: [
        ['Guiding a Lost Delivery Rider', 'Giving unmistakable landmark directions over phone', 'Sir, Google Maps stopped near the school—where do I turn? Keep the government school on your left and drive fifty meters straight to the red medical store. Okay, I see the medical store! Great—take the narrow lane right beside it to Building Five.', 'Keep the school on your left and stop by the medical store.', 'Walk fifty meters past the school and turn into the lane next to the medical store.', 'Go just past the school—you will spot the medical shop, turn right there!', 'Left turn side, building come near!', 'Keep the school on your left and turn right next to the medical store.', 'Pick stationary bright landmarks (medical shop, ATM, temple) instead of just street names.', 'Keep ... on your left', 'Clear spatial cue drivers understand immediately.', 'Right beside it', 'Immediately adjacent without any other gap.', ['Describe 1 landmark per step, never all turns at once', 'Use "meters" or "1-minute walk" clearly', 'Stay on line until they spot the gate']],
        ['Apartment Society Notice / Visitor Pass', 'Approving a relative or repair technician at the security gate', 'Hello sir, a carpenter named Ramesh is at the main gate for Flat 4C. Yes, please send him up—I booked him for kitchen cabinet repair. Should I ask him to carry his tool bag via the service lift? Yes, thank you—tell him fourth floor, last door on the left.', 'Yes, I am expecting him—please let him in and direct him to Floor 4.', 'Hello, yes, I booked that carpenter visit—please issue a visitor pass and send him up.', 'Yeah, he is coming to my flat—send him up to 4C, thanks!', 'Tell open gate carpenter come up.', 'I am expecting him—please send him up to the fourth floor.', 'Guards juggle dozens of entries—state your flat number and confirm clearly.', 'I am expecting him', 'Confirms the visitor is invited and approved.', 'Service lift', 'Separate elevator used for heavy tools, parcels, and workers.', ['Confirm flat number cleanly on intercom', 'Mention whether parcel stays at gate or goes upstairs', 'Thank security staff politely']],
        ['Borrowing Tools or Help Next Door', 'Asking a neighbor calmly for a screwdriver or spare key help', 'Hi aunty, sorry to disturb—do you happen to have a spare screwdriver for five minutes? Sure, let me check our kitchen drawer—star head or flat head? Just a regular flat one for a loose plug! Here you go, return it whenever you are done.', 'Sorry to bother you—could I borrow a screwdriver for five minutes?', 'Hello, sorry to trouble you—do you happen to have a screwdriver I could use briefly?', 'Hey neighbor, quick favor—do you have a screwdriver I could borrow for five minutes?', 'Give screwdriver 2 minute, urgent plug loose.', 'Sorry to disturb you—could I borrow a screwdriver for a few minutes?', 'Opening with "Sorry to bother you, do you happen to..." makes favors warm and polite.', 'Do you happen to have', 'Polite, pressure-free way to ask if someone owns an item.', 'Whenever you are done', 'Reassuring reply meaning no rush to return right away.', ['State how short a time you need it ("for five minutes")', 'Return borrowed items promptly with a thank-you', 'Keep tone light and appreciative']],
        ['Handling Noise Politely With Neighbors', 'Requesting late-night quiet calmly without arguing', 'Hi neighbor, hope everything is well—could I ask a quick small favor? Of course, what is up? My parents are sleeping early tonight before an early train—would you mind lowering the speaker slightly after ten? Oh, my apologies—we did not realize it carried upstairs!', 'Could you please lower the music volume slightly after ten PM?', 'Excuse me, would you mind turning the volume down a little tonight? We have an early train.', 'Hey friend, mind turning the speaker down a bit? My parents are trying to sleep.', 'Stop loud DJ sound! Full disturb sleeping!', 'Excuse me, would you mind lowering the volume a little after ten?', 'Explain your reason calmly ("early train / elders sleeping")—people rarely push back against kindness.', 'Would you mind + -ing', 'Softest request form for sensitive apartment situations.', 'Carried upstairs', 'Sound traveling through walls or ceilings accidentally.', ['Keep voice calm and friendly, never shout', 'Share a real human reason rather than accusing', 'Thank them genuinely once lowered']]
      ]
    },
    // Level 6: Bus, Train, Metro & Road Commute
    {
      stageLabel: 'Level 6: Public Transit & Roads',
      items: [
        ['Buying Metro Tokens or Recharging Card', 'Checking fare and platform direction at ticket counter', 'One return token for Rajiv Chowk metro station, please. That will be sixty rupees—would you prefer a smart card for discounts? Let me just take two tokens today, which platform goes towards Kashmere Gate? Platform two downstairs on your right!', 'Could I get a return token, and which platform goes north?', 'One return token to Rajiv Chowk, please. Could you tell me which platform to board?', 'Two tokens for Rajiv Chowk, and which side is the train going?', 'One going coming ticket give fast.', 'One return token, please—and which platform should I take?', 'Ask "Which side / platform goes towards..." naming the major terminal station.', 'Return token / card', 'Two-way trip ticket saving you a second queue later.', 'Smart card', 'Rechargeable transit card giving 10% faster entry.', ['Count change quickly before stepping aside from queue', 'Confirm terminal station direction clearly', 'Keep QR/token ready before reaching exit gate']],
        ['Checking Train Platform & Coach Position', 'Asking a railway announcement guard where S4 coach stops', 'Excuse me, is Train 12951 arriving on Platform Three? Yes, it is running about ten minutes behind schedule. Where does Coach S4 stop along the platform? Walk past the tea stall near indicator board six!', 'Could you tell me where Coach S4 stops on Platform Three?', 'Excuse me, is the train on time, and near which indicator board does Coach S4 stop?', 'Hey, where does S4 coach halt on Platform Three?', 'Train late? Where S4 compartment stay?', 'Is the train on time, and where will Coach S4 stop?', 'Look for overhead electronic coach boards—saying "indicator board" gets instant precision.', 'Running behind schedule', 'Polite phrase meaning the train is slightly late.', 'Indicator board', 'Digital sign hanging above platforms showing coach numbers.', ['Check arrival timing & platform together', 'Stand near the right indicator board early with family', 'Ask Fellow passengers cleanly before boarding']],
        ['Negotiating Fair Auto / E-Rickshaw Fare', 'Agreeing clearly on auto price before getting inside', 'Bhaiya, how much will you charge to go to Civil Hospital? Eighty rupees—traffic near the flyover is heavy right now. Would sixty-five work since it is just two kilometers? Let us settle on seventy and jump right in!', 'How much to Civil Hospital? Would seventy rupees work?', 'Hello, what would the fare be to Civil Hospital by meter or fixed rate?', 'Bhaiya, will you go to Civil Hospital for seventy rupees?', 'Take 50, too much high rate you asking!', 'That seems a bit high—could we settle on seventy rupees?', 'Always agree on fare BEFORE putting bags inside so there is zero awkwardness at drop-off.', 'Settle on...', 'Mutually agree on a fair middle price calmly.', 'By meter', 'Fair city-regulated rate calculated automatically.', ['Ask price + confirm landmark before sitting inside', 'Stay calm and smile if negotiating ten rupees', 'Carry twenty and fifty rupee notes for smooth change']],
        ['Asking Safely When Lost at Night', 'Asking a shopkeeper or guard instead of stranded spots', 'Excuse me sir, is this the right road towards Main Bus Stand? Actually, you turned one lane too early—walk back to the traffic light and turn left. Is there plenty of lighting and e-rickshaws on that road? Yes, plenty of buses and brightly lit shops!', 'Could you point me back towards the main brightly lit road to the bus stand?', 'Excuse me, am I headed the right way for the Main Bus Stand? Could you guide me back?', 'Hey brother, which way connects back to the Main Bus Stand road?', 'I lost! Show bus stand way!', 'Excuse me, I seem to have missed the turn—how do I reach the main road?', 'Asking a bright open shopkeeper or security guard is always clearest and safest.', 'Missed the turn', 'Natural way to say you walked past or took the wrong street.', 'Brightly lit road', 'Well-lit busy main street with public transport.', ['Verify direction from open shops or uniformed guards', 'Double-check whether walking distance vs auto is smarter', 'Say thank you warmly before moving on']]
      ]
    },
    // Level 7: School Admissions, Teacher PTM & Youth Future
    {
      stageLabel: 'Level 7: School, PTM & Learning',
      items: [
        ['Inquiring About School Admission', 'Asking the school office about forms, fees & timings', 'Good morning, we recently moved nearby and would like to inquire about Class Five admission. Welcome! Admissions open next week—here is our brochure and fee schedule. What documents do we need to bring with the form? Copy of birth certificate, transfer certificate, and two photos.', 'Could you share the admission dates, fee details, and required documents?', 'Good morning, I would like to inquire about admission availability and required documents for Class Five.', 'Hi, when do admissions open for Class Five and what papers do we need?', 'Child admit karna forms give date fee tell.', 'Could you tell me when admissions open and which documents are needed?', 'Listing all three questions together ("dates, fees, and documents") saves two trips back to the counter.', 'Required documents', 'Official papers needed for admission or verification.', 'Transfer certificate', 'School leaving paper issued by the previous school.', ['Ask about school timings and transport bus routes', 'Collect a printed fee sheet clearly', 'Note submission deadline right on the brochure']],
        ['Speaking Calmly at Parent-Teacher Meeting', 'Asking constructively how to help your child improve', 'Good morning ma’am, how is Rohan picking up Math and Reading this term? He participates well in class, though he rushes his spelling words. How can we help him slow down at home? Spend ten relaxed minutes checking his rough notebook after dinner!', 'What are Rohan’s strengths, and how can we help him improve at home?', 'Good morning ma’am, could you share how Rohan is progressing and where we can support him?', 'Hi ma’am! How is Rohan doing in class, and anything we should practice at home?', 'Tell teacher what complaint coming my boy!', 'Where does he need extra practice this term?', 'Replacing "complaint" with "where does he need extra practice?" builds an instant team with teachers.', 'Picking up', 'How easily someone is learning a new skill.', 'Support him at home', 'Daily family habits that help school progress.', ['Hear strengths before asking what needs practice', 'Ask for 1 small 10-minute home exercise', 'Share politely if child feels shy in class']],
        ['Requesting Bonafide Certificate / Leave Letter', 'Asking the college or school clerk for a document or 2-day leave', 'Excuse me sir, I need a bonafide student certificate to open a bank scholarship account. Sure, fill out this pink slip with your roll number. How many working days will it take to be signed? Collect it from Window Two on Thursday afternoon.', 'Could I apply for a bonafide certificate—how many days will it take?', 'Excuse me sir, I need a bonafide certificate for my scholarship bank account. Where should I submit this?', 'Hi, I need a study certificate for my bank account—which window handles that?', 'Make school certificate fast for scholarship.', 'Could you guide me on the form for a student certificate and when to collect it?', 'Say WHY you need the certificate ("for bank scholarship / bus pass") so clerks hand you the right format.', 'Bonafide certificate', 'Official letter confirming someone is an active student.', 'Working days', 'Office open days excluding Sundays and public holidays.', ['Write roll number and date cleanly', 'Confirm exact collection day and window number', 'Keep photocopies before submitting originals']],
        ['Helping Elders With Phone & English Forms', 'Explaining an online OTP or pension/form step patiently to parents', 'Wait Dad, do not tap that green pop-up—that is just an advertisement! Oh, how do I find the real Download button? Scroll down past the ad box; look for the purple button that says Confirm. Got it, thanks for showing me slowly without rushing!', 'Take your time—tap this purple button after reading the amount cleanly.', 'Dad, ignore the pop-up box and wait for the four-digit bank SMS before tapping Confirm.', 'Hold on—skip that green ad, scroll down a tiny bit, and tap the purple button!', 'Why you tap wrong always? Give phone me!', 'Hold on a second—let me show you step by step so it stays easy next time.', 'Respectful patience builds confidence when teaching parents banking apps, UPI, or English forms.', 'Ignore the pop-up', 'Warning elders not to click misleading internet ads.', 'Step by step', 'Breaking a confusing screen into simple calm clicks.', ['Warn calmly about fake ads and scam links', 'Explain WHY before tapping Confirm', 'Check the recipient name aloud before paying']]
      ]
    },
    // Level 8: First Job, Shift Ethics, Leave & Workplace Growth
    {
      stageLabel: 'Level 8: Workplace & Career',
      items: [
        ['Answering Why You Left Your Last Job', 'Explaining a job switch positively without criticizing past bosses', 'I see you worked at City Mart for two years—why are you looking for a change? I learned billing and inventory well there, and now I want a steady day shift where I can grow further in customer care. That makes complete sense! Could you manage morning nine-to-six shifts comfortably? Yes, easily.', 'I learned great billing skills there, and now I am seeking steady growth.', 'I appreciated my learning experience there and am now looking for long-term growth opportunities.', 'I enjoyed working there, just looking for a steady day shift and room to grow.', 'Last boss too rude, salary very late!', 'I learned a lot in my previous role and am now ready for new growth.', 'Never speak poorly of former bosses—frame every switch around learning and growth.', 'Room to grow', 'Chance to learn new skills and earn promotions.', 'Steady shift', 'Consistent daily working hours.', ['Keep reasons positive, short, and forward-looking', 'Show openness to morning or rotational shifts', 'Highlight one real skill you bring on Day 1']],
        ['Asking Politely About Salary & Shift Timing', 'Confirming pay date, deductions & weekly off before accepting', 'We would love to have you join from Monday! Thank you so much—before I confirm, could you clarify the monthly take-home pay and which day is our weekly off? Gross pay is eighteen thousand, paid on the fifth, and Tuesdays are your weekly off.', 'Thank you! Could you confirm the take-home pay date and weekly off day?', 'I am excited to join! Could you briefly confirm the monthly salary date and shift hours?', 'Great news! Just checking—when is salary credited and which day is our weekly off?', 'How much money in hand giving? Sunday free or no?', 'Could you confirm the monthly take-home pay, credit date, and weekly off?', 'Wait until an offer is on the table, then ask about take-home pay calmly and professionally.', 'Take-home pay', 'Final salary credited to bank after standard deductions.', 'Weekly off', 'Your guaranteed paid rest day each week.', ['Ask pay date + weekly off cleanly in one sentence', 'Check if uniform, travel, or lunch allowance applies', 'Thank the manager before ending the call']],
        ['Requesting Urgent Family Leave', 'Asking supervisor respectfully for 1–2 days off with smooth cover', 'Good morning sir, a close family wedding came up in my hometown on Friday—could I take Thursday and Friday off? Have you checked who can handle your morning billing counter? Yes, Pooja already agreed to swap shifts with me for those two days! Okay, send a quick two-line message on the group and approved.', 'Could I request two days off next week? Pooja agreed to cover my counter.', 'Good morning sir, I need to attend an urgent family function—may I request two days leave? Coverage is arranged.', 'Morning! Any chance I can swap Thursday–Friday with Pooja for a family function?', 'I going village tomorrow, work cannot do!', 'Could I take leave on Thursday and Friday? I have already arranged shift coverage.', 'Presenting the solution ("Pooja agreed to swap shifts") makes leave approval effortless.', 'Swap shifts', 'Trade duty days fairly with a willing coworker.', 'Arrange coverage', 'Ensure your desk is never left unattended.', ['Give as much advance notice as possible', 'Sort out shift cover beforehand whenever possible', 'Confirm return date clearly']],
        ['Reporting a Workplace Mistake Honestly', 'Taking responsibility calmly and offering a fast fix', 'Excuse me ma’am, I noticed I entered wrong PIN code 110045 on two morning courier labels. Thanks for catching it right away—have the vans left yet? Not yet, the rider is still loading outside, so I can reprint corrected labels in two minutes! Good job staying attentive—fix both now.', 'I spotted a small entry error on two labels and am fixing it right away.', 'Ma’am, I noticed an error on two morning labels—I caught it before dispatch and am fixing both now.', 'Hey, caught a typo on two labels—fixing them right now before the rider leaves!', 'Mistake happened by other computer slow!', 'I noticed a small error on two entries—I am correcting them right now.', 'Owning a mistake early with a ready solution earns deep trust from managers.', 'Caught it before dispatch', 'Noticed an issue before parcels left the building.', 'Right away', 'Fixing something immediately without waiting to be asked.', ['Never hide small errors that grow bigger later', 'Present fix step in the same breath as the mistake', 'Double-check entries calmly afterward']]
      ]
    },
    // Level 9: Bank KYC, UPI Fails, ATM & Official Desk
    {
      stageLabel: 'Level 9: Banking, UPI & Docs',
      items: [
        ['Handling a Debited Failed UPI Payment', 'Filing a clean bank inquiry without panicking', 'Excuse me sir, I paid four hundred rupees via UPI an hour ago—the shopkeeper got a failed alert, yet money got debited from my bank. Let me see the SMS alert and merchant name! Here is the twelve-digit UPI reference number. Usually it auto-reverses in 48 hours; fill this quick form just in case.', 'My UPI payment failed at the shop, yet my account got debited.', 'Excuse me, an amount was debited on a failed UPI payment—could you track this reference number?', 'Hi, my UPI showed failed at the shop, but money got cut from my bank.', 'Money thiefed by UPI machine, give cash back now!', 'My account was debited for a failed UPI transfer—here is the reference ID.', 'Keep screenshots of failed status + 12-digit UTR/reference ID ready before reaching Counter 1.', 'Debited', 'Money subtracted from your bank account.', 'Auto-reverses', 'Money returned automatically back into your balance.', ['Bring screenshot + 12-digit UTR reference number', 'Ask politely for a complaint ticket number', 'Check if auto-reversal happens in 24–48 hours']],
        ['Updating Bank KYC / Aadhaar Link', 'Asking clearly which originals and photocopies Counter 2 needs', 'Good morning, I got an SMS saying my bank account needs a KYC update. Let me check your passbook—did you change your address or phone number recently? No, same address; I brought my original Aadhaar, PAN card, and two signed copies. Perfect, sign this KYC box and counter three will verify in ten minutes.', 'I received a KYC reminder—I brought original ID and signed copies.', 'Good morning, I am here for a routine KYC update. Could you guide me to the right form?', 'Hi, got a KYC SMS—here are my Aadhaar, PAN copies, and passbook.', 'Do my KYC paper passbook fast!', 'I received a KYC SMS—could you check if my copies and form are complete?', 'Carrying 2 self-attested (signed) photocopies + originals saves huge waiting time at banks.', 'Self-attested copy', 'Photocopy signed across the bottom by you.', 'Verify the original', 'Clerk compares photocopies against real ID cards.', ['Bring originals plus 2 signed copies + pen', 'Ask calmly whether phone OTP is needed at desk', 'Collect stamped acknowledgement slip if given']],
        ['Stuck Card or Zero Cash at ATM', 'Reporting an ATM machine issue cleanly to bank staff', 'Excuse me, I tried withdrawing two thousand rupees at your lobby ATM—the machine made a counting noise, showed no cash, and did not dispense anything. Did it print a slip or send an SMS alert? Yes, it says "Transaction timed out"—I want to log a safety note inside. Smart move—let me note the ATM ID and time right now.', 'The ATM timed out without giving cash—I want to log the time and slip.', 'Excuse me, the lobby ATM timed out without dispensing cash—could we log this note please?', 'Hey, your ATM did not give cash after deducting—can we write down the slip number?', 'ATM ate my rupee, pay me right now counter!', 'The ATM timed out without dispensing cash—here is the slip and exact time.', 'Note the exact clock minute and ATM sticker ID printed above the screen before walking inside.', 'Timed out', 'Transaction canceled midway due to slow response.', 'Did not dispense cash', 'Exact banking phrase meaning notes never came out.', ['Photograph ATM error screen or slip immediately', 'Note exact minute + ATM ID code on cabinet', 'Lodge note inside branch or official helpline same day']],
        ['Spotting & Refusing Scam Calls', 'Cutting off fake KYC/lottery calls firmly in plain English', 'Hello sir, your account is blocking tonight unless you tell me the six-digit OTP coming right now! Hold on—I know banks never ask for OTPs or PINs over phone. I will visit my branch directly. If you do not tell right now, card blocks permanently! Hang up cleanly and dial official bank number yourself.', 'Banks never ask for OTP or PIN over phone—I will visit my branch directly.', 'I do not share OTPs or PINs on phone calls. I will verify directly at my home branch.', 'Nope—real banks never ask for OTPs. Disconnecting now.', 'Wait sir why block?! My OTP 482910 save account please!', 'I never share OTPs on phone calls—I will visit my bank branch directly.', 'Any caller creating false panic ("tonight / urgent block") and demanding an OTP or screen-share app is 100% a scammer.', 'Screen-share scam', 'Tricking users into installing remote apps to steal money.', 'Official helpline', 'Number printed ONLY on back of your own ATM card or passbook.', ['Hang up immediately on urgency + OTP demands', 'Never install unknown APK or remote apps', 'Visit branch directly if genuinely unsure']]
      ]
    },
    // Level 10: Civic Fluency, Consumer Rights & Everyday Mastery
    {
      stageLabel: 'Level 10: Real-World Mastery',
      items: [
        ['Returning a Defective Appliance Under Warranty', 'Presenting invoice & warranty calmly for a free repair or swap', 'Excuse me, this electric kettle stopped heating within twenty days of buying it. Do you carry the original purchase bill and warranty card? Yes, both are right here, and there is no physical damage—may I get a direct replacement under your 30-day policy? Let our technician inspect it for five minutes and we will replace it.', 'This item stopped working within twenty days—may I request warranty service?', 'Excuse me, this appliance developed a fault within the warranty period. Here is the invoice.', 'Hi, this kettle stopped heating after three weeks—here is my bill for warranty exchange.', 'Bad duplicate kettle sold! Give money return shout!', 'This appliance stopped heating within warranty—here is my original bill.', 'Firm + calm tone ("no physical damage + here is invoice") resolves warranty replacements much faster than anger.', 'Original invoice / bill', 'Printed or PDF tax receipt proving date of purchase.', 'Direct replacement', 'Brand-new unit handed over instead of weeks of repair.', ['Never discard box or bill for first 30 days', 'Show no physical damage first cleanly', 'Request a written service job sheet if kept for repair']],
        ['Comparing Two Offers / Quotations Smartly', 'Asking clear practical questions before spending hard-earned money', 'Thank you for explaining this health policy. Could you list what is covered from Day 1 versus what has a two-year waiting period, in writing please? Certainly, let me highlight the exact two exclusions on page two. And is there any hidden renewal fee after year one? Zero hidden fees—what you see here is final.', 'Could you summarize all waiting periods and hidden fees in writing?', 'Thank you for the details. Before deciding, could you put all exclusions and fees in writing?', 'Sounds good, just put every waiting period and total yearly cost in writing so I can check at home.', 'Okay nice nice, where I put signature?', 'Before I sign anything, could I take a copy home to compare options carefully?', 'Never sign financial, loan, or insurance papers in a rush—always ask "Could I take a copy home tonight?"', 'Waiting period', 'Months before certain health or warranty claims become active.', 'Hidden fee / Exclusions', 'Extra costs or conditions missing from initial promises.', ['Ask "What is NOT covered?" on every policy or EMI plan', 'Always request numbers in writing on company letterhead/SMS', 'Sleep overnight before major financial commitments']],
        ['Explaining Your Opinion Calmly in a Group', 'Disagreeing respectfully in society, community, or office meetings', 'Earlier someone suggested locking the park gate at seven PM. In my view, seven is too early for working folks returning after office—could we keep it open until nine instead? I see your point, though residents worry about late noise. What if we close at nine and post a clear quiet-hours notice?', 'I see your point, though closing at nine helps commuters too.', 'I understand the concern about noise; however, keeping the gate open until nine helps commuters safely.', 'Fair point about noise—maybe nine PM works better for working folks if we add a quiet sign?', 'No! Seven PM very stupid idea, nobody agree!', 'I understand that concern, though keeping it open until nine could balance both sides.', 'Validate the other group’s worry ("I understand the concern about noise") before offering a compromise.', 'I understand the concern', 'Shows maturity and stops listeners from getting defensive.', 'Middle ground / Compromise', 'Balanced solution giving both sides what matters most.', ['Use "I understand your point, though..." before disagreeing', 'Propose a concrete small trial ("Let us test for two weeks")', 'Keep voice steady and concise']],
        ['Speaking English Proudly Every Single Day', 'Staying fearless even when accents vary or words take a second', 'Sometimes I hesitate because I worry my grammar is not book-perfect! Remember—even fluent speakers care far more about clear meaning and polite warmth than textbook perfection. True! Every small daily conversation builds my confidence step by step. Speak calmly at your own pace, and your fluency grows naturally!', 'Clarity and warmth always matter much more than textbook perfection!', 'Thank you for encouraging me—I am practicing ten minutes every day so speaking feels natural.', 'You know what, daily practice really works—I already feel way calmer speaking in shops and calls!', 'My English very weak, better I stay quiet.', 'I am improving step by step—speaking clearly beats staying silent!', 'Nobody laughs at someone speaking clearly and kindly—practice out loud ten minutes every day!', 'Clear meaning beats perfection', 'True everyday fluency is about being understood calmly.', 'Own pace', 'Speaking slightly slower reduces mistakes and boosts authority.', ['Speak at a comfortable steady pace—never rush', 'Fix one common slip a day without overthinking', 'Celebrate every real call, counter, or interview handled cleanly!']]
      ]
    }
  ];

  // Expand Courses (4 tracks -> 40 modules each = 160 total) & Topics (4 tracks -> 30 modules each = 120 total)
  function buildTrackModules(baseModules, targetCount, prefix, topicFlavor) {
    const out = baseModules.map((m, idx) => ({ ...m, stage: 1, modNum: idx + 1 }));
    let seedStageIdx = 0;
    let modCursor = out.length;
    while (out.length < targetCount) {
      const seed = EXPANSION_SEEDS[seedStageIdx % EXPANSION_SEEDS.length];
      const stageNum = Math.floor(out.length / (targetCount === 40 ? 4 : 3)) + 1;
      for (let i = 0; i < seed.items.length && out.length < targetCount; i++) {
        // Pick deterministic varied rotation per track flavor so all 8 tracks feel distinct
        const rotatedIdx = (i + topicFlavor) % seed.items.length;
        const tuple = seed.items[rotatedIdx];
        modCursor++;
        const nextMod = makeMod(`${prefix}_${modCursor}`, stageNum, modCursor, tuple);
        nextMod.stageLabel = seed.stageLabel;
        nextMod.modNum = modCursor;
        out.push(nextMod);
      }
      seedStageIdx++;
    }
    return out;
  }

  // Build 60-word Practical Daily Vocabulary Stream (NO difficulty levels — daily rotating word + where used + 3 real examples!)
  const DAILY_VOCAB_STREAM = [
    {
      id: 'dv_1', word: 'Receipt', phonetic: '/rɪˈsiːt/', meaning: 'A printed or digital slip proving you paid for an item or bill.',
      whereUsed: 'Shop counters, UPI payments, medicine shops, warranty returns & rent records',
      examples: [
        'Excuse me, could I get a printed <strong>receipt</strong> for this repair?',
        'Always check your <strong>receipt</strong> to make sure nothing was billed twice.',
        'Please save a screenshot of the UPI <strong>receipt</strong> for your warranty.'
      ],
      commonFix: { dont: 'Give me money paper bill proof.', doIt: 'Could I have the receipt / bill, please?' }
    },
    {
      id: 'dv_2', word: 'Confirm', phonetic: '/kənˈfɜːm/', meaning: 'Double-check or verify a time, booking, address, or payment safely.',
      whereUsed: 'Train tickets, delivery calls, bank transfers, supervisor deadlines & hotel rooms',
      examples: [
        'I am calling just to <strong>confirm</strong> if our parcel will arrive before six PM.',
        'Could you <strong>confirm</strong> on WhatsApp once the rent arrives?',
        'Let us <strong>confirm</strong> which platform the express train reaches.'
      ],
      commonFix: { dont: 'Make sure tell double check yes-no.', doIt: 'Could you please confirm the final timing?' }
    },
    {
      id: 'dv_3', word: 'Landmark', phonetic: '/ˈlændmɑːk/', meaning: 'An easy-to-spot shop, temple, school, or gate people use to find a street.',
      whereUsed: 'Guiding auto drivers, food/parcel delivery riders, plumbers & visiting relatives',
      examples: [
        'The red medical store right outside Gate Two is our easiest <strong>landmark</strong>.',
        'Keep the petrol pump as your <strong>landmark</strong> and turn into the next lane.',
        'Could you tell me one nearby <strong>landmark</strong> so the auto reaches fast?'
      ],
      commonFix: { dont: 'Near one famous building sign spot.', doIt: 'Is there a clear landmark near your lane?' }
    },
    {
      id: 'dv_4', word: 'Affordable', phonetic: '/əˈfɔːdəbl/', meaning: 'Reasonably priced so ordinary families can pay without strain.',
      whereUsed: 'Comparing rent, school fees, clinic charges, phone recharge plans & daily shopping',
      examples: [
        'We found an <strong>affordable</strong> family clinic just ten minutes from home.',
        'Cotton shirts at that corner shop are durable and <strong>affordable</strong>.',
        'Looking for an <strong>affordable</strong> monthly data plan with steady calls.'
      ],
      commonFix: { dont: 'Low-class cheap money rate.', doIt: 'Very reasonable and affordable!' }
    },
    {
      id: 'dv_5', word: 'Delayed', phonetic: '/dɪˈleɪd/', meaning: 'Running behind its promised time or arriving later than scheduled.',
      whereUsed: 'Trains, buses, flights, courier tracking, doctor appointments & salary dates',
      examples: [
        'Our morning train is <strong>delayed</strong> by twenty minutes due to fog.',
        'Sorry—my delivery got <strong>delayed</strong> in heavy rain near the bridge.',
        'If the bus is <strong>delayed</strong> further, let us share an auto.'
      ],
      commonFix: { dont: 'Train coming back-late time.', doIt: 'The train is delayed by twenty minutes.' }
    },
    {
      id: 'dv_6', word: 'Exchange', phonetic: '/ɪksˈtʃeɪndʒ/', meaning: 'Swap an item for a different size, color, or non-faulty piece.',
      whereUsed: 'Clothes stores, shoe shops, damaged appliances & defective charger swaps',
      examples: [
        'I have the original bill—may I <strong>exchange</strong> this jacket for a medium?',
        'Within seven days, does this store allow a size <strong>exchange</strong>?',
        'We had to <strong>exchange</strong> the kettle because the switch stuck on Day 2.'
      ],
      commonFix: { dont: 'Return take another fresh change back.', doIt: 'Could I exchange this for a larger size?' }
    },
    {
      id: 'dv_7', word: 'Debited', phonetic: '/ˈdebɪtɪd/', meaning: 'Money subtracted out of your bank account during a payment or ATM withdrawal.',
      whereUsed: 'Bank counters, UPI errors, ATM cash failures & customer support helplines',
      examples: [
        'My UPI failed at the counter, yet four hundred rupees got <strong>debited</strong>.',
        'Check your SMS alert to see if the amount was <strong>debited</strong> twice.',
        'Money got <strong>debited</strong> at the ATM even though zero notes came out.'
      ],
      commonFix: { dont: 'Money ate and went out bank.', doIt: 'The amount was debited without going through.' }
    },
    {
      id: 'dv_8', word: 'Refund', phonetic: '/ˈriːfʌnd/', meaning: 'Money returned back to your bank or wallet after a canceled or double payment.',
      whereUsed: 'Failed UPI payments, canceled train tickets, wrong orders & defective goods',
      examples: [
        'Since the order was canceled, how many days does a <strong>refund</strong> take?',
        'Please share the complaint ticket number for my double-charge <strong>refund</strong>.',
        'My ticket auto-canceled, and the <strong>refund</strong> credited in three days.'
      ],
      commonFix: { dont: 'Money return back give me.', doIt: 'When will the refund reflect in my account?' }
    },
    {
      id: 'dv_9', word: 'Available', phonetic: '/əˈveɪləbl/', meaning: 'In stock, free to meet, or ready for use right now.',
      whereUsed: 'Clinic appointments, shop stock checks, window seats, room bookings & work calls',
      examples: [
        'Is Dr. Sharma <strong>available</strong> for a walk-in token around six PM?',
        'Excuse me, is this cotton kurta <strong>available</strong> in size large?',
        'I will be <strong>available</strong> on call right after my lunch break at two.'
      ],
      commonFix: { dont: 'Doctor inside sitting free now?', doIt: 'Is the doctor available for consultation now?' }
    },
    {
      id: 'dv_10', word: 'Schedule', phonetic: '/ˈʃedjuːl/', meaning: 'Fixed daily timetable of buses, classes, clinic hours, or office shifts.',
      whereUsed: 'Railway inquiries, work shift rosters, school exam dates & delivery windows',
      examples: [
        'Let me check my shift <strong>schedule</strong> before confirming Sunday plans.',
        'Because of rain, the bus <strong>schedule</strong> shifted fifteen minutes.',
        'What is the evening clinic <strong>schedule</strong> on Saturdays?'
      ],
      commonFix: { dont: 'Time-table timing working list.', doIt: 'Could you share the evening schedule?' }
    },
    {
      id: 'dv_11', word: 'Urgent', phonetic: '/ˈɜːdʒənt/', meaning: 'Requiring immediate attention right away because delay causes trouble.',
      whereUsed: 'Plumbing leaks, hospital reception, boss leave calls & lost ATM card blocks',
      examples: [
        'Sorry to disturb late—we have an <strong>urgent</strong> water leak in the bathroom.',
        'My parent needs an <strong>urgent</strong> checkup; could we request the next turn?',
        'If your card is missing, call the <strong>urgent</strong> helpline to freeze it.'
      ],
      commonFix: { dont: 'Too much fast-fast hurry emergency!', doIt: 'Could you help quickly—it is a bit urgent?' }
    },
    {
      id: 'dv_12', word: 'Approximate', phonetic: '/əˈprɒksɪmət/', meaning: 'Roughly close to the real number or time, not 100% exact.',
      whereUsed: 'Hospital wait times, electrician visits, auto fares & repair quotes',
      examples: [
        'What is the <strong>approximate</strong> repair cost before we start changing parts?',
        'Could you give an <strong>approximate</strong> arrival time for the parcel?',
        'Our clinic wait time is an <strong>approximate</strong> twenty minutes.'
      ],
      commonFix: { dont: 'How much little more-less estimate exact?', doIt: 'What is the approximate cost / wait time?' }
    },
    {
      id: 'dv_13', word: 'Reschedule', phonetic: '/ˌriːˈʃedjuːl/', meaning: 'Move an appointment, delivery, or meeting cleanly to another time or day.',
      whereUsed: 'Doctor visits, courier deliveries, job interviews & plumber appointments',
      examples: [
        'Nobody is home today—could we <strong>reschedule</strong> the delivery for tomorrow?',
        'Because I caught a mild fever, I need to <strong>reschedule</strong> my interview.',
        'Would it be alright to <strong>reschedule</strong> our plumber visit to ten AM?'
      ],
      commonFix: { dont: 'Shift cancel do next time put.', doIt: 'Could we reschedule our appointment to Friday?' }
    },
    {
      id: 'dv_14', word: 'Clarify', phonetic: '/ˈklærɪfaɪ/', meaning: 'Explain or confirm a rule cleanly so zero confusion stays.',
      whereUsed: 'Salary deductions, school fee slips, bank KYC rules & shift timings',
      examples: [
        'Could you <strong>clarify</strong> whether this tablet goes before or after food?',
        'I wanted to <strong>clarify</strong> the monthly water bill share with the landlord.',
        'Before I sign, let me <strong>clarify</strong> the weekly off day.'
      ],
      commonFix: { dont: 'Make clear my doubt confusion.', doIt: 'Could I clarify one quick detail?' }
    },
    {
      id: 'dv_15', word: 'Reliable', phonetic: '/rɪˈlaɪəbl/', meaning: 'Always keeps promises and delivers honest, steady results you can trust.',
      whereUsed: 'Job interviews, recommending mechanics/tutors & picking steady transit',
      examples: [
        'I am punctual and <strong>reliable</strong>—I never leave a customer desk unattended.',
        'Morning metro trains are much more <strong>reliable</strong> during monsoon rains.',
        'Our neighborhood electrician is honest, skilled, and very <strong>reliable</strong>.'
      ],
      commonFix: { dont: 'Good trusting man never cheat.', doIt: 'He is honest and completely reliable.' }
    },
    {
      id: 'dv_16', word: 'Deposit', phonetic: '/dɪˈpɒzɪt/', meaning: 'Money handed in to a bank account OR held safely upfront as rent security.',
      whereUsed: 'Rental house agreements, bank cash counters & LPG gas cylinder bookings',
      examples: [
        'How much security <strong>deposit</strong> is needed before shifting into this flat?',
        'I need to <strong>deposit</strong> five thousand rupees into my savings account.',
        'Is the room security <strong>deposit</strong> refundable when we vacate cleanly?'
      ],
      commonFix: { dont: 'Extra advance stay keeping money.', doIt: 'Is the security deposit fully refundable?' }
    },
    {
      id: 'dv_17', word: 'Balance', phonetic: '/ˈbæl.əns/', meaning: 'Amount left in your bank account, mobile recharge, or remaining after partial pay.',
      whereUsed: 'Bank passbooks, phone validity checks, tailor/carpenter part-payments & leave days',
      examples: [
        'I paid five hundred advance—the remaining <strong>balance</strong> is due after delivery.',
        'Always verify your account <strong>balance</strong> once the UPI refund clears.',
        'Could you tell me my remaining casual leave <strong>balance</strong> this month?'
      ],
      commonFix: { dont: 'Remaining balance amount left behind cash.', doIt: 'I will clear the remaining balance on delivery.' }
    },
    {
      id: 'dv_18', word: 'Temporary', phonetic: '/ˈtem.pə.rər.i/', meaning: 'Lasting only for a short time while something permanent gets fixed.',
      whereUsed: 'Part-time jobs, water tank repairs, temporary bus routes & clinic dressings',
      examples: [
        'Water supply will use the backup line as a <strong>temporary</strong> fix until Friday.',
        'He took a <strong>temporary</strong> festive shop shift before joining college.',
        'Could you share a <strong>temporary</strong> receipt until the printer works?'
      ],
      commonFix: { dont: 'Only for 2 days adjustment half-time.', doIt: 'We set up a temporary arrangement until Friday.' }
    },
    {
      id: 'dv_19', word: 'Priority', phonetic: '/praɪˈɒr.ə.ti/', meaning: 'The most important task or patient that needs handling ahead of others.',
      whereUsed: 'Hospital lines, manager task lists, urgent deliveries & elderly assistance',
      examples: [
        'Please treat senior citizen tickets as top <strong>priority</strong> at the counter.',
        'Which of these three customer reports is our highest <strong>priority</strong> today?',
        'Helping children stay calm during exams is always a family <strong>priority</strong>.'
      ],
      commonFix: { dont: 'First important number one work do.', doIt: 'What is our top priority before lunch?' }
    },
    {
      id: 'dv_20', word: 'Convenient', phonetic: '/kənˈviː.ni.ənt/', meaning: 'Easy, comfortable, and fitting smoothly without wasting effort or time.',
      whereUsed: 'Scheduling plumber/delivery visits, calling elders & choosing commute stops',
      examples: [
        'Would five PM be a <strong>convenient</strong> time to drop by with the keys?',
        'Having a grocery shop around the corner is super <strong>convenient</strong>.',
        'Please call whenever it feels <strong>convenient</strong> after your shift ends.'
      ],
      commonFix: { dont: 'Good easy adjustment time for you?', doIt: 'What time would be convenient for you?' }
    },
    {
      id: 'dv_21', word: 'Verify', phonetic: '/ˈver.ɪ.faɪ/', meaning: 'Check carefully whether an ID, spelling, amount, or PIN is 100% accurate.',
      whereUsed: 'Delivery PINs, bank KYC desks, Aadhaar name spellings & store bills',
      examples: [
        'Please <strong>verify</strong> the phone number aloud before recharging.',
        'The guard had to <strong>verify</strong> the visitor pass with Flat 3B first.',
        'Always <strong>verify</strong> the receiver’s name on screen before entering your UPI PIN!'
      ],
      commonFix: { dont: 'Re-see correct spelling check twice.', doIt: 'Let me verify your name and number first.' }
    },
    {
      id: 'dv_22', word: 'Accommodate', phonetic: '/əˈkɒm.ə.deɪt/', meaning: 'Make room or adjust a rule politely to help fit someone’s need.',
      whereUsed: 'Train seat changes, doctor emergency slots, work shift swaps & guest stays',
      examples: [
        'Even on short notice, the clinic tried to <strong>accommodate</strong> my grandfather early.',
        'Could you <strong>accommodate</strong> our luggage inside the front boot space?',
        'Thank you for adjusting the roster to <strong>accommodate</strong> my exam morning!'
      ],
      commonFix: { dont: 'Please adjust little fit place do.', doIt: 'Could you possibly accommodate an earlier slot?' }
    },
    {
      id: 'dv_23', word: 'Precaution', phonetic: '/prɪˈkɔː.ʃən/', meaning: 'A sensible early step taken to avoid illness, rain trouble, or scams.',
      whereUsed: 'Doctor advice, monsoon travel, wiring safety & bank password habits',
      examples: [
        'As a <strong>precaution</strong>, keep one small umbrella in your bag all July.',
        'What dietary <strong>precautions</strong> should Dad follow with his blood-pressure pill?',
        'Never share screen-access links—it is a basic digital <strong>precaution</strong>.'
      ],
      commonFix: { dont: 'Careful safety stop trouble rule.', doIt: 'Are there any precautions I should follow?' }
    },
    {
      id: 'dv_24', word: 'Symptom', phonetic: '/ˈsɪmp.təm/', meaning: 'A physical sign on your body (cough, fever, dizziness) showing illness.',
      whereUsed: 'Explaining health calmly at clinics, medical stores & family calls',
      examples: [
        'Besides mild fever, have you noticed any other <strong>symptoms</strong> since Monday?',
        'Tell the doctor your main <strong>symptom</strong> clearly in one short sentence.',
        'Wait before stopping tablets even if <strong>symptoms</strong> fade after two days.'
      ],
      commonFix: { dont: 'Body sickness signal problem showing.', doIt: 'My main symptoms are a sore throat and mild fever.' }
    },
    {
      id: 'dv_25', word: 'Appreciated', phonetic: '/əˈpriː.ʃi.eɪ.tɪd/', meaning: 'Gratefully valued; warmly recognized when someone went out of their way.',
      whereUsed: 'Thanking delivery riders in rain, helpful neighbors, nurses & teammates',
      examples: [
        'Your help carrying those heavy grocery bags upstairs is truly <strong>appreciated</strong>!',
        'Riding safely through heavy rain—thank you, it is much <strong>appreciated</strong>.',
        'Thanks for staying five minutes extra to close my KYC form—really <strong>appreciated</strong>!'
      ],
      commonFix: { dont: 'Very much thankful feeling nice.', doIt: 'Your help today is truly appreciated!' }
    },
    {
      id: 'dv_26', word: 'Punctual', phonetic: '/ˈpʌŋk.tʃu.əl/', meaning: 'Arriving right on time—never leaving coworkers or clients waiting.',
      whereUsed: 'First-job interviews, school attendance, client pickups & opening counters',
      examples: [
        'My biggest workplace strength is staying calm, honest, and <strong>punctual</strong>.',
        'Being <strong>punctual</strong> on Day 1 leaves a rock-solid impression on any manager.',
        'Our morning school van driver is always polite and <strong>punctual</strong>.'
      ],
      commonFix: { dont: 'Coming fast exact clock time always.', doIt: 'I am always punctual and ready before shift starts.' }
    },
    {
      id: 'dv_27', word: 'Alternative', phonetic: '/ɔːlˈtɜː.nə.tɪv/', meaning: 'A practical backup plan or second choice when the first option stops.',
      whereUsed: 'Sold-out trains, out-of-stock medicines, missed buses & weekend backups',
      examples: [
        'Since the morning train is sold out, what is our best <strong>alternative</strong>?',
        'Could you suggest a gentle herbal <strong>alternative</strong> to strong cough syrup?',
        'When Main Road floods, auto drivers take an <strong>alternative</strong> lane.'
      ],
      commonFix: { dont: 'Give second duplicate other way choice.', doIt: 'Do we have an alternative bus or route?' }
    },
    {
      id: 'dv_28', word: 'Negotiate', phonetic: '/nɪˈɡəʊ.ʃi.eɪt/', meaning: 'Discuss prices, rent, or deadlines respectfully to find a fair middle figure.',
      whereUsed: 'Auto fares, house rent agreements, sabzi markets & contractor quotes',
      examples: [
        'It helps to <strong>negotiate</strong> apartment rent politely before signing for a year.',
        'Let us <strong>negotiate</strong> a fair round-trip auto fare before sitting in.',
        'Polite calmness lets you <strong>negotiate</strong> better discounts anywhere.'
      ],
      commonFix: { dont: 'Do fight rate half-cut bargain!', doIt: 'Can we agree on a fair rate together?' }
    },
    {
      id: 'dv_29', word: 'Warranty', phonetic: '/ˈwɒr.ən.ti/', meaning: 'Manufacturer’s free promise to repair or replace faulty goods within a set time.',
      whereUsed: 'Mixer/kettle shops, phone chargers, fans & household electronics counters',
      examples: [
        'This iron carries a two-year <strong>warranty</strong>—does the shop stamp this card?',
        'Always check if liquid spills void the phone <strong>warranty</strong>.',
        'Because it failed under <strong>warranty</strong>, they repaired the fan free!'
      ],
      commonFix: { dont: 'Guarantee paper free changing year.', doIt: 'Is this still covered under its one-year warranty?' }
    },
    {
      id: 'dv_30', word: 'hesitate', phonetic: '/ˈhez.ɪ.teɪt/', meaning: 'Pause nervously out of shyness before speaking or asking a valid question.',
      whereUsed: 'Building spoken courage in banks, classrooms, meetings & shops',
      examples: [
        'Please never <strong>hesitate</strong> to ask someone to repeat an address slowly.',
        'Do not <strong>hesitate</strong> to double-check a store bill if a price looks off.',
        'Used to <strong>hesitate</strong> speaking English, now talks comfortably at work!'
      ],
      commonFix: { dont: 'Don’t shy fear stopping mouth.', doIt: 'Never hesitate to ask politely!' }
    }
  ];

  // Fix casing on dv_30 cleanly
  DAILY_VOCAB_STREAM[29].word = 'Hesitate';

  // Generate 30 extra practical everyday words programmatically? No—let's author 15 more sharp everyday words so every calendar month+ has rich variety (45 distinct handcrafted daily words)!
  DAILY_VOCAB_STREAM.push(
    {
      id: 'dv_31', word: 'Double-check', phonetic: '/ˌdʌb.əlˈtʃek/', meaning: 'Look a second time at details, locks, numbers, or change so zero error happens.',
      whereUsed: 'Closing gas knobs, checking UPI digits, packing school bags & office spreadsheets',
      examples: [
        'Let me <strong>double-check</strong> the apartment lock before we catch the auto.',
        'Always <strong>double-check</strong> the last four digits before pressing Pay.',
        'Thank you for taking a second to <strong>double-check</strong> our grocery bag.'
      ],
      commonFix: { dont: 'Two times see look again.', doIt: 'Let me double-check the address once.' }
    },
    {
      id: 'dv_32', word: 'Maintenance', phonetic: '/ˈmeɪn.tən.əns/', meaning: 'Routine upkeep like lift service, tank cleaning, bike oil changes, or society repairs.',
      whereUsed: 'Apartment WhatsApp groups, bike/car garages, elevator notices & AC cleaning',
      examples: [
        'Lift B is shut for annual <strong>maintenance</strong> until four PM today.',
        'Is monthly society <strong>maintenance</strong> included inside our rent?',
        'Regular scooter <strong>maintenance</strong> prevents sudden breakdowns on flyovers.'
      ],
      commonFix: { dont: 'Monthly repairing clean servicing fee.', doIt: 'Is building maintenance included in the rent?' }
    },
    {
      id: 'dv_33', word: 'Commute', phonetic: '/kəˈmjuːt/', meaning: 'Your regular daily trip traveling back and forth between home and work or college.',
      whereUsed: 'Job interviews ("is office nearby?"), weather chats & metro travel',
      examples: [
        'Taking the morning metro makes my daily <strong>commute</strong> fast and cool.',
        'How long is your one-way <strong>commute</strong> from Sector Ten to office?',
        'Heavy monsoon rain doubled everyone’s evening <strong>commute</strong> today.'
      ],
      commonFix: { dont: 'Daily coming-going office travel journey.', doIt: 'My morning commute takes thirty minutes.' }
    },
    {
      id: 'dv_34', word: 'Eligible', phonetic: '/ˈel.ɪ.dʒə.bəl/', meaning: 'Meeting the official age, income, or document rules to qualify for something.',
      whereUsed: 'School scholarships, bank loans, senior train discounts & job openings',
      examples: [
        'Are senior citizens <strong>eligible</strong> for lower fare on this express train?',
        'Let us check the form rules to see if our son is <strong>eligible</strong> for the scholarship.',
        'Wait—only zero-damage items are <strong>eligible</strong> for a 7-day refund.'
      ],
      commonFix: { dont: 'Proper pass allowed fit person.', doIt: 'Am I eligible for this discount or scheme?' }
    },
    {
      id: 'dv_35', word: 'Signature', phonetic: '/ˈsɪɡ.nə.tʃər/', meaning: 'Your personal handwritten name written on forms, courier slips, or checks.',
      whereUsed: 'Banks, school report cards, courier receipts & apartment rental deeds',
      examples: [
        'Please match your exact passbook <strong>signature</strong> inside this KYC box.',
        'The courier rider needs one quick <strong>signature</strong> before handing over the box.',
        'Remember to get a parent <strong>signature</strong> on the permission slip.'
      ],
      commonFix: { dont: 'Sign name writing put below.', doIt: 'Where should I put my signature on this form?' }
    },
    {
      id: 'dv_36', word: 'Spacious', phonetic: '/ˈspeɪ.ʃəs/', meaning: 'Clean, airy, and roomy enough for a family or bag without feeling cramped.',
      whereUsed: 'Checking rented flats, hotel rooms, auto luggage space & classrooms',
      examples: [
        'The bedroom is bright and <strong>spacious</strong> enough for a desk too.',
        'Is there a more <strong>spacious</strong> corner table for six family members?',
        'Even on a budget, that corner guest house felt surprisingly <strong>spacious</strong>.'
      ],
      commonFix: { dont: 'Big wide empty air space room.', doIt: 'This room is bright and spacious!' }
    },
    {
      id: 'dv_37', word: 'Inquire', phonetic: '/ɪnˈkwaɪər/', meaning: 'Ask politely for facts, prices, timings, or rules at an office or desk.',
      whereUsed: 'School offices, train enquiry windows, bank loans & clinic desks',
      examples: [
        'Good morning—I came to <strong>inquire</strong> about evening computer classes here.',
        'Did you <strong>inquire</strong> at Window One whether tomorrow is a bank holiday?',
        'We called to <strong>inquire</strong> if rooms are free for next weekend.'
      ],
      commonFix: { dont: 'Come asking tell information talk.', doIt: 'I would like to inquire about evening timings.' }
    },
    {
      id: 'dv_38', word: 'Cooperate', phonetic: '/kəʊˈɒp.ə.reɪt/', meaning: 'Work together calmly and helpfully so queues, neighbors, or teams run smoothly.',
      whereUsed: 'Traffic police checks, apartment notices, hospital waits & busy stores',
      examples: [
        'Please stay in single queue and <strong>cooperate</strong> with the platform guard.',
        'Thanks for <strong>cooperating</strong> during the two-hour water tank cleaning!',
        'When coworkers <strong>cooperate</strong>, rush-hour orders finish calmly.'
      ],
      commonFix: { dont: 'Adjust do quiet help fast.', doIt: 'Thank you for your patience and cooperation!' }
    },
    {
      id: 'dv_39', word: 'Guarantee', phonetic: '/ˌɡær.ənˈtiː/', meaning: 'A strong promise that a repair, service, or direct replacement will be honored.',
      whereUsed: 'Battery shops, water purifiers, tailoring fixes & fresh produce stalls',
      examples: [
        'Does this inverter battery come with a three-year free replacement <strong>guarantee</strong>?',
        'Our tailor <strong>guarantees</strong> perfect sleeve alterations within one day.',
        'If anyone promises a 100% lottery prize by SMS, know there is no real <strong>guarantee</strong>!'
      ],
      commonFix: { dont: 'Pakka sure promise hundred percent!', doIt: 'Does it include a written service guarantee?' }
    },
    {
      id: 'dv_40', word: 'Manageable', phonetic: '/ˈmæn.ɪ.dʒə.bəl/', meaning: 'Not overwhelming—easy enough to handle step by step within your budget or time.',
      whereUsed: 'Monthly EMIs, homework plans, work shifts & family travel bags',
      examples: [
        'Ten minutes of English every night is completely <strong>manageable</strong> even after work.',
        'Breaking rent into two payments made shifting much more <strong>manageable</strong>.',
        'Keep luggage <strong>manageable</strong> so elders can climb footbridges easily.'
      ],
      commonFix: { dont: 'Not too heavy possible do easy.', doIt: 'Ten minutes a day is very manageable.' }
    },
    {
      id: 'dv_41', word: 'Patience', phonetic: '/ˈpeɪ.ʃəns/', meaning: 'Staying calm and courteous even when queues, traffic, or phones run slow.',
      whereUsed: 'Bank queues, teaching parents smartphone steps, rush traffic & clinics',
      examples: [
        'Thank you for your <strong>patience</strong> while our server reconnects.',
        'Showing a little <strong>patience</strong> with elders makes learning apps joyful.',
        'Calm <strong>patience</strong> helps you solve billing errors without stress.'
      ],
      commonFix: { dont: 'Keep cool silent wait slowly.', doIt: 'Thank you for your patience today!' }
    },
    {
      id: 'dv_42', word: 'Genuine', phonetic: '/ˈdʒen.ju.ɪn/', meaning: '100% real, original, honest—not fake, duplicate, or a trick.',
      whereUsed: 'Original phone chargers, sincere apologies, spare parts & verified websites',
      examples: [
        'Make sure you buy a <strong>genuine</strong> cable so the battery lasts long.',
        'How do we verify if this helpline SMS is <strong>genuine</strong> or fake?',
        'Customers instantly spot a <strong>genuine</strong> helpful smile.'
      ],
      commonFix: { dont: 'Asli original true company item.', doIt: 'Is this a genuine branded spare part?' }
    },
    {
      id: 'dv_43', word: 'Reminder', phonetic: '/rɪˈmaɪn.dər/', meaning: 'A quick gentle note or alarm helping someone remember a date, bill, or pill.',
      whereUsed: 'Phone alarms, WhatsApp rent check-ins, doctor follow-ups & school fees',
      examples: [
        'Set a calendar <strong>reminder</strong> on the fourth so electricity bills are never late.',
        'Sorry, just a polite <strong>reminder</strong> about tomorrow’s ten AM PTM.',
        'My evening SpeakQuest <strong>reminder</strong> keeps my daily streak alive!'
      ],
      commonFix: { dont: 'Message remember tell again do.', doIt: 'Just sending a polite reminder for tomorrow.' }
    },
    {
      id: 'dv_44', word: 'Substitute', phonetic: '/ˈsʌb.stɪ.tjuːt/', meaning: 'One safe option used cleanly in place of another when something is out of stock.',
      whereUsed: 'Medical stores (asking about generic pills), cooking & shift swaps',
      examples: [
        'If this brand syrup is out of stock, do not buy a <strong>substitute</strong> without asking the doctor.',
        'Jaggery works as a tasty healthy <strong>substitute</strong> in evening ginger tea.',
        'Rohan agreed to act as my <strong>substitute</strong> during Friday’s morning shift.'
      ],
      commonFix: { dont: 'Same-to-same second company medicine give.', doIt: 'Is it safe to take a substitute, or wait for the exact brand?' }
    },
    {
      id: 'dv_45', word: 'Considerate', phonetic: '/kənˈsɪd.ər.ət/', meaning: 'Thoughtful of other people’s rest, comfort, and time around you.',
      whereUsed: 'Lowering phone audio on buses, holding lift doors, letting seniors sit & neighbors',
      examples: [
        'Using earphones on a morning train is a simple, <strong>considerate</strong> habit.',
        'Our neighbor was so <strong>considerate</strong> to hold the lift when she saw our bags.',
        'Thank you for being so <strong>considerate</strong> about quiet study hours!'
      ],
      commonFix: { dont: 'Very nice helping heart mind guy.', doIt: 'That was very considerate of you—thank you!' }
    }
  );

  // Calendar Word-of-the-Day index (cycles freshly every single day!)
  function getTodayVocabIndex() {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now - start;
    const dayOfYear = Math.floor(diff / 86400000);
    return dayOfYear % DAILY_VOCAB_STREAM.length;
  }

  // ==========================================================================
  // INFINITY CONVERSATIONS GENERATOR (Real-Life Everyday Scenarios Ad Infinitum)
  // ==========================================================================
  const INF_POOL = {
    travel: [
      {
        title: 'Catching the Last Metro / Bus',
        sub: 'Ask guards quickly about closing time, platform side & last shuttle.',
        img: 'assets/speakquest/conv_airport_clean.png',
        slots: [
          ['Main Terminal', 'Central Bus Stand', 'Railway Gate 4', 'Metro Violet Line'],
          ['10:45 PM', '11:15 PM', '6:15 AM', '8:40 PM'],
          ['Platform 2', 'Gate B', 'Counter 5', 'Stop No. 3']
        ],
        build: (a, b, c) => ({
          dialogue: `Excuse me, has the ${b} service for ${a} left yet? No, it departs from ${c} in five minutes—hurry downstairs! Can I tap my metro card directly? Yes, scan right at the yellow gate!`,
          phrases: [
            `Excuse me, has the ${b} ride towards ${a} left yet?`,
            `Could you guide me quickly to ${c}?`,
            `Does this card work directly at the entry gate?`,
            `How long is the final stop from ${a}?`,
            `Thank you so much—really saved my commute tonight!`
          ]
        })
      },
      {
        title: 'Auto Fare & Landmark Drop-Off',
        sub: 'Settle fare upfront cleanly & guide driver smoothly to your lane.',
        img: 'assets/speakquest/lesson_video_clean.png',
        slots: [
          ['Civil Hospital', 'District Court', 'Sector 14 Market', 'City Railway Gate'],
          ['70 rupees', '50 rupees', '90 rupees', '60 rupees'],
          ['red medical store', 'corner ATM', 'police booth', 'big banyan tree']
        ],
        build: (a, b, c) => ({
          dialogue: `Bhaiya, will you go to ${a}? Yes—${b} fixed because of signal traffic. Okay, let us settle on ${b}; please drop me right outside the ${c}! Sure, hop right in.`,
          phrases: [
            `Will you go to ${a} by meter or fixed fare?`,
            `Would ${b} work cleanly since it is close by?`,
            `Please drop me off right next to the ${c}.`,
            `Keep left right after the traffic signal ahead.`,
            `Here is exact change by cash or UPI—thank you!`
          ]
        })
      },
      {
        title: 'Hotel Room Check-In & Hot Water',
        sub: 'Verify checkout time, geyser switch, and extra pillow calmly.',
        img: 'assets/speakquest/course_cafe_clean.png',
        slots: [
          ['Room 204', 'Room 308', 'Room 112', 'Room 405'],
          ['11:00 AM', '10:30 AM', '12:00 PM', '10:00 AM'],
          ['Verma', 'Sharma', 'Patel', 'Khan']
        ],
        build: (a, b, c) => ({
          dialogue: `Welcome! Do you have a booking under ${c}? Yes, two nights under ${c}—is Wi-Fi and morning hot water working in ${a}? Yes, switch on the white geyser button outside the bath; checkout is ${b}!`,
          phrases: [
            `Hello, I have a booking under the name ${c}.`,
            `What time is morning checkout—is ${b} flexible?`,
            `Could you share the room Wi-Fi network and password?`,
            `Where is the hot water geyser switch inside ${a}?`,
            `Could housekeeping send one extra pillow when free?`
          ]
        })
      },
      {
        title: 'Train Coach & Seat Clarification',
        sub: 'Check coach position, swap lower berth politely, and confirm next halt.',
        img: 'assets/speakquest/conv_airport_clean.png',
        slots: [
          ['Coach S4', 'Coach B2', 'Coach S7', 'Coach A1'],
          ['42 (Lower)', '18 (Side Lower)', '25 (Middle)', '31 (Window)'],
          ['tea stall', 'overhead footbridge', 'board No. 9', 'water cooler']
        ],
        build: (a, b, c) => ({
          dialogue: `Excuse me, where does ${a} halt on this platform? Stand near the ${c} right ahead! Also, my seat is ${b}—would anyone mind swapping so my elderly mom sits downstairs? Sure, I am happy to swap!`,
          phrases: [
            `Excuse me, near which landmark does ${a} halt?`,
            `My seat is ${b}—just confirming we are in the right coach.`,
            `Would you mind swapping for a lower berth for my mother?`,
            `Excuse me, which station comes right before the main junction?`,
            `Thank you so much for your kindness—have a safe trip!`
          ]
        })
      }
    ],
    shopping: [
      {
        title: 'Kirana / Sabzi Market & UPI Check',
        sub: 'Ask fresh weights, check quality, and pay cleanly via QR code.',
        img: 'assets/speakquest/course_cafe_clean.png',
        slots: [
          ['half a kilo of tomatoes', 'one kilo of apples', 'two kilos of potatoes', 'a liter of mustard oil'],
          ['120 rupees', '85 rupees', '160 rupees', '95 rupees'],
          ['PhonePe QR', 'Google Pay', 'UPI QR code', 'exact cash']
        ],
        build: (a, b, c) => ({
          dialogue: `Hello bhaiya! Are today’s items fresh, and how much for ${a}? Very fresh—total comes to ${b}! Let me scan your ${c} on the counter; confirm when it chimes!`,
          phrases: [
            `Excuse me, how much for ${a} today?`,
            `Please pick firm, fresh ones—not overripe.`,
            `Can I scan your ${c} right at the counter?`,
            `Check if ${b} showed on your speaker box just now.`,
            `Could you give me a small paper carry bag, please?`
          ]
        })
      },
      {
        title: 'Size Exchange & Double-Billing Fix',
        sub: 'Resolve wrong sizes or duplicate barcode scans peacefully with receipt.',
        img: 'assets/speakquest/course_cafe_clean.png',
        slots: [
          ['cotton shirt', 'school shoes', 'kitchen mixer', 'winter sweater'],
          ['size Medium', 'size 8', 'black color', 'size Large'],
          ['Line 3', 'Item 2', 'Line 5', 'Row 4']
        ],
        build: (a, b, c) => ({
          dialogue: `Excuse me, I bought this ${a} yesterday with the original bill—may I swap it for ${b}? Also notice ${c} scanned twice on this receipt! Sorry about that—we will exchange sizes and refund the extra line right now.`,
          phrases: [
            `I have the original receipt—may I exchange this ${a} for ${b}?`,
            `Excuse me, there seems to be a small mistake at ${c}.`,
            `Could we double-check the total? It looks billed twice.`,
            `Is direct replacement covered under your 7-day policy?`,
            `Thank you for sorting out the revised bill so fast!`
          ]
        })
      },
      {
        title: 'Bargaining Respectfully at Local Stalls',
        sub: 'Ask for multi-item discounts politely without hurting shopkeepers.',
        img: 'assets/speakquest/welcome_hero_clean.png',
        slots: [
          ['two cotton kurtas', 'two tiffin boxes', 'a school backpack', 'three bedsheets'],
          ['900 rupees', '650 rupees', '1,100 rupees', '750 rupees'],
          ['800 rupees', '600 rupees', '950 rupees', '700 rupees']
        ],
        build: (a, b, c) => ({
          dialogue: `This looks durable—how much for ${a}? Both together come to ${b}! That is a bit above my budget—if I buy both right now, could you settle at ${c}? Deal for you—I will pack them neatly!`,
          phrases: [
            `How much are ${a} if I pick both today?`,
            `That is a bit above my budget—what is your best price?`,
            `Would ${c} be fair since I am buying two together?`,
            `Does this carry any small discount for UPI / cash?`,
            `Thank you—you gave a very fair price!`
          ]
        })
      },
      {
        title: 'Tea Stall, Parcel & Allergy Request',
        sub: 'Order tea/snacks with less sugar, mild spice, and neat takeaway wrap.',
        img: 'assets/speakquest/course_cafe_clean.png',
        slots: [
          ['two ginger teas', 'one masala tea and poha', 'two paneer wraps', 'one filter coffee'],
          ['less sugar', 'mild spice', 'less oil', 'no green chili'],
          ['extra spoons', 'paper napkins', 'separate chutney', 'tight lid']
        ],
        build: (a, b, c) => ({
          dialogue: `Good morning! One quick order: ${a}, please make it with ${b}! Eating here or parcel? Parcel to go, and could you include ${c} too? Sure, ready in three minutes!`,
          phrases: [
            `Could I have ${a}, please?`,
            `Please prepare it with ${b}—for my parents at home.`,
            `Can you pack this nicely as a takeaway parcel?`,
            `Could you add ${c} inside the carry bag?`,
            `Here is your UPI payment—please verify!`
          ]
        })
      }
    ],
    work: [
      {
        title: 'First Job Intro & Strength Check',
        sub: 'Present yourself calmly without saying "Myself..." or "passed out".',
        img: 'assets/speakquest/topic_work_clean.png',
        slots: [
          ['front-desk support', 'billing and inventory', 'customer care calls', 'field sales'],
          ['punctual', 'reliable', 'quick to learn', 'patient with customers'],
          ['2024', 'last year', 'two years ago', '2025']
        ],
        build: (a, b, c) => ({
          dialogue: `Tell me about your background! I graduated in ${c} and handled ${a} part-time. What keeps customers happy with you? Staying calm, ${b}, and double-checking bills carefully!`,
          phrases: [
            `Thank you for this opportunity—I graduated in ${c}.`,
            `I have hands-on experience handling ${a}.`,
            `Colleagues rely on me because I am ${b}.`,
            `Could you confirm the daily shift timings and training days?`,
            `When can I expect to hear back about the next round?`
          ]
        })
      },
      {
        title: 'Requesting Urgent Leave With Cover',
        sub: 'Inform supervisors early and confirm who covers your desk.',
        img: 'assets/speakquest/topic_work_clean.png',
        slots: [
          ['Friday morning', 'Monday & Tuesday', 'tomorrow afternoon', 'next Thursday'],
          ['Ananya', 'Rohan', 'Pooja', 'Imran'],
          ['hospital checkup', 'family wedding', 'bank KYC work', 'school PTM']
        ],
        build: (a, b, c) => ({
          dialogue: `Good morning sir, I need to attend a ${c} on ${a}—may I apply for leave? Who can watch your register? ${b} already agreed to cover my shift, and I updated tomorrow’s handover sheet! Approved, thank you for sorting coverage first.`,
          phrases: [
            `Good morning, may I request leave on ${a} for a ${c}?`,
            `${b} has kindly agreed to swap shifts and cover my desk.`,
            `I have already finished today’s pending entries before leaving.`,
            `I will stay reachable on phone if anything urgent comes up.`,
            `Thank you for approving—I will report back on time!`
          ]
        })
      },
      {
        title: 'Bank Counter & KYC Help Inquiry',
        sub: 'Report debited UPI or update KYC calmly with UTR & copies.',
        img: 'assets/speakquest/lesson_video_clean.png',
        slots: [
          ['400 rupees', '1,250 rupees', '650 rupees', '2,000 rupees'],
          ['Counter 3', 'Window 2', 'Help Desk 1', 'Passbook Desk'],
          ['Aadhaar & PAN', 'passbook & ID', 'UTR reference slip', 'ATM receipt']
        ],
        build: (a, b, c) => ({
          dialogue: `Good morning! My account was debited for ${a} on a failed transfer—which desk handles reversal? Head to ${b} with your ${c}. Thank you! Should I collect a complaint reference slip too? Yes, keep that slip safe for 48 hours.`,
          phrases: [
            `Good morning, my account got debited ${a} on a failed transaction.`,
            `Could you guide me to ${b} for this check?`,
            `I brought my original ${c} and two signed copies.`,
            `Could you note down my complaint reference number please?`,
            `Usually does auto-reversal complete within two working days?`
          ]
        })
      },
      {
        title: 'Calm Office Deadline & Mistake Fix',
        sub: 'Clarify exact time ("by 4 PM") or fix small entry typos upfront.',
        img: 'assets/speakquest/topic_work_clean.png',
        slots: [
          ['4:00 PM', '11:30 AM', '5:15 PM', 'tomorrow noon'],
          ['PIN code', 'invoice amount', 'customer phone digit', 'stock count'],
          ['accounts file', 'dispatch sheet', 'attendance log', 'client summary']
        ],
        build: (a, b, c) => ({
          dialogue: `I noticed a typo in the ${b} inside our ${c}, and corrected it before dispatch! Thank you for catching it fast—do you still need final sign-off by ${a}? Aiming for ${a} keeps everyone on schedule!`,
          phrases: [
            `I spotted a small ${b} error on the ${c} and fixed it immediately.`,
            `Could you confirm whether ${a} is our firm target today?`,
            `Would you prefer a quick summary before final printing?`,
            `Sorry—my audio is breaking up slightly, let me step near the window.`,
            `All pending items are verified and shared with the team.`
          ]
        })
      }
    ],
    daily: [
      {
        title: 'Delivery Rider Call at Main Gate',
        sub: 'Guide parcel delivery cleanly using landmarks & share 4-digit PIN.',
        img: 'assets/speakquest/lesson_video_clean.png',
        slots: [
          ['Flat 3B', 'House No. 14', 'Flat 2A', 'Shop No. 6'],
          ['green gate', 'blue iron gate', 'temple corner', 'security cabin'],
          ['4829', '7315', '2904', '6183']
        ],
        build: (a, b, c) => ({
          dialogue: `Hello! I am near the corner medical store with your parcel. Please park outside the ${b} and hand it to the guard for ${a}! Got it—tell me the 4-digit delivery PIN slowly? Wait, it is ${c}—thank you for riding safely!`,
          phrases: [
            `Keep the medical store on your left and stop at the ${b}.`,
            `Please leave the parcel with the guard for ${a}.`,
            `My four-digit delivery PIN is ${c}—did you catch that?`,
            `I paid online already—is any cash due on this package?`,
            `Thank you so much for delivering in this heat/rain!`
          ]
        })
      },
      {
        title: 'Clinic Symptoms & Pharmacy Check',
        sub: 'State how many days ("for 3 days") & double-check medicine timing.',
        img: 'assets/speakquest/welcome_hero_clean.png',
        slots: [
          ['Tuesday', 'Wednesday night', 'two days', 'last evening'],
          ['sore throat & mild fever', 'cough & body ache', 'headache & dizziness', 'stomach upset'],
          ['after dinner', 'before breakfast', 'with warm water', 'morning & night']
        ],
        build: (a, b, c) => ({
          dialogue: `Doctor, I have had ${b} since ${a}. No problem—take this white tablet ${c} for three days and avoid chilled drinks! At the pharmacy: could you please mark ${c} right on the medicine strip?`,
          phrases: [
            `Good morning Doctor, I have had ${b} since ${a}.`,
            `Should I take this medicine before meals or ${c}?`,
            `Are there any food precautions I should follow this week?`,
            `Could the chemist please write morning/night timings on the strip?`,
            `When should we come back for a quick follow-up check?`
          ]
        })
      },
      {
        title: 'School PTM & Landlord Receipt Chat',
        sub: 'Ask teachers positively & request monthly rent receipts politely.',
        img: 'assets/speakquest/hero_banner_exact.png',
        slots: [
          ['Math sums', 'English reading aloud', 'handwriting speed', 'science homework'],
          ['ten minutes after dinner', 'fifteen minutes every evening', 'on weekend mornings', 'before bedtime'],
          ['office tax records', 'company reimbursement', 'our monthly file', 'bank paperwork']
        ],
        build: (a, b, c) => ({
          dialogue: `Hello ma’am, which areas can our child practice more at home? Focus on ${a} for ${b}! Also later with landlord: I transferred rent via UPI—could you WhatsApp a receipt for my ${c}? Sure!`,
          phrases: [
            `What areas can my child improve on this term?`,
            `We will practice ${a} together for ${b}.`,
            `Please feel free to message if any homework stays pending.`,
            `I transferred this month’s rent—could you share a receipt for ${c}?`,
            `Thank you both—really appreciate your guidance!`
          ]
        })
      },
      {
        title: 'Electrician, Plumber & Quiet Hours',
        sub: 'Report repairs calmly & request late-night quiet without friction.',
        img: 'assets/speakquest/lesson_video_clean.png',
        slots: [
          ['kitchen sink pipe', 'bathroom MCB switch', 'water tank float', 'ceiling fan regulator'],
          ['4:30 PM', '10:30 AM', '5:00 PM', '6:15 PM'],
          ['early morning train', 'parents resting early', 'kids’ school exam', 'morning shift']
        ],
        build: (a, b, c) => ({
          dialogue: `Hello bhaiya, our ${a} needs urgent checking—we shut the valve off; could you come by ${b}? Yes, I will bring spare parts! And to neighbor politely: my ${c} starts early—would you mind lowering the speaker after 10? Sorry, turning it down now!`,
          phrases: [
            `Our ${a} has stopped working properly—can you visit around ${b}?`,
            `We already shut the main switch/valve safely so nothing leaks.`,
            `What would the approximate visiting and repair charge be?`,
            `Excuse me neighbor—could you lower the volume after ten? We have an ${c}.`,
            `Thank you so much for understanding cleanly!`
          ]
        })
      }
    ]
  };

  function generateInfinityConversation(catKey, streamIdx, customTopic) {
    const cleanCustom = String(customTopic || '').trim();
    if (cleanCustom) {
      const cap = cleanCustom.charAt(0).toUpperCase() + cleanCustom.slice(1);
      return {
        id: `inf_custom_${streamIdx}`,
        img: 'assets/speakquest/lesson_video_clean.png',
        title: `Custom: ${cap}`,
        sub: `Tailored polite + natural phrases ready for "${cleanCustom}".`,
        dialogue: `Excuse me, I needed quick help regarding ${cleanCustom}. Could you guide me on the right step or timing? Sure—let me double-check the exact details for you right away! Thank you, I really appreciate your help!`,
        phrases: [
          `Excuse me, could you help me with ${cleanCustom}?`,
          `Could you please explain that a little more slowly so I get it right?`,
          `Is there a form, receipt, or confirmation number I should save?`,
          `What would the approximate timing or charge be for ${cleanCustom}?`,
          `Thank you so much—your patience is truly appreciated!`
        ]
      };
    }

    const cats = ['travel', 'shopping', 'work', 'daily'];
    const resolvedCat = (catKey && INF_POOL[catKey]) ? catKey : cats[Math.abs(streamIdx) % cats.length];
    const bank = INF_POOL[resolvedCat];
    const tplIdx = Math.abs(streamIdx) % bank.length;
    const tpl = bank[tplIdx];
    const cycle = Math.floor(Math.abs(streamIdx) / bank.length);
    const a = tpl.slots[0][(cycle + 0) % tpl.slots[0].length];
    const b = tpl.slots[1][(cycle + 1 + Math.floor(cycle / 2)) % tpl.slots[1].length];
    const c = tpl.slots[2][(cycle + 2 + tplIdx) % tpl.slots[2].length];
    const built = tpl.build(a, b, c);
    return {
      id: `inf_${resolvedCat}_${streamIdx}`,
      img: tpl.img,
      title: tpl.title,
      sub: tpl.sub,
      dialogue: built.dialogue,
      phrases: built.phrases
    };
  }

  // Append 56 more deeply relatable everyday scenarios (+14 per category = 72 curated distinct templates)
  const EXTRA_INF_SPECS = {
    travel: [
      ['Luggage Locker & Cloakroom Deposit', 'Keep bags safely at station cloakroom while exploring town.', 3, ['Platform 1 cloakroom', 'Main Hall locker', 'Gate 3 luggage counter'], ['40 rupees', '50 rupees', '30 rupees'], ['7:30 PM', '8:00 PM', '6:45 PM']],
      ['Confirming Waiting List / RAC Ticket', 'Ask the train ticket examiner politely if any berth cleared.', 3, ['Coach B3', 'Coach S5', 'Coach A2'], ['RAC 14', 'WL 3', 'RAC 8'], ['next major junction', 'dinner time', 'the first stop']],
      ['Cab Pickup Point & Toll Clarification', 'Confirm exact pickup gate and whether highway toll is extra.', 2, ['Metro Exit Gate 2', 'Flyover Bus Shelter', 'City Mall Gate'], ['highway toll', 'parking slip', 'airport entry fee'], ['red jacket', 'blue backpack', 'grey bag']],
      ['Two-Wheeler Petrol & Free Tire Air', 'Request exact fuel amount by UPI and check front tire pressure.', 1, ['500 rupees', '300 rupees', 'full tank'], ['front wheel', 'rear tire', 'both tires'], ['32 PSI', '36 PSI', 'normal level']],
      ['Metro Lost & Found Desk Report', 'Report a forgotten lunchbox, specs, or umbrella politely.', 3, ['black folding umbrella', 'grey tiffin bag', 'reading glasses case'], ['Rajiv Chowk', 'Kashmere Gate', 'Central Park'], ['yellow line coach', 'second compartment', 'ticket hall']],
      ['Swapping Bus Seat So Family Sits Together', 'Ask a fellow traveler kindly to switch aisle or window seats.', 3, ['seat 14', 'seat 21', 'window seat 9'], ['my elderly mother', 'my younger son', 'my grandmother'], ['right across the aisle', 'two rows back', 'next to the window']],
      ['Checking Last Shared Shuttle to Town', 'Confirm morning and night shared jeep/tempo departure timings.', 2, ['Sector 22 stand', 'Old Bridge chowk', 'Hospital corner'], ['30 rupees', '40 rupees', '25 rupees'], ['twenty minutes', 'fifteen minutes', 'thirty minutes']],
      ['Checking Highway Bus Tea-Stop Minutes', 'Ask the conductor how long the highway dhaba stop will last.', 1, ['ten minutes', 'fifteen minutes', 'twelve minutes'], ['tea stall', 'washroom', 'water booth'], ['Seat No. 8', 'Seat No. 19', 'the front row']],
      ['Fixing Porter / Coolie Rate Fairly', 'Agree price upfront before lifting heavy family trunks upstairs.', 3, ['two heavy trunks', 'three bags', 'one large suitcase'], ['Platform 4', 'taxi stand outside', 'main footbridge'], ['150 rupees', '120 rupees', '200 rupees']],
      ['Getting Local Travel SIM With ID', 'Ask kiosk clerk which ID activates a prepaid travel SIM fast.', 2, ['Aadhaar card', 'Passport ID', 'Voter ID'], ['two hours', 'half an hour', 'by evening'], ['299 plan', '349 pack', '199 starter']],
      ['Renting Raincoat / Jacket in Sudden Rain', 'Check clean rain gear prices safely outside hill bus stands.', 1, ['poncho raincoat', 'waterproof umbrella', 'plastic shoe cover'], ['80 rupees', '120 rupees', '100 rupees'], ['torn zip', 'leaking seam', 'broken clip']],
      ['Requesting 5 AM Hotel Wake-Up Call', 'Ask night desk nicely to ring room phone before early train.', 2, ['5:15 AM', '4:45 AM', '5:30 AM'], ['Room 108', 'Room 212', 'Room 304'], ['airport shuttle', 'express train', 'early bus']],
      ['Reporting Stuck Fan / Switch in Lodge Room', 'Notify front desk calmly about a noisy fan or dead socket.', 4, ['charging socket', 'ceiling fan regulator', 'bath light'], ['Room 207', 'Room 315', 'Room 102'], ['ten minutes', 'someone free', 'another room']],
      ['Museum / Park Entry & Camera Ticket Rules', 'Ask about student discount, camera fee, and closing bell.', 5, ['student ID card', 'senior citizen ID', 'family pass'], ['5:00 PM', '5:30 PM', '6:00 PM'], ['still photography', 'water bottle', 'cloak locker']]
    ],
    shopping: [
      ['Returning Expired Bread / Dairy Packet', 'Point out expiry date calmly at your neighborhood shop.', 1, ['bread loaf', 'milk pouch', 'yogurt cup'], ['yesterday’s date', 'torn seal', 'sour smell'], ['fresh packet', 'morning stock', 'UPI refund']],
      ['Testing Phone Charger & Earphones First', 'Ask clerk gently to plug in and check before paying.', 4, ['Type-C cable', 'wired earphones', 'extension board'], ['six-month warranty', 'three-month stamp', '7-day swap'], ['fast charging', 'clear mic', 'tight grip']],
      ['Explaining Sleeve & Trouser Hem to Tailor', 'Give exact inch measurement and confirm Friday pickup.', 2, ['shirt sleeves', 'pant bottom', 'kurta side seam'], ['half an inch', 'one inch', 'two fingers'], ['Friday evening', 'Saturday noon', 'tomorrow night']],
      ['Mobile Tempered Glass Clean Fitting', 'Ask shop staff cleanly to align matte guard with zero bubbles.', 4, ['matte glass guard', 'transparent cover', 'camera lens ring'], ['dust bubbles', 'fingerprint edge', 'speaker cutout'], ['150 rupees', '120 rupees', '200 rupees']],
      ['Checking Grain Sack MRP & Expiry Weight', 'Verify net kilo weight and discount offer at local supermarket.', 1, ['5kg rice bag', '2L mustard oil', '3kg wheat flour'], ['printed MRP', 'combo discount', 'sealed seam'], ['exact 5 kg', 'fresh batch', 'counter weigh']],
      ['Ordering Eggless Birthday Cake Spelling', 'Confirm pure eggless sponge and verify exact name spelling.', 1, ['Happy Birthday Mom', 'Best Wishes Aarav', 'Happy Anniversary'], ['pure eggless', 'less sweet cream', 'chocolate truffle'], ['4:00 PM pickup', 'candles & knife', 'sturdy box']],
      ['Barber Trim Instructions Without Cutting Short', 'Tell barber clearly how much length to keep on top.', 5, ['just a neat trim', 'medium taper', 'side clean only'], ['top length', 'around the ears', 'beard line'], ['not too short', 'even blend', 'quick neck clean']],
      ['Pointing Out Stains at Dry Cleaner', 'Show curry/ink spot upfront and confirm festival pickup date.', 2, ['wedding saree', 'white shirt collar', 'winter blazer'], ['curry stain', 'ink mark', 'collar dust'], ['Thursday afternoon', 'Saturday morning', 'in two days']],
      ['Checking LED Bulb Wattage & Replacement Stamp', 'Confirm 9W cool-daylight tone and 1-year bill stamp.', 4, ['12W LED bulb', 'modular switch', '3-pin heavy plug'], ['warm white', 'cool daylight', 'voltage surge'], ['one-year stamp', 'dated bill', 'quick test socket']],
      ['Joining Monthly Home-Style Tiffin Meal', 'Request less oil, extra phulka rotis, and clean delivery timing.', 1, ['lunch tiffin at one', 'dinner dabba at eight', 'both meals daily'], ['less spicy curry', 'extra whole-wheat rotis', 'separate curd cup'], ['five-day trial', 'Sunday off', 'weekly UPI']],
      ['Cobbler Sole Stitch & Heel Fix', 'Settle quick repair cost and pickup time for favorite shoes.', 2, ['running shoes', 'leather sandals', 'school shoes'], ['both soles stitched', 'heel grip added', 'broken strap'], ['60 rupees', '80 rupees', '50 rupees']],
      ['Removing Price Tag & Gift Wrapping', 'Ask cashier politely to tear off MRP and wrap neatly.', 1, ['dinner set box', 'cotton bedsheet', 'steel flask'], ['wedding gift', 'housewarming', 'birthday'], ['gold ribbon', 'clean gift bag', 'gift slip']],
      ['Tightening Loose Specs Frame at Optician', 'Ask nicely to tighten hinge screw and swap nose pads.', 5, ['nose pads', 'left hinge screw', 'reading lenses'], ['sliding down', 'slightly crooked', 'scratch check'], ['anti-glare spray', 'microfiber cloth', 'five minutes']],
      ['Fixing Mismatched Online Parcel Item', 'Explain gently at pickup desk that wrong item arrived in box.', 2, ['size M received instead of L', 'color black instead of blue', 'one piece missing'], ['unboxing video', 'order invoice slip', 'sealed label'], ['pickup return', 'instant replacement', 'wallet refund']]
    ],
    work: [
      ['Getting Duplicate Passbook or Statement', 'Ask bank desk about printed 6-month stamped bank statement.', 4, ['stamped 6-month statement', 'new passbook copy', 'balance certificate'], ['home loan check', 'college scholarship', 'visa file'], ['50 rupees fee', 'Counter 4', 'within twenty minutes']],
      ['Updating Aadhaar Phone / Address at Kendra', 'Ask token counter which original address proof qualifies.', 4, ['electricity bill', 'bank passbook', 'rent agreement'], ['biometric token', 'SMS alert number', 'photocopy'], ['morning 9:30 slot', 'fifteen days', 'receipt slip']],
      ['Cooling Down an Upset Store Customer', 'Stay calm, acknowledge wait frustration, and resolve error fast.', 4, ['missing warranty stamp', 'wrong delivery flavor', 'delayed refund SMS'], ['apologize sincerely', 'check the system now', 'offer instant solution'], ['manager copy', 'written slip', 'five minutes']],
      ['Asking Senior Coworker to Show Billing Software', 'Request 5 minutes calmly to learn shortcuts cleanly.', 4, ['evening billing sheet', 'inventory barcode tool', 'GST invoice export'], ['right after lunch', 'in five free minutes', 'step by step'], ['note down steps', 'avoid repeat mistakes', 'thank you']],
      ['Informing Boss Honestly About Heavy Traffic Jam', 'Call before shift starts with exact realistic arrival time.', 3, ['waterlogging near bridge', 'highway signal jam', 'metro technical hold'], ['twenty minutes late', 'fifteen minutes late', 'around 9:25 AM'], ['staying extra evening', 'asked Rohan to open', 'updates on phone']],
      ['Checking Missing Attendance / Overtime Entry', 'Ask HR politely to fix a missed biometric thumb scan.', 4, ['October 14 punch-out', 'Sunday extra shift', 'night allowance hours'], ['supervisor approval sign', 'CCTV/register check', 'this month payroll'], ['polite correction', 'screenshot', 'thank you']],
      ['Borrowing Office Stapler / Laptop Charger Safely', 'Ask politely and promise exact return time at work.', 4, ['USB-C laptop charger', 'heavy stapler', 'gate pass lanyard'], ['for twenty minutes', 'until lunch break', 'before 3 PM'], ['keep safe on desk', 'hand straight back', 'much appreciated']],
      ['Confirming Day-1 Onboarding ID Documents', 'Call HR before joining day to bring right originals & photos.', 4, ['two passport photos', 'PAN & Aadhaar copies', 'cancelled bank cheque'], ['9:30 AM reception', 'ask for Meera', 'casual smart shirt'], ['originals for check', 'signed copy', 'ready on time']],
      ['Refusing an Unsafe Task Calmly at Site', 'Insist respectfully on safety helmet, gloves, or power cut.', 4, ['insulated safety gloves', 'cutting main breaker first', 'sturdy ladder helper'], ['live wire risk', 'wet workshop floor', 'loose railing'], ['five minutes safer', 'prevent injury', 'proper safety']],
      ['Transferring Bank Account to New City Branch', 'Ask clerk if netbanking handles branch code transfer easily.', 4, ['home branch code', 'IFSC update', 'new cheque book'], ['passbook request form', 'new local rent copy', 'mobile banking app'], ['keeps same account no.', 'zero closure needed', 'three working days']],
      ['Correcting Name Mismatch on PF / Insurance', 'Check how small spelling gaps between Aadhaar and PF fix.', 4, ['missing middle letter', 'father name typo', 'date-of-birth slip'], ['joint declaration form', '10th marksheet ID', 'employer sign'], ['15 working days', 'online portal status', 'verified']],
      ['Reporting Jammed Office Printer / Scanner', 'Describe blinking error light calmly to shop owner or IT.', 4, ['paper jam in Tray 2', 'blinking orange toner light', 'scanner not connecting'], ['urgent bills waiting', 'restart didn’t clear it', 'loose USB wire'], ['printed manually', 'technician called', 'clear note left']],
      ['Confirming Weekend Staff Training Details', 'Ask organizer time, dress code, and certificate completion.', 4, ['Saturday 10 AM hall', 'notebooks & pen provided', 'lunch break included'], ['10:00 AM to 2:00 PM', 'attendance sheet', 'completion certificate'], ['smart casuals', 'share location pin', 'count me in']],
      ['Asking Respectfully About Probation Review', 'Check growth targets calmly after completing 3 months.', 4, ['90-day probation review', 'morning shift roster', 'customer target score'], ['zero late marks', 'handled rush shifts', 'eager to take more'], ['specific feedback', 'next salary cycle', 'thank you']]
    ],
    daily: [
      ['Reporting Cooking Gas Regulator Washer Leak', 'Call agency calmly if faint smell appears near cylinder pin.', 2, ['rubber O-ring washer', 'loose regulator clip', 'stove knob pipe'], ['windows opened wide', 'safety cap placed', 'switched off electric switches'], ['emergency mechanic van', 'Consumer No. 412', 'wait outside gate']],
      ['Confirming Late-Night Gate Open Rule With Guard', 'Let night security know calmly when catching a late train.', 0, ['around 11:45 PM', 'around 12:15 AM', 'early 4:30 AM'], ['Flat 3B', 'House No. 9', 'Block B-104'], ['ring main bell softly', 'intercom call', 'much obliged']],
      ['Joining Neighborhood Library / Study Hall', 'Inquire about monthly card, quiet desk hours, and ID rules.', 5, ['6 AM to 10 PM pass', 'afternoon study slot', 'weekend reading card'], ['500 rupees monthly', 'silent AC hall', 'Wi-Fi access'], ['bring Aadhaar copy', 'one photo', 'receipt']],
      ['Checking Blood Test Fasting Water Rule at Lab', 'Ask clearly whether morning water or BP tablet is allowed.', 5, ['thyroid & sugar fasting', 'lipid profile test', 'routine full body check'], ['plain water only', 'no milk tea or coffee', 'take BP pill after sample'], ['7:30 AM home pickup', 'evening WhatsApp PDF', '12 hours fast']],
      ['Inviting Neighbor Warmly for Festival Tea', 'Invite next-door family warmly with zero formality.', 1, ['Sunday evening around five', 'Saturday afternoon chai', 'Diwali sweets at home'], ['homemade snacks', 'fresh ginger tea', 'bring the kids too'], ['just drop by', 'whenever convenient', 'looking forward!']],
      ['Reporting Dark Streetlight Pole to Municipal Desk', 'Share exact pole number and lane landmark cleanly.', 2, ['Pole No. K-48', 'corner outside Primary School', 'lane behind Post Office'], ['pitch dark after seven', 'safe walk for elders', 'flickering wire'], ['complaint ID', 'fixed in 48 hours', 'thank you']],
      ['Handling a Wrongly Dialed Phone Call Politely', 'Tell confused callers kindly they have a wrong number.', 2, ['checking courier company', 'looking for Dr. Gupta', 'calling Ramesh Ji'], ['wrong number dialed', 'check last two digits', 'no problem at all'], ['hope you find them', 'safe day', 'goodbye']],
      ['Declining Peanuts / Spicy Food Politely as Guest', 'Refuse certain dishes gently without offending kind hosts.', 1, ['less spicy option', 'allergic to peanuts', 'avoiding fried snacks tonight'], ['everything smells delicious', 'doctor advised light meals', 'just one small piece'], ['so thoughtful', 'thank you', 'warm tea instead']],
      ['Explaining Bike Brake Squeak to Mechanic', 'Describe sound cleanly and ask service estimate upfront.', 2, ['sharp squeak on front brake', 'chain rattling at speed', 'slow morning self-start'], ['check brake pads', 'engine oil change', 'wash & polish'], ['approximate bill', 'ready by five PM', 'call if parts needed']],
      ['Reporting Red Blinking Light on Wi-Fi Router', 'Guide helpline agent smoothly using exact LED colors.', 4, ['LOS light blinking red', 'no internet light', 'power adapter loose'], ['restarted router twice', 'wire pulled outside', 'fiber cut nearby'], ['engineer slot tomorrow', 'ticket number SMS', 'work from home']],
      ['Calling School Bus Ma’am About 10-Min Traffic', 'Notify coordinator cleanly when stuck at railway crossing.', 3, ['railway gate closed', 'stuck near flyover jam', 'running ten mins behind'], ['grandfather waiting at stop', 'white gate corner', 'keep child inside bus'], ['thank you for waiting', 'so relieved', 'reaching shortly']],
      ['Asking Milkman / Paper Vendor About Missed Drop', 'Mention one missed morning drop gently without anger.', 0, ['one liter toned milk', 'morning English daily', 'Sunday supplement'], ['outside door hook', 'left with watchman', 'missed yesterday'], ['just adjust on monthly bill', 'all okay', 'thanks bhaiya']],
      ['Applying for Society Vehicle Parking Sticker', 'Ask apartment office nicely for car/bike sticker slot.', 2, ['two-wheeler slot', 'compact car bay', 'guest parking permit'], ['RC photocopy', 'Flat 2A nameplate', 'vehicle plate number'], ['sticky windscreen tag', 'thank you', 'entry gate smooth']],
      ['Checking Senior Citizen Discount on Lab Tests', 'Ask politely if Mom/Dad’s age ID gives senior concessions.', 5, ['15% senior concession', 'free home blood drop', 'pensioner clinic discount'], ['Aadhaar age proof', 'reports on WhatsApp', 'printed hard copy'], ['helpful savings', 'kind staff', 'appointment fixed']]
    ]
  };

  Object.keys(EXTRA_INF_SPECS).forEach((cat) => {
    if (!INF_POOL[cat]) return;
    EXTRA_INF_SPECS[cat].forEach(([title, sub, imgIdx, aList, bList, cList]) => {
      INF_POOL[cat].push({
        title,
        sub,
        img: SCENE_IMGS[imgIdx % SCENE_IMGS.length],
        slots: [aList, bList, cList],
        build: (a, b, c) => ({
          dialogue: `Excuse me, I need quick help regarding ${title.toLowerCase()}—specifically about ${a} (${b}). Sure! Let me double-check ${c} for you right away so everything stays clear. Thank you so much—really appreciate your patience!`,
          phrases: [
            `Excuse me, could you help me with ${a}?`,
            `Could you confirm how ${b} works in this situation?`,
            `Should I keep ${c} ready or save a confirmation slip?`,
            `Could you explain that one step more slowly so I get it right?`,
            `Thank you very much—everything is crystal clear now!`
          ]
        })
      });
    });
  });

  function getInfinityPoolCount(catKey) {
    if (catKey && INF_POOL[catKey]) return INF_POOL[catKey].length;
    return Object.values(INF_POOL).reduce((acc, arr) => acc + arr.length, 0);
  }

  function listInfinityScenarios() {
    const out = [];
    Object.keys(INF_POOL).forEach((cat) => {
      INF_POOL[cat].forEach((tpl, idx) => {
        out.push({ cat, idx, title: tpl.title, sub: tpl.sub });
      });
    });
    return out;
  }
  // ==========================================================================
  const SPEAKING_STUDIO_DECK = {
    beginner: [
      {
        id: 'sp_b1', cat: 'home', situation: '📦 Delivery rider calling from outside your gate',
        themSay: 'Rider: "Madam/Sir, I reached near Sector 12 gate, where to come?"',
        polite: 'Excuse me, please wait near the main gate—I am coming down.',
        casual: 'Hey! Just leave the parcel with the guard, thanks!',
        examplePair: 'Ex 1: "Stop right outside the green gate." • Ex 2: "My delivery PIN is 4829."',
        mistakeToAvoid: 'Come fast building down side put!',
        hint: 'Give 1 clear landmark ("main green gate") + tell them whether you are coming down.'
      },
      {
        id: 'sp_b2', cat: 'market', situation: '🏪 Checking fruit rates & paying via UPI at a local shop',
        themSay: 'Shopkeeper: "Fresh apples, ₹120/kg. Cash or online?"',
        polite: 'Excuse me, how much are these apples per kilo? Can I pay by UPI?',
        casual: 'Bhaiya, what is the rate per kilo? Taking UPI?',
        examplePair: 'Ex 1: "Give me half a kilo of fresh apples." • Ex 2: "Please check your QR speaker."',
        mistakeToAvoid: 'Apple money how much? QR show!',
        hint: 'Raise your pitch lightly at "per kilo?" and wait for confirmation.'
      },
      {
        id: 'sp_b3', cat: 'home', situation: '🤝 Introducing yourself without saying "Myself..."',
        themSay: 'Neighbor: "Hello! Did you just move into Flat 3B?"',
        polite: 'Hello, I am Aarav, and I live in Flat 3B. Nice to meet you.',
        casual: 'Hi, I am Aarav! Great meeting you.',
        examplePair: 'Ex 1: "I moved in yesterday with my family." • Ex 2: "Where do you stay?"',
        mistakeToAvoid: 'Myself Aarav, belonging to Jaipur.',
        hint: 'Always use "I am + name", never "Myself...".'
      },
      {
        id: 'sp_b4', cat: 'market', situation: '☕ Ordering tea or snacks with less sugar',
        themSay: 'Counter: "Yes sir/ma’am, what can I get for you?"',
        polite: 'Could I please have one masala tea with less sugar?',
        casual: 'One less-sugar tea please, and pack it to go!',
        examplePair: 'Ex 1: "Please pack two samosas to go." • Ex 2: "Could I also get water?"',
        mistakeToAvoid: 'Give me one tea, less sweet fast.',
        hint: '"Could I please have..." sounds courteous everywhere.'
      },
      {
        id: 'sp_b5', cat: 'transit', situation: '🚌 Checking if a city bus stops near the hospital',
        themSay: 'Conductor: "Step inside, where are you getting down?"',
        polite: 'Excuse me, does this bus stop near the Civil Hospital? How much is one ticket?',
        casual: 'Bhaiya, will this go past Civil Hospital? One ticket please!',
        examplePair: 'Ex 1: "Please tell me when the stop arrives." • Ex 2: "Here is exact change."',
        mistakeToAvoid: 'Bus going hospital or no? Tell fast!',
        hint: 'Confirm both the stop AND ticket price in one smooth sentence.'
      },
      {
        id: 'sp_b6', cat: 'home', situation: '📞 Asking an unfamiliar caller to speak slowly',
        themSay: 'Caller: "Sir-calling-from-courier-hub-sector-4..."',
        polite: 'I did not catch that clearly—could you please speak a little slowly?',
        casual: 'Sorry, the signal is weak—can you repeat that slowly?',
        examplePair: 'Ex 1: "Could you repeat the gate number?" • Ex 2: "Okay, got it now—thank you!"',
        mistakeToAvoid: 'Speak slow slow! No understand coming!',
        hint: 'Politely blaming weak signal works well without sounding awkward.'
      },
      {
        id: 'sp_b7', cat: 'market', situation: '💊 Asking a chemist to mark pill timing on the strip',
        themSay: 'Chemist: "Here are your three tablet strips."',
        polite: 'Could you please mark whether these go before or after meals?',
        casual: 'Please write morning and night on the strip so Mom remembers!',
        examplePair: 'Ex 1: "Is this taken with warm water?" • Ex 2: "Wait—what is the expiry date?"',
        mistakeToAvoid: 'Write eat time pill paper back.',
        hint: 'Say "before or after meals" cleanly—every pharmacist knows it.'
      },
      {
        id: 'sp_b8', cat: 'bank', situation: '👋 First day greeting a supervisor or front-desk team',
        themSay: 'Supervisor: "Welcome! Today is your first morning here, right?"',
        polite: 'Good morning! Yes, I joined today—please let me know how I can help.',
        casual: 'Hi! Excited to start today—happy to help wherever needed!',
        examplePair: 'Ex 1: "Where should I keep my bag?" • Ex 2: "Could you show me the daily register?"',
        mistakeToAvoid: 'I new join today, tell duty work.',
        hint: 'Smile slightly and speak slightly slower on "Good morning".'
      },
      {
        id: 'sp_b9', cat: 'transit', situation: '🎫 Asking which railway platform a train arrives on',
        themSay: 'Enquiry Clerk: "Yes, tell me your train number."',
        polite: 'Excuse me, which platform does the 8:30 Express arrive on?',
        casual: 'Hey, which platform for the 8:30 Express?',
        examplePair: 'Ex 1: "Is the train running on time?" • Ex 2: "Where does Coach S4 stop?"',
        mistakeToAvoid: 'Which number train coming place?',
        hint: 'Put "which platform" right at the start.'
      },
      {
        id: 'sp_b10', cat: 'home', situation: '🔧 Calling a plumber about a leaking tap',
        themSay: 'Plumber: "Hello? What repair is needed?"',
        polite: 'Hello, our kitchen pipe is leaking—when is the earliest you can visit?',
        casual: 'Hi bhaiya, our kitchen tap is leaking—can you drop by today?',
        examplePair: 'Ex 1: "We turned off the main valve." • Ex 2: "Building 2, Flat 204."',
        mistakeToAvoid: 'Water leaking full room come urgent!',
        hint: 'State WHAT broke + WHEN they can visit cleanly.'
      },
      {
        id: 'sp_b11', cat: 'bank', situation: '🏦 Asking at reception which desk handles passbooks',
        themSay: 'Bank Guard: "Yes, what work do you have today?"',
        polite: 'Good morning, could you tell me which counter updates passbooks?',
        casual: 'Hi, where do we get passbooks printed today?',
        examplePair: 'Ex 1: "Do I need a queue token first?" • Ex 2: "Thanks, I will wait at Counter 2."',
        mistakeToAvoid: 'Passbook print make fast where?',
        hint: 'Use "which counter handles..." for any bank or govt window.'
      },
      {
        id: 'sp_b12', cat: 'home', situation: '🍲 Welcoming a neighbor or guest home warmly',
        themSay: 'Guest: "Hello! Sorry for arriving ten minutes late."',
        polite: 'No problem at all—please come in and make yourself comfortable!',
        casual: 'Hey, come on in! Want hot tea or cold water?',
        examplePair: 'Ex 1: "Leave your shoes right here." • Ex 2: "Have a seat!"',
        mistakeToAvoid: 'Sit sit inside, what good name?',
        hint: '"Come on in" + "Have a seat" always feels warm.'
      },
      {
        id: 'sp_b13', cat: 'market', situation: '🧾 Asking a shopkeeper gently for a printed receipt',
        themSay: 'Cashier: "All packed—anything else?"',
        polite: 'Thank you! Could I please get a printed receipt as well?',
        casual: 'Thanks! Can you share the bill or receipt too?',
        examplePair: 'Ex 1: "I need it for warranty records." • Ex 2: "Thank you, have a good day!"',
        mistakeToAvoid: 'Give paper proof money cut.',
        hint: 'Keep "printed receipt" clear and distinct.'
      },
      {
        id: 'sp_b14', cat: 'transit', situation: '🚕 Paying an auto driver smoothly at drop-off',
        themSay: 'Driver: "That makes seventy rupees at the main gate."',
        polite: 'Thank you for driving safely—here is seventy rupees by UPI.',
        casual: 'Here is seventy on QR—check once, thanks!',
        examplePair: 'Ex 1: "Did the payment show up?" • Ex 2: "Safe travels!"',
        mistakeToAvoid: 'Done money, see phone fast.',
        hint: 'Wait one second until their sound box or phone confirms receipt.'
      },
      {
        id: 'sp_b15', cat: 'home', situation: '📚 Showing parents calmly how to check a WhatsApp PDF',
        themSay: 'Parent: "Why won’t this clinic report open when I tap?"',
        polite: 'Take your time—wait two seconds for the download circle, then tap open.',
        casual: 'Hold on Mom—tap the little arrow first, let it load!',
        examplePair: 'Ex 1: "Never tap green ad pop-ups." • Ex 2: "Look—it opened cleanly!"',
        mistakeToAvoid: 'Why always tap wrong give phone!',
        hint: 'Encouraging patience builds confidence for parents.'
      },
      {
        id: 'sp_b16', cat: 'bank', situation: '☎️ Refusing an unknown scam caller asking for OTP',
        themSay: 'Scam Caller: "Tell me the 6-digit OTP or SIM closes tonight!"',
        polite: 'I never share OTPs on phone calls—I will check at my bank branch directly.',
        casual: 'Real banks never ask for OTPs. Disconnecting now!',
        examplePair: 'Ex 1: "Do not call this number again." • Ex 2: "I will visit my home branch."',
        mistakeToAvoid: 'Wait sir OTP 4829 save account!',
        hint: 'Speak firmly and hang up immediately—zero hesitation.'
      }
    ],
    intermediate: [
      {
        id: 'sp_i1', cat: 'transit', situation: '🚇 Asking a commuter or guard for metro directions',
        themSay: 'Commuter: "Sure, where are you trying to get?"',
        polite: 'Excuse me, could you tell me the way to the metro station?',
        casual: 'Hey, is the metro station straight past the petrol pump?',
        examplePair: 'Ex 1: "Should I cross at the footbridge?" • Ex 2: "Is it within walking distance?"',
        mistakeToAvoid: 'Tell me where is station going!',
        hint: 'In polite questions, say "...where the station is" or "the way to...".'
      },
      {
        id: 'sp_i2', cat: 'bank', situation: '🏦 Reporting a failed UPI transfer that debited your account',
        themSay: 'Bank Clerk: "Show me your SMS—did it fail at the shop?"',
        polite: 'Yes—my UPI payment failed, yet the amount was debited. Which counter helps?',
        casual: 'My money got cut on UPI without going through—can we check this reference ID?',
        examplePair: 'Ex 1: "Here is the 12-digit UTR code." • Ex 2: "When will it auto-reverse?"',
        mistakeToAvoid: 'UPI thiefed cash, give back urgent!',
        hint: 'Stay calm and show the 12-digit UTR number cleanly.'
      },
      {
        id: 'sp_i3', cat: 'market', situation: '👕 Exchanging a shirt size with your original store bill',
        themSay: 'Staff: "Did you bring the price tag and bill?"',
        polite: 'I have the original receipt—could I exchange this shirt for a medium size?',
        casual: 'Hey, can I swap this for a medium? I brought the bill.',
        examplePair: 'Ex 1: "It is completely unworn." • Ex 2: "Do you have black in Medium?"',
        mistakeToAvoid: 'Take back, change size must do.',
        hint: 'Mention "original receipt" and "medium size" upfront.'
      },
      {
        id: 'sp_i4', cat: 'transit', situation: '🚕 Confirming exact drop-off spot with an auto or cab driver',
        themSay: 'Driver: "Traffic is piling near the flyover—where should I pull over?"',
        polite: 'Could you please drop me off right outside Station Gate Two?',
        casual: 'Drop me right here near the medical store, please!',
        examplePair: 'Ex 1: "Before the signal is totally fine." • Ex 2: "Wait by the left curb."',
        mistakeToAvoid: 'Make drop me front station side.',
        hint: 'Use "drop me off" cleanly in every city.'
      },
      {
        id: 'sp_i5', cat: 'market', situation: '🤝 Bargaining politely on two items at a local stall',
        themSay: 'Seller: "Both kurtas together come to ₹1,200 fixed."',
        polite: 'That is a bit above my budget—could you offer a small discount for buying two?',
        casual: 'Bhaiya, what is your best price if I take both today?',
        examplePair: 'Ex 1: "Could we settle around ₹1,000?" • Ex 2: "Deal—pack both cleanly!"',
        mistakeToAvoid: 'Very high rate cheating make cheap!',
        hint: '"A bit above my budget" stays polite while negotiating cleanly.'
      },
      {
        id: 'sp_i6', cat: 'home', situation: '🔊 Asking a neighbor gently to lower loud music late at night',
        themSay: 'Neighbor: "Hey! Everything alright?"',
        polite: 'Sorry to disturb—my parents have an early train; would you mind lowering the volume?',
        casual: 'Hey friend, mind turning the speaker down a bit? We are turning in early!',
        examplePair: 'Ex 1: "Just slightly after 10 PM helps." • Ex 2: "Thank you so much for understanding!"',
        mistakeToAvoid: 'Stop DJ noise! Full headache!',
        hint: '"Would you mind + -ing" keeps relationships friendly.'
      },
      {
        id: 'sp_i7', cat: 'bank', situation: '💼 Asking HR calmly about shift timing & monthly pay date',
        themSay: 'HR Manager: "Do you have any questions about the role before joining Monday?"',
        polite: 'Thank you—could you confirm our monthly salary credit date and weekly off day?',
        casual: 'Just one quick check: when is salary credited and which day is weekly off?',
        examplePair: 'Ex 1: "Are shifts fixed 9 to 6?" • Ex 2: "Thank you, see you Monday!"',
        mistakeToAvoid: 'How much money in hand, Sunday free?',
        hint: 'Ask pay date + weekly off once together neatly.'
      },
      {
        id: 'sp_i8', cat: 'home', situation: '🏥 Checking doctor wait time & fee calmly at clinic reception',
        themSay: 'Receptionist: "Dr. Verma is inside with a patient—did you want a token?"',
        polite: 'Yes please—what is the approximate wait time, and is follow-up included?',
        casual: 'Yes, token please! Roughly how long is the wait right now?',
        examplePair: 'Ex 1: "Does registration include 5-day follow-up?" • Ex 2: "We will wait outside."',
        mistakeToAvoid: 'How much late doctor coming urgent?',
        hint: '"Approximate wait time" sounds clear and patient.'
      },
      {
        id: 'sp_i9', cat: 'transit', situation: '✈️/🚆 Asking about seat choice & luggage limits cleanly',
        themSay: 'Desk Agent: "May I see your ID and booking reference?"',
        polite: 'Here you go—could I request a window seat if one is available?',
        casual: 'Here is my ID—any chance there is a window seat free?',
        examplePair: 'Ex 1: "Is this cabin bag within limit?" • Ex 2: "Which gate boards at ten?"',
        mistakeToAvoid: 'Give window seat, how many luggages?',
        hint: 'Never add -s to "luggage"—always say "how much luggage".'
      },
      {
        id: 'sp_i10', cat: 'home', situation: '🏠 Confirming monthly rent payment & asking a receipt',
        themSay: 'Landlord: "Received your WhatsApp message just now."',
        polite: 'Good evening sir, I transferred this month’s rent by UPI—could you share a receipt for office records?',
        casual: 'Hi uncle, sent rent on UPI! Mind sending a receipt for office tax records?',
        examplePair: 'Ex 1: "Confirm once it reflects." • Ex 2: "Appreciate it!"',
        mistakeToAvoid: 'Money sent, give paper receipt.',
        hint: 'Mentioning "office tax records" makes receipt requests normal and smooth.'
      },
      {
        id: 'sp_i11', cat: 'bank', situation: '💡 Checking a doubled electricity bill without arguing',
        themSay: 'Billing Clerk: "Yes, tell me your consumer account number."',
        polite: 'Here is my number—our bill seems much higher than usual; could we verify the meter reading?',
        casual: 'Our bill jumped double this month—can you check if it was estimated?',
        examplePair: 'Ex 1: "Here is last month’s paid slip." • Ex 2: "Could you share a revised slip?"',
        mistakeToAvoid: 'Why double bill put cheating?!',
        hint: 'Saying "seems higher than usual" gets clerks checking fast.'
      },
      {
        id: 'sp_i12', cat: 'transit', situation: '📱 Guiding a lost delivery rider past a confusing corner',
        themSay: 'Rider: "Maps shows I arrived, I only see a government school!"',
        polite: 'Keep the school on your left and drive fifty meters to the red medical store.',
        casual: 'Go fifty steps past the school—I am right near the medical shop!',
        examplePair: 'Ex 1: "Look for Gate No. 2." • Ex 2: "Stay on line, I am stepping out."',
        mistakeToAvoid: 'Left turn come straight back!',
        hint: 'Anchor every turn to one bright store or gate.'
      },
      {
        id: 'sp_i13', cat: 'bank', situation: '🎙️ Reporting poor phone audio clearly during a work call',
        themSay: 'Caller: "...verify...account...Thursday..."',
        polite: 'Excuse me, your voice is breaking up slightly—could you repeat the date?',
        casual: 'Sorry, audio is cutting out—can you say that last part again?',
        examplePair: 'Ex 1: "Let me step near the balcony." • Ex 2: "Yes, loud and clear now!"',
        mistakeToAvoid: 'Voice cracking-cracking coming!',
        hint: 'Use "breaking up" instead of "cracking".'
      },
      {
        id: 'sp_i14', cat: 'home', situation: '🏫 Asking a school clerk cleanly for a bonafide certificate',
        themSay: 'Clerk: "Yes student, which form do you need?"',
        polite: 'Excuse me sir, I need a bonafide certificate for a bank scholarship—how many days will it take?',
        casual: 'Hi sir, need a bonafide letter for my bank scholarship—which window handles it?',
        examplePair: 'Ex 1: "Do I attach my ID photocopy?" • Ex 2: "Should I collect it Thursday?"',
        mistakeToAvoid: 'Make certificate urgent scholarship!',
        hint: 'State the reason ("for a bank scholarship") right away.'
      },
      {
        id: 'sp_i15', cat: 'market', situation: '🔌 Asking about warranty & physical check for a faulty kettle',
        themSay: 'Counter: "When did you purchase this appliance?"',
        polite: 'I bought this twenty days ago with the original bill—may I request warranty service?',
        casual: 'Bought it three weeks back and it stopped heating—can we check warranty replacement?',
        examplePair: 'Ex 1: "Zero physical damage on it." • Ex 2: "Please share a service slip."',
        mistakeToAvoid: 'Duplicate piece sold return cash!',
        hint: 'Keeping bill + saying "no physical damage" speeds swaps up.'
      },
      {
        id: 'sp_i16', cat: 'bank', situation: '🤒 Calling work responsibly when down with a fever',
        themSay: 'Manager: "Morning—will you make the 9 AM opening counter?"',
        polite: 'Good morning sir, I have a high fever today—Pooja has my urgent register until tomorrow.',
        casual: 'Morning! Down with fever today—shared today’s urgent list with Pooja already.',
        examplePair: 'Ex 1: "I will update you tomorrow morning." • Ex 2: "Sorry for the short notice."',
        mistakeToAvoid: 'Fever came, absent today.',
        hint: 'Name who is covering your urgent work.'
      }
    ],
    advanced: [
      {
        id: 'sp_a1', cat: 'bank', situation: '💼 Answering "Tell me about yourself" in a job interview cleanly',
        themSay: 'Interviewer: "Walk me through your background and why you fit well."',
        polite: 'Thank you for this opportunity—I graduated recently, stay punctual, and learn billing systems fast.',
        casual: 'Thanks for calling me in! I pick up new tools quickly and handle customers calmly.',
        examplePair: 'Ex 1: "I reduced queue waits in my last part-time role." • Ex 2: "Ready for morning shifts."',
        mistakeToAvoid: 'Myself Rohit, passed out in 2024.',
        hint: 'Say "graduated", never "passed out" (which means fainted).'
      },
      {
        id: 'sp_a2', cat: 'home', situation: '🏥 Explaining multi-day symptoms & medicine precautions to a doctor',
        themSay: 'Doctor: "Tell me cleanly when this started and what bothers you most."',
        polite: 'I have had a sore throat and mild fever since Tuesday—should I take this after meals?',
        casual: 'Doc, my throat has been sore since Tuesday—should I avoid cold water too?',
        examplePair: 'Ex 1: "No known drug allergies." • Ex 2: "When should I come for a follow-up?"',
        mistakeToAvoid: 'I am having fever from Tuesday.',
        hint: 'Pair "I have had..." with "since Tuesday" for exact duration.'
      },
      {
        id: 'sp_a3', cat: 'home', situation: '🏫 Collaborating calmly with your child’s teacher at a PTM',
        themSay: 'Teacher: "She reads silently well, though rushes aloud in class."',
        polite: 'Thank you for your feedback—what small areas can we practice together at home?',
        casual: 'Thanks for letting me know—we will practice ten minutes aloud at home!',
        examplePair: 'Ex 1: "Any extra workbook you suggest?" • Ex 2: "Feel free to message anytime."',
        mistakeToAvoid: 'What complaint coming from my daughter?',
        hint: 'Keep tone collaborative so teachers share honest tips.'
      },
      {
        id: 'sp_a4', cat: 'market', situation: '📊 Resolving a duplicate charge calmly without raising your voice',
        themSay: 'Store Supervisor: "Show me where the receipt total seems off."',
        polite: 'Excuse me, there seems to be a small mistake at line three—could we check this charge?',
        casual: 'Hey, I think this item got billed twice—mind checking once with my receipt?',
        examplePair: 'Ex 1: "Here is my UPI transaction ID." • Ex 2: "Please share the refund slip."',
        mistakeToAvoid: 'Why you cheated extra money on bill?!',
        hint: '"There seems to be..." flags billing issues firmly and politely.'
      },
      {
        id: 'sp_a5', cat: 'bank', situation: '🏧 Logging an ATM cash-timeout claim safely inside the branch',
        themSay: 'Branch Officer: "Which ATM machine and at what time did it time out?"',
        polite: 'The lobby ATM timed out at 4:12 PM without dispensing cash—could we log this reference note?',
        casual: 'ATM #2 timed out without giving cash—I kept the slip to log a safety note.',
        examplePair: 'Ex 1: "Here is my debit SMS screenshot." • Ex 2: "When does reversal complete?"',
        mistakeToAvoid: 'ATM ate my note, give cash now!',
        hint: '"Did not dispense cash" is the exact official banking phrase.'
      },
      {
        id: 'sp_a6', cat: 'bank', situation: '💳 Explaining why you left your previous workplace positively',
        themSay: 'Interviewer: "Why are you leaving your current job after two years?"',
        polite: 'I learned solid customer-billing fundamentals there, and now I seek long-term growth.',
        casual: 'Great experience there—now looking for steady day shifts with room to learn.',
        examplePair: 'Ex 1: "Ready for new responsibility." • Ex 2: "Thankful for my past team."',
        mistakeToAvoid: 'Old manager very rude, shouting daily!',
        hint: 'Never criticize former bosses—focus 100% on future growth.'
      },
      {
        id: 'sp_a7', cat: 'bank', situation: '📅 Asking for 2-day family leave with shift cover pre-arranged',
        themSay: 'Supervisor: "Friday is our weekly stock-count day."',
        polite: 'I understand—Ananya has agreed to swap shifts with me, and my sheets are updated.',
        casual: 'Sorted already—Ananya agreed to swap Friday, and I pre-filled tomorrow’s sheet!',
        examplePair: 'Ex 1: "I will be reachable on phone." • Ex 2: "Back bright and early Saturday."',
        mistakeToAvoid: 'Going hometown tomorrow, nobody there my problem!',
        hint: 'Offer the shift cover solution in the same sentence.'
      },
      {
        id: 'sp_a8', cat: 'transit', situation: '🚉 Handling a missed connection or delayed train calmly at enquiry',
        themSay: 'Counter Officer: "Your train arrived two hours late due to fog."',
        polite: 'Since my morning train was delayed, could you guide me on booking the next available departure?',
        casual: 'My first train arrived late—can this ticket transfer to the next express?',
        examplePair: 'Ex 1: "Where can I collect a delay certificate?" • Ex 2: "Any general seats open?"',
        mistakeToAvoid: 'Train missed fault yours, adjust me fast!',
        hint: 'Polite inquiries at enquiry counters get fast help with alternatives.'
      },
      {
        id: 'sp_a9', cat: 'home', situation: '🗣️ Expressing disagreement respectfully in a housing society meeting',
        themSay: 'Member: "Let us lock the back park gate at seven PM sharp!"',
        polite: 'I understand the concern about noise; however, locking at nine PM helps late office commuters.',
        casual: 'Fair point about noise—maybe nine PM with a quiet notice balances both sides?',
        examplePair: 'Ex 1: "Could we trial nine PM for two weeks?" • Ex 2: "Thank you for hearing everyone."',
        mistakeToAvoid: 'Very stupid rule! Nobody agrees seven PM!',
        hint: 'Acknowledge the other view first before suggesting a compromise.'
      },
      {
        id: 'sp_a10', cat: 'market', situation: '📑 Reviewing loan, EMI, or insurance terms before signing',
        themSay: 'Agent: "Everything is standard—just sign these last three pages."',
        polite: 'Before signing anything, could you summarize all exclusions and waiting periods in writing?',
        casual: 'Thanks—let me take an unsigned copy home tonight to verify total yearly charges.',
        examplePair: 'Ex 1: "Are there any foreclosure penalties?" • Ex 2: "I will decide calmly tomorrow."',
        mistakeToAvoid: 'Okay nice, where signature put fast?',
        hint: 'Never rush financial signatures—ask for exclusions in writing.'
      },
      {
        id: 'sp_a11', cat: 'bank', situation: '✅ Owning a small work typo early before parcels leave',
        themSay: 'Lead: "Wait, why are two printed labels sitting on your desk?"',
        polite: 'I spotted a PIN-code entry error on two labels and am printing corrected copies right now.',
        casual: 'Caught a small typo before the rider left—fixing both labels right away!',
        examplePair: 'Ex 1: "I verified the rest of the batch." • Ex 2: "Vans stay right on schedule."',
        mistakeToAvoid: 'Computer fault slow typing mistake did!',
        hint: 'Managers respect catching mistakes early with a clean fix.'
      },
      {
        id: 'sp_a12', cat: 'home', situation: '🔋 Confirming apartment maintenance & security deposit terms before shifting',
        themSay: 'Owner: "Monthly rent is ten thousand due every fifth."',
        polite: 'That sounds clear—is monthly maintenance included, and is the security deposit fully refundable?',
        casual: 'Got it! Quick check: is maintenance extra, and do we get a written rent agreement?',
        examplePair: 'Ex 1: "How many months notice applies?" • Ex 2: "Are water charges split evenly?"',
        mistakeToAvoid: 'Extra hidden light deposit cut or full?',
        hint: 'Confirming notice period + deposit return upfront avoids end-of-stay stress.'
      }
    ]
  };

  function generateExtraSpeakingCard(idx, lvl) {
    const conv = generateInfinityConversation(null, idx + 7, null);
    return {
      id: `sp_inf_${lvl}_${idx}`,
      cat: ['transit', 'market', 'bank', 'home'][idx % 4],
      situation: `♾️ Fresh Practice: ${conv.title}`,
      themSay: `Scenario cue: ${conv.sub}`,
      polite: conv.phrases[0] || 'Could you please explain that one more time?',
      casual: conv.phrases[1] || conv.phrases[0] || 'Hey, can you confirm that once?',
      examplePair: `Ex 1: "${conv.phrases[2] || ''}" • Ex 2: "${conv.phrases[3] || ''}"`,
      mistakeToAvoid: 'Rushing incomplete words without saying Excuse me / Thank you.',
      hint: 'Practice reading both Polite and Casual aloud at a comfortable pace.'
    };
  }

  // ==========================================================================
  // LISTEN & LEARN STUDIO: REAL-WORLD AUDIO PACKS (16 Multi-Line Ear Clips)
  // ==========================================================================
  const LISTEN_AUDIO_PACKS = {
    announcements: [
      {
        id: 'll_ann_1', pack: 'announcements',
        title: 'Railway Platform Change Alert',
        speakerNote: '🚉 Station PA • Listen for train number & platform',
        lines: [
          'May I have your attention please, passengers traveling to Jaipur.',
          'Express Train 12951 has been shifted from Platform 2 to Platform 4.',
          'Coach S4 will halt near overhead indicator board number six.',
          'Please cross safely via the footbridge before 8:40 AM departure.'
        ],
        cloze: {
          before: 'Coach S4 will halt near indicator board',
          blank: 'six',
          after: 'on Platform 4.',
          options: ['six', 'twelve', 'two'],
          explain: 'Station PA announced overhead indicator board number six on Platform 4.'
        },
        quiz: [
          { q: 'Which platform did Train 12951 shift to?', opts: ['Platform 2', 'Platform 4', 'Platform 6'], ans: 1, exp: 'It shifted from Platform 2 to Platform 4.' },
          { q: 'How are passengers advised to cross safely?', opts: ['Walk across tracks', 'Use the footbridge', 'Wait outside gate'], ans: 1, exp: 'Station announcements remind passengers to cross via the footbridge.' }
        ]
      },
      {
        id: 'll_ann_2', pack: 'announcements',
        title: 'Last Metro Gate & Token Notice',
        speakerNote: '🚇 Metro Speaker • Catch timing & destination',
        lines: [
          'Attention commuters heading towards Rajiv Chowk on the Yellow Line.',
          'This is the final train of the night departing in four minutes.',
          'Token counters downstairs are now closed; please use smart card or QR ticket.',
          'Mind the gap between the platform and the train doors while boarding.'
        ],
        cloze: {
          before: 'The final Yellow Line train departs in',
          blank: 'four',
          after: 'minutes.',
          options: ['four', 'twenty', 'ten'],
          explain: 'You heard: "departing in four minutes".'
        },
        quiz: [
          { q: 'Which payment works when token counters are closed?', opts: ['Cash only inside coach', 'Smart card or QR ticket', 'Cheque'], ans: 1, exp: 'Smart card or mobile QR ticket works after night counters close.' },
          { q: 'Which color metro line is announced?', opts: ['Blue Line', 'Yellow Line', 'Green Line'], ans: 1, exp: 'The train runs on the Yellow Line towards Rajiv Chowk.' }
        ]
      },
      {
        id: 'll_ann_3', pack: 'announcements',
        title: 'Evening Clinic Token & Cabin Call',
        speakerNote: '🏥 Clinic Desk • Listen for token numbers & rules',
        lines: [
          'Good evening patients—Dr. Verma has resumed evening OPD in Cabin B.',
          'Tokens number 18, 19, and 20 may proceed to the waiting bench outside Cabin B.',
          'Please keep your previous prescription slip and blood report ready inside.',
          'Lab reports collected after 7 PM will arrive on WhatsApp before nine.'
        ],
        cloze: {
          before: 'Tokens 18 to 20 should wait outside',
          blank: 'Cabin B',
          after: 'with prior slips ready.',
          options: ['Cabin B', 'Counter 5', 'Gate 2'],
          explain: 'Dr. Verma is seated in Cabin B for evening OPD.'
        },
        quiz: [
          { q: 'What should patients keep ready before entering?', opts: ['Previous prescription & report', 'ATM card only', 'Original passport'], ans: 0, exp: 'Keep previous prescription and blood reports ready.' },
          { q: 'How will late evening lab reports arrive?', opts: ['By postal mail next week', 'On WhatsApp before nine', 'Pick up at midnight'], ans: 1, exp: 'Reports send directly on WhatsApp before nine.' }
        ]
      },
      {
        id: 'll_ann_4', pack: 'announcements',
        title: 'Highway Bus Gate & Baggage Warning',
        speakerNote: '🚌 Bus Terminal • Catch bay number & break timing',
        lines: [
          'Passengers for the 6:15 PM Volvo coach to Chandigarh, please proceed to Bay 9.',
          'Heavy suitcases will be loaded underneath with numbered luggage tags.',
          'Keep your cash, phones, and medicines inside your hand backpack.',
          'There will be one fifteen-minute dinner halt near Karnal at nine.'
        ],
        cloze: {
          before: 'Passengers should proceed to',
          blank: 'Bay 9',
          after: 'before 6:15 PM.',
          options: ['Bay 9', 'Platform 1', 'Gate 14'],
          explain: 'The announcement directed passengers to Bay 9.'
        },
        quiz: [
          { q: 'What should passengers keep inside their hand backpack?', opts: ['Heavy trunks', 'Cash, phones & medicines', 'Bus tire spare'], ans: 1, exp: 'Always keep valuables and medicines safely inside hand bags.' },
          { q: 'How long is the dinner halt near Karnal?', opts: ['5 minutes', '15 minutes', '45 minutes'], ans: 1, exp: 'There is one 15-minute dinner stop at nine.' }
        ]
      }
    ],
    calls: [
      {
        id: 'll_call_1', pack: 'calls',
        title: 'Fast Delivery Rider Outside Gate',
        speakerNote: '📦 Street Call • Catch landmark & 4-digit PIN',
        lines: [
          'Hello sir, I crossed the red medical shop near Sector 12 just now.',
          'Maps stopped near the temple lane—do I turn left or wait at the blue gate?',
          'Also, this grocery box requires your 4-digit OTP code before handover.',
          'No cash is due—your prepaid UPI order is already marked paid.'
        ],
        cloze: {
          before: 'The rider just crossed the',
          blank: 'medical shop',
          after: 'near Sector 12.',
          options: ['medical shop', 'petrol pump', 'railway bridge'],
          explain: 'The landmark mentioned by the caller was the red medical shop.'
        },
        quiz: [
          { q: 'Does this parcel require cash on delivery?', opts: ['Yes, 250 rupees', 'No, prepaid UPI is paid', 'Check with bank'], ans: 1, exp: 'The order is already marked paid via UPI.' },
          { q: 'What does the rider need before handing over the box?', opts: ['Original PAN card', '4-digit OTP code', 'Passport photo'], ans: 1, exp: 'Share the 4-digit delivery OTP code to close the order.' }
        ]
      },
      {
        id: 'll_call_2', pack: 'calls',
        title: 'Landlord Morning Water & Key Note',
        speakerNote: '🏠 Voice Note • Catch morning pump time & guard key',
        lines: [
          'Good morning! Quick message—overhead tank cleaning starts at 11 AM today.',
          'We switched the morning water pump early, so fill storage buckets before ten.',
          'I left the terrace store spare key with Ramesh uncle at the main gate.',
          'Please lock the terrace latch cleanly once the plumber checks the valve.'
        ],
        cloze: {
          before: 'Overhead tank cleaning begins at',
          blank: '11 AM',
          after: 'today.',
          options: ['11 AM', '7 AM', '4 PM'],
          explain: 'Fill buckets before 10 AM because tank cleaning begins at 11 AM.'
        },
        quiz: [
          { q: 'Who holds the spare terrace key?', opts: ['The postman', 'Ramesh uncle at main gate', 'Next-door milkman'], ans: 1, exp: 'Ramesh uncle at the main gate holds the spare key.' },
          { q: 'By what time should buckets be filled?', opts: ['Before 10 AM', 'After 6 PM', 'Around midnight'], ans: 0, exp: 'The landlord advised filling buckets before ten.' }
        ]
      },
      {
        id: 'll_call_3', pack: 'calls',
        title: 'Electrician Cost & Part Quote Call',
        speakerNote: '🔧 Repair Call • Catch amount & time needed',
        lines: [
          'Hello bhaiya, I inspected the tripped MCB switch near your kitchen board.',
          'A burnt modular socket caused the short circuit behind the fridge.',
          'Replacing the socket takes twenty minutes and costs 350 rupees including labor.',
          'Should I go ahead and buy a genuine 16-amp anchor socket from the corner shop?'
        ],
        cloze: {
          before: 'The repair costs',
          blank: '350 rupees',
          after: 'including labor.',
          options: ['350 rupees', '950 rupees', '120 rupees'],
          explain: 'The electrician quoted 350 rupees including socket and labor.'
        },
        quiz: [
          { q: 'What caused the short circuit?', opts: ['Broken water tap', 'Burnt modular socket behind fridge', 'Dead remote battery'], ans: 1, exp: 'A burnt socket behind the fridge tripped the MCB.' },
          { q: 'How long will replacement take?', opts: ['Two days', 'Twenty minutes', 'Three hours'], ans: 1, exp: 'He estimated twenty minutes cleanly.' }
        ]
      },
      {
        id: 'll_call_4', pack: 'calls',
        title: 'Boss Traffic & Morning Shift Shift-Call',
        speakerNote: '💼 Office Call • Catch store opening instructions',
        lines: [
          'Hi Kabir, heavy waterlogging near the flyover delayed my cab by thirty minutes.',
          'Can you collect the front shutter key from Security and open Register 1 at nine sharp?',
          'Verify that the UPI soundbox battery is charged before the first customer arrives.',
          'I will reach by 9:35 AM and handle yesterday’s pending stock entry.'
        ],
        cloze: {
          before: 'Open Register 1 at',
          blank: 'nine sharp',
          after: 'and check the UPI battery.',
          options: ['nine sharp', 'noon', 'eleven'],
          explain: 'Cab delay means Kabir opens Register 1 right at 9 AM.'
        },
        quiz: [
          { q: 'What battery should Kabir check before opening?', opts: ['Car remote', 'UPI soundbox battery', 'Torch'], ans: 1, exp: 'Check the UPI soundbox charge before customers arrive.' },
          { q: 'Where is the front shutter key kept?', opts: ['Inside dustbin', 'With Security', 'Bank locker'], ans: 1, exp: 'Collect the key from Security.' }
        ]
      }
    ],
    ivr_work: [
      {
        id: 'll_ivr_1', pack: 'ivr_work',
        title: 'Bank Failed UPI Helpline Menu',
        speakerNote: '🏦 Automated IVR • Catch exact keypad number',
        lines: [
          'Welcome to National Bank Customer Support—your call may be recorded for training.',
          'Press 1 immediately to block a lost ATM debit card or freeze mobile banking.',
          'Press 2 to report a failed UPI transfer where your balance was debited.',
          'Keep your 12-digit UTR reference number ready before speaking to our officer.'
        ],
        cloze: {
          before: 'Keep your 12-digit',
          blank: 'UTR',
          after: 'reference number ready.',
          options: ['UTR', 'PIN', 'CVV'],
          explain: 'Never share PIN/CVV—banks ask ONLY for the 12-digit UTR transaction ID.'
        },
        quiz: [
          { q: 'Which key handles a debited failed UPI transaction?', opts: ['Press 1', 'Press 2', 'Press 9'], ans: 1, exp: 'Press 2 for failed UPI debit complaints.' },
          { q: 'Which number should you NEVER share on calls?', opts: ['12-digit UTR', 'ATM PIN / OTP', 'Complaint ticket'], ans: 1, exp: 'Never share ATM PIN or OTP; only use the UTR ID.' }
        ]
      },
      {
        id: 'll_ivr_2', pack: 'ivr_work',
        title: 'Bank KYC Counter Document Check',
        speakerNote: '🪪 Official Desk • Catch required documents cleanly',
        lines: [
          'Good morning! Routine KYC updates are processed at Counter 3 between ten and two.',
          'Please bring your original Aadhaar and PAN cards for visual check.',
          'Attach two self-attested photocopies signed across the bottom by you.',
          'You will get a stamped yellow slip confirming your update takes 24 hours.'
        ],
        cloze: {
          before: 'Attach two',
          blank: 'self-attested',
          after: 'photocopies signed by you.',
          options: ['self-attested', 'empty', 'plastic'],
          explain: 'Self-attested means photocopies signed cleanly by you.'
        },
        quiz: [
          { q: 'Which counter processes KYC updates?', opts: ['Counter 1', 'Counter 3', 'Counter 8'], ans: 1, exp: 'Counter 3 handles routine KYC between 10 AM and 2 PM.' },
          { q: 'How long does the update take to reflect?', opts: ['24 hours', '3 months', 'Immediately in 1 sec'], ans: 0, exp: 'Confirmed via yellow slip to update within 24 hours.' }
        ]
      },
      {
        id: 'll_ivr_3', pack: 'ivr_work',
        title: 'School Admission Window Instructions',
        speakerNote: '🏫 School Clerk • Catch submission dates & copies',
        lines: [
          'Hello parents! Class Five admission forms are accepted only until Friday at 1 PM.',
          'Please attach one birth certificate copy, previous transfer slip, and two photos.',
          'Annual fee slips can be paid online by UPI after document check at Window 2.',
          'Do not submit original certificates until final confirmation SMS arrives.'
        ],
        cloze: {
          before: 'Admission forms close on',
          blank: 'Friday',
          after: 'at one PM.',
          options: ['Friday', 'Monday', 'Sunday'],
          explain: 'Submit the form before Friday 1 PM at Window 2.'
        },
        quiz: [
          { q: 'Should parents hand over original certificates initially?', opts: ['Yes, give all originals', 'No, keep originals until final SMS', 'Only passport'], ans: 1, exp: 'Keep originals safe until confirmation SMS arrives.' },
          { q: 'Where are documents checked?', opts: ['Window 2', 'Gate 5', 'Library'], ans: 0, exp: 'Document check runs at Window 2.' }
        ]
      },
      {
        id: 'll_ivr_4', pack: 'ivr_work',
        title: 'Store Exchange & Warranty Desk Rule',
        speakerNote: '🛍️ Billing Counter • Catch days limit & invoice rule',
        lines: [
          'Thank you for shopping at City Electronics!',
          'Items with no physical damage qualify for direct size or fault exchange within 7 days.',
          'Always carry both the printed tax invoice and original box with charger.',
          'Cash counter refunds process instantly, while UPI returns reflect in two working days.'
        ],
        cloze: {
          before: 'Fault exchange applies within',
          blank: '7 days',
          after: 'with original bill.',
          options: ['7 days', '90 days', '1 year'],
          explain: 'Direct shop exchange works within 7 days if undamaged.'
        },
        quiz: [
          { q: 'How long do UPI returns take to reflect?', opts: ['Instant 1 second', 'Two working days', 'One month'], ans: 1, exp: 'Cash is instant; UPI returns reflect in two working days.' },
          { q: 'What two items must accompany a return?', opts: ['Printed invoice & original box', 'Utility bill', 'Train ticket'], ans: 0, exp: 'Bring printed tax invoice and original packaging.' }
        ]
      }
    ],
    stories: [
      {
        id: 'll_st_1', pack: 'stories',
        title: 'How Asha Solved a Double UPI Charge',
        speakerNote: '📖 1-Min Story • Notice calm tone + UTR tip',
        lines: [
          'Last Saturday evening, Asha paid 320 rupees for vegetables using her mobile app.',
          'Because signal blinked near the shop, the screen froze and she paid twice.',
          'Instead of shouting, Asha politely showed the 12-digit UTR code on both receipts.',
          'The shopkeeper checked his speaker history, verified the extra credit, and returned cash cleanly!'
        ],
        cloze: {
          before: 'Asha stayed calm and showed her 12-digit',
          blank: 'UTR code',
          after: 'on both payment screens.',
          options: ['UTR code', 'ATM PIN', 'DOB'],
          explain: 'Comparing transaction UTR numbers resolves double charges peacefully.'
        },
        quiz: [
          { q: 'Why did payment go through twice?', opts: ['Shopkeeper tricked her', 'Mobile signal blinked & she tapped again', 'Broken phone screen'], ans: 1, exp: 'Weak signal froze the screen, causing a second payment.' },
          { q: 'What helped verify the extra payment?', opts: ['Loud arguing', 'Showing the 12-digit UTR on both receipts', 'Calling police'], ans: 1, exp: 'Calmly comparing UTR codes resolved it cleanly.' }
        ]
      },
      {
        id: 'll_st_2', pack: 'stories',
        title: 'Vikram’s Calm First Job Interview',
        speakerNote: '📖 1-Min Story • Listen for clear structure',
        lines: [
          'Vikram felt nervous before his first interview because he worried about textbook grammar.',
          'Instead of rushing fast words, he remembered: "Speak clearly, pause, and smile warmly."',
          'When asked about himself, he simply said: "I graduated last year, stay punctual, and learn billing fast."',
          'The manager appreciated his honesty and calm confidence—and offered him the Monday shift!'
        ],
        cloze: {
          before: 'He remembered: "Speak clearly,',
          blank: 'pause',
          after: ', and smile warmly."',
          options: ['pause', 'whisper', 'shout'],
          explain: 'Pausing briefly removes nervousness and makes speech crystal clear.'
        },
        quiz: [
          { q: 'Why was Vikram initially nervous?', opts: ['No resume', 'Worried about textbook grammar', 'Missed train'], ans: 1, exp: 'He worried his English wasn’t textbook-perfect.' },
          { q: 'What impressed the hiring manager?', opts: ['Fancy big words', 'Honesty and calm confidence', 'Talking very fast'], ans: 1, exp: 'Managers value clear, honest, calm speaking far above fast jargon.' }
        ]
      },
      {
        id: 'll_st_3', pack: 'stories',
        title: 'Helping Dad Hang Up on an OTP Scam',
        speakerNote: '📖 1-Min Story • Practical digital safety lesson',
        lines: [
          'Rohan’s father got an urgent call claiming his electricity meter would cut off in two hours.',
          'The caller asked him to dial a forwarding code and share a 6-digit SMS OTP.',
          'Rohan calmly stepped in: "Real companies never demand OTPs on phone calls."',
          'They disconnected at once and verified the paid UPI receipt directly in the official app!'
        ],
        cloze: {
          before: 'Real companies never ask for',
          blank: 'OTPs',
          after: 'on phone calls.',
          options: ['OTPs', 'meter numbers', 'names'],
          explain: 'False urgency + OTP requests are always 100% scam tricks.'
        },
        quiz: [
          { q: 'What threat did the scam caller use?', opts: ['Lost parcel', 'Electricity cut in two hours', 'Free TV gift'], ans: 1, exp: 'Scammers invent urgent utility or bank cuts to cause panic.' },
          { q: 'How did Rohan verify the real bill status?', opts: ['Paid again on link', 'Checked directly in official app', 'Told OTP slowly'], ans: 1, exp: 'Always verify inside official apps or local offices directly.' }
        ]
      },
      {
        id: 'll_st_4', pack: 'stories',
        title: 'Fixing a Billing Error Without Stress',
        speakerNote: '📖 1-Min Story • Polite phrase in action',
        lines: [
          'At a crowded Sunday supermarket counter, Deepak glanced once at his printed bill before bagging items.',
          'He noticed a 150-rupee cooking oil pouch had scanned twice by mistake.',
          'Instead of blaming the tired cashier, he smiled and said: "Excuse me, line 4 seems billed twice."',
          'The cashier smiled gratefully, canceled line 4 in ten seconds, and thanked him for checking politely!'
        ],
        cloze: {
          before: 'Deepak politely said: "Excuse me, line 4',
          blank: 'seems billed',
          after: 'twice."',
          options: ['seems billed', 'was cheated', 'got stolen'],
          explain: 'Using "seems billed twice" fixes mistakes smoothly without creating fights.'
        },
        quiz: [
          { q: 'When did Deepak notice the double scan?', opts: ['Two weeks later', 'Before bagging items at counter', 'Never'], ans: 1, exp: 'Glancing at the printed bill before leaving caught it immediately.' },
          { q: 'How did the cashier respond to Deepak’s polite tone?', opts: ['Ignored him', 'Fixed line 4 in ten seconds & thanked him', 'Closed counter'], ans: 1, exp: 'Calm politeness gets instant cooperation at busy stores.' }
        ]
      }
    ],
    kids_stories: [
      {
        id: 'll_kid_1', pack: 'kids_stories',
        title: 'Barnaby Bear’s Lost Red Balloon',
        speakerNote: '🐻 Kids Storyland • Cheerful Bear & Squirrel Tale',
        lines: [
          'One sunny morning, Barnaby Bear tied his bright red balloon to a garden chair.',
          'Suddenly a playful wind blew past and lifted the balloon up into the tall oak tree.',
          '“Excuse me, Sammy Squirrel, could you peek near the top branch?” asked Barnaby politely.',
          'Sammy hopped up happily, caught the string, and both friends shared honey apples!'
        ],
        cloze: {
          before: 'A playful wind lifted Barnaby’s red',
          blank: 'balloon',
          after: 'into the oak tree.',
          options: ['balloon', 'bicycle', 'pillow'],
          explain: 'Barnaby tied his bright red balloon to the garden chair.'
        },
        quiz: [
          { q: 'Who helped Barnaby catch the balloon?', opts: ['Sammy Squirrel', 'Captain Crocodile', 'Sleepy Owl'], ans: 0, exp: 'Sammy Squirrel hopped up the tree and caught the string!' },
          { q: 'How did Barnaby ask Sammy for help?', opts: ['He shouted loudly', 'He asked politely with "Excuse me"', 'He ran inside'], ans: 1, exp: 'Barnaby said "Excuse me, could you peek near the top branch?"' }
        ]
      },
      {
        id: 'll_kid_2', pack: 'kids_stories',
        title: 'Timmy’s Talking Magic Backpack',
        speakerNote: '🎒 School Adventure • Fun morning routine story',
        lines: [
          'Timmy packed his blue school bag, but forgot where he placed his pencil box.',
          'To his surprise, his backpack whispered, “Check beside the lunchbox, Timmy!”',
          '“Thank you, Magic Bag! Have I packed my water bottle too?” Timmy laughed.',
          'Together they skipped onto the yellow school bus right on time with big smiles!'
        ],
        cloze: {
          before: 'The pencil box was hiding beside the',
          blank: 'lunchbox',
          after: 'inside his bag.',
          options: ['lunchbox', 'skateboard', 'blanket'],
          explain: 'His backpack whispered to check beside the lunchbox!'
        },
        quiz: [
          { q: 'What color was Timmy’s school bus?', opts: ['Yellow', 'Purple', 'Green'], ans: 0, exp: 'They skipped onto the yellow school bus right on time!' },
          { q: 'What item did Timmy ask about next?', opts: ['Football', 'Water bottle', 'Umbrella'], ans: 1, exp: 'Timmy asked, "Have I packed my water bottle too?"' }
        ]
      },
      {
        id: 'll_kid_3', pack: 'kids_stories',
        title: 'Detective Mia & the Cookie Crumb',
        speakerNote: '🍪 Mystery Story • Follow the funny clues',
        lines: [
          'Four chocolate cookies disappeared from Mom’s kitchen plate before snack time!',
          'Detective Mia grabbed her magnifying glass and followed tiny crumbs to the sofa.',
          'Under a blue cushion sat Muffin the puppy wearing a big chocolate smile.',
          'Mia giggled and said, “No sneaky snacks, Muffin—let us ask Mom nicely next time!”'
        ],
        cloze: {
          before: 'Detective Mia followed tiny cookie crumbs to the',
          blank: 'sofa',
          after: 'cushion.',
          options: ['sofa', 'garden', 'roof'],
          explain: 'The trail of cookie crumbs led straight to Muffin under the sofa cushion!'
        },
        quiz: [
          { q: 'Who ate the cookies?', opts: ['A squirrel', 'Muffin the puppy', 'Uncle Leo'], ans: 1, exp: 'Muffin the puppy sat behind the blue sofa cushion!' },
          { q: 'How many cookies were on the plate?', opts: ['Four', 'Ten', 'Two'], ans: 0, exp: 'Four chocolate cookies went missing before snack time.' }
        ]
      },
      {
        id: 'll_kid_4', pack: 'kids_stories',
        title: 'Pip the Penguin’s Rocket Picnic',
        speakerNote: '🚀 Space Fun • Big imagination story',
        lines: [
          'Pip the little penguin painted a cardboard box into a silver space rocket.',
          'He invited Owl and Bunny inside: “Count down with me—three, two, one, zoom!”',
          'They pretended to land on Cheese Moon and unpacked sweet mango sandwiches.',
          '“Best picnic in the galaxy!” cheered Owl as everyone clapped their wings and paws!'
        ],
        cloze: {
          before: 'Pip turned a cardboard box into a space',
          blank: 'rocket',
          after: 'ship.',
          options: ['rocket', 'bicycle', 'bathtub'],
          explain: 'They pretended to fly to the moon in their cardboard rocket!'
        },
        quiz: [
          { q: 'What snacks did they unpack on the moon?', opts: ['Spicy noodles', 'Mango sandwiches', 'Ice cubes'], ans: 1, exp: 'They unpacked sweet mango sandwiches for their space picnic!' },
          { q: 'Who joined Pip inside the rocket?', opts: ['Owl and Bunny', 'A dragon', 'A whale'], ans: 0, exp: 'Owl and Bunny counted down 3-2-1 with Pip!' }
        ]
      }
    ]
  };

  const LISTEN_BRANCH_ENDINGS = {
    ll_ann_1: {
      prompt: 'You are holding two heavy bags near Platform 2 with 4 minutes left. How do you ask the guard?',
      opts: [
        { text: 'Excuse me, is the footbridge to Platform 4 straight ahead?', best: true, reply: 'Guard: "Yes! Go straight up those steps, Coach S4 stops right below board six!"' },
        { text: 'Hey! Why train shifted without telling me?', best: false, reply: 'Guard: "Announcements ran twice, please hurry up the stairs cleanly."' }
      ]
    },
    ll_ann_2: {
      prompt: 'The token counter shutter is half down and the last train arrives in 4 minutes. What do you say at gate help?',
      opts: [
        { text: 'Could I scan a mobile QR ticket directly at the gate?', best: true, reply: 'Staff: "Yes, open UPI QR ticket on your phone and walk straight through Gate 2!"' },
        { text: 'Open counter fast, I only brought cash note!', best: false, reply: 'Staff: "Counters stay locked after 11:15 PM—please ask someone for a UPI QR."' }
      ]
    },
    ll_ann_3: {
      prompt: 'Your token is #19 and your dad’s lab test is already saved on your phone. What do you tell the assistant?',
      opts: [
        { text: 'I have the PDF report on my phone and our slip ready for Cabin B.', best: true, reply: 'Assistant: "Perfect! You can step straight inside Cabin B right after #18."' },
        { text: 'My paper lost somewhere, check computer yourself.', best: false, reply: 'Assistant: "Let us search by mobile number—please wait 5 minutes by the desk."' }
      ]
    },
    ll_ann_4: {
      prompt: 'The loader reaches for your small backpack with medicines & cash. What do you politely say?',
      opts: [
        { text: 'Please tag only the large trolley—I will carry my backpack upstairs.', best: true, reply: 'Loader: "Smart choice! Putting red tag #42 on your trolley right now."' },
        { text: 'Throw everything inside, doesn’t matter.', best: false, reply: 'Loader: "Alright, but please keep cash and pills with you just in case!"' }
      ]
    },
    ll_call_1: {
      prompt: 'The delivery rider is waiting outside your lane holding the box. Guide him quickly:',
      opts: [
        { text: 'Wait near the blue gate—my 4-digit delivery PIN is 4820.', best: true, reply: 'Rider: "Got it, OTP verified! Handing over your groceries cleanly now!"' },
        { text: 'Just drop it anywhere and run.', best: false, reply: 'Rider: "I cannot close the prepaid order in my app without your 4-digit PIN!"' }
      ]
    },
    ll_call_2: {
      prompt: 'It is 9:45 AM and you also notice a dripping kitchen tap. Reply to your landlord:',
      opts: [
        { text: 'Thanks for the heads-up! We filled water—could the plumber check our tap too?', best: true, reply: 'Landlord: "Sure! Since he is already on the roof, I will send him down at 11:30."' },
        { text: 'Why cleaning today without telling yesterday?', best: false, reply: 'Landlord: "Society posted it on notice board—please hurry and fill buckets before 10!"' }
      ]
    },
    ll_call_3: {
      prompt: 'The electrician quotes ₹350 for a genuine 16-amp modular socket. Respond clearly:',
      opts: [
        { text: '₹350 works—please install the genuine socket and test the fridge switch too.', best: true, reply: 'Electrician: "Done! Fixed safely in 15 minutes and gave you the corner shop bill."' },
        { text: 'Put cheap ₹50 duplicate plug to save money.', best: false, reply: 'Electrician: "Warning: a cheap plug can melt again behind heavy fridge load!"' }
      ]
    },
    ll_call_4: {
      prompt: 'Your manager’s cab is stuck and customers are waiting outside at 8:55 AM. Answer calmly:',
      opts: [
        { text: 'Don’t worry—getting the key from Security now and charging the soundbox.', best: true, reply: 'Manager: "Lifesaver! Open Register 1 smoothly, I will be right there by 9:35!"' },
        { text: 'Without you here I cannot touch anything.', best: false, reply: 'Manager: "Take a breath—Security has the spare key and opening takes 2 minutes!"' }
      ]
    },
    ll_ivr_1: {
      prompt: 'The bank agent answers after you pressed 2 for failed UPI. Start your complaint clearly:',
      opts: [
        { text: 'My ₹500 UPI failed yesterday and was debited; I have my 12-digit UTR ready.', best: true, reply: 'Agent: "Clear details! Ticket logged—auto-reversal arrives within 3 working days."' },
        { text: 'Give my money back right now or I close account!', best: false, reply: 'Agent: "I want to help right away, please read me the 12-digit UTR first."' }
      ]
    },
    ll_ivr_2: {
      prompt: 'At Counter 3, you have originals and clean signed photocopies. Say politely:',
      opts: [
        { text: 'Good morning! Here are my self-attested KYC copies along with the originals.', best: true, reply: 'Officer: "Very neat! Here is your stamped yellow slip—KYC updates in 24 hours."' },
        { text: 'Do photocopy yourself from my phone screen.', best: false, reply: 'Officer: "Sorry, bank rule requires two signed paper copies for the file."' }
      ]
    },
    ll_ivr_3: {
      prompt: 'The clerk asks for your child’s birth certificate at Window 2. Respond safely:',
      opts: [
        { text: 'I brought a copy for submission and the original for verification—shall I pay fee online after?', best: true, reply: 'Clerk: "Exactly right! Checked cleanly—scan this QR link once you reach home."' },
        { text: 'Keep all original documents forever.', best: false, reply: 'Clerk: "Hold onto originals safely! Only hand over photocopies today."' }
      ]
    },
    ll_ivr_4: {
      prompt: 'Your new mixer jar leaked on day 3 and you kept the box & bill. Speak at the counter:',
      opts: [
        { text: 'I bought this 3 days ago; here is the invoice and original box for an exchange.', best: true, reply: 'Desk: "All complete! Swapping a brand-new sealed box for you right away."' },
        { text: 'I threw away box and bill—just trust me!', best: false, reply: 'Desk: "Even a digital SMS/printed bill copy is needed for our warranty log."' }
      ]
    },
    ll_st_1: {
      prompt: 'Your phone froze and shopkeeper thinks only 1 payment arrived. Replicate Asha’s calm fix:',
      opts: [
        { text: 'May we compare these two 12-digit UTR codes politely on your soundbox history?', best: true, reply: 'Shopkeeper: "Look, both UTRs settled—here is your ₹320 refund immediately!"' },
        { text: 'You are lying to pocket extra money!', best: false, reply: 'Shopkeeper: "Don’t shout! Let us quietly verify the app transactions together."' }
      ]
    },
    ll_st_2: {
      prompt: 'The interviewer asks "Tell me about yourself" and your mind blanks for 2 seconds:',
      opts: [
        { text: 'Take a calm 1-second breath, smile, and share your clean 3-line summary.', best: true, reply: 'Manager: "Loved your clarity and calm energy—welcome to the team!"' },
        { text: 'Speak fast broken slogans without pausing.', best: false, reply: 'Manager: "Slow down a bit—we care far more about clear honesty than speed."' }
      ]
    },
    ll_st_3: {
      prompt: 'A caller shouts "Dial *21# and share OTP or electricity gets cut in 2 hours!" You react:',
      opts: [
        { text: 'Disconnect immediately and verify your meter bill only in the official electricity app.', best: true, reply: 'Result: Safe! Official app confirmed 0 balance due—scam stopped cold!' },
        { text: 'Read the 6-digit OTP quickly out of fear.', best: false, reply: 'Warning: Real power boards NEVER call demanding OTPs or forwarding codes!' }
      ]
    },
    ll_st_4: {
      prompt: 'Notice one item scanned twice on your supermarket receipt right before packing bags:',
      opts: [
        { text: 'Excuse me, could you check line 4? It looks like that item scanned twice.', best: true, reply: 'Cashier: "Oh, thank you for pointing that out politely—fixed in 10 seconds!"' },
        { text: 'Pay silently and complain angrily when reaching home.', best: false, reply: 'Result: Checking politely at the counter fixes billing mistakes smoothly every time!' }
      ]
    },
    ll_kid_1: {
      prompt: 'Barnaby Bear spots his red balloon stuck high on a branch. What does he say to Sammy Squirrel?',
      opts: [
        { text: 'Excuse me, Sammy! Could you please help catch my balloon?', best: true, reply: 'Sammy: "Of course, Barnaby! Here it is—let us play together!"' },
        { text: 'Give me my balloon right now!', best: false, reply: 'Sammy: "Asking kindly makes friends jump to help much faster!"' }
      ]
    },
    ll_kid_2: {
      prompt: 'Timmy’s magic backpack reminded him where his pencil box was! How does Timmy reply?',
      opts: [
        { text: 'Thank you so much, Backpack! Now I am ready for school!', best: true, reply: 'Backpack: "You are welcome, superstar! Have an awesome day in class!"' },
        { text: 'Be quiet, bags cannot talk.', best: false, reply: 'Backpack: "Even magic helpers love hearing a cheerful Thank You!"' }
      ]
    },
    ll_kid_3: {
      prompt: 'Mia finds Muffin the puppy hiding behind the sofa with cookie crumbs. What should she say?',
      opts: [
        { text: 'Oh Muffin! Let us ask Mom politely next time before taking treats.', best: true, reply: 'Muffin: "Woof woof! Good manners get yummy puppy biscuits!"' },
        { text: 'Run away and hide the crumbs!', best: false, reply: 'Mom: "Honesty and asking politely always win sweet rewards!"' }
      ]
    },
    ll_kid_4: {
      prompt: 'Pip’s cardboard rocket lands safely on Cheese Moon! Pick a fun cheer:',
      opts: [
        { text: 'Hooray! Would everyone like a mango sandwich picnic?', best: true, reply: 'Friends: "Yes please! Three cheers for Captain Pip!"' },
        { text: 'I am eating all sandwiches myself!', best: false, reply: 'Owl: "Sharing picnics on the moon makes adventures twice as fun!"' }
      ]
    }
  };

  const SURVIVAL_BOSS_MISSIONS = [
    {
      id: 'srv_metro', title: 'Catch the Last Metro!', icon: '🚇', mission: 'Train leaves in 60s—clear gate & platform fast!',
      steps: [
        { cue: 'Guard stops you near Token Counter (now closed). What do you ask?', opts: ['Could I enter using a mobile UPI QR ticket?', 'Open token shutter fast for me!', 'Where is airplane check-in?'], ans: 0, tip: 'Ask clearly for UPI QR gate entry.' },
        { cue: 'A commuter points left. Confirm the right platform smoothly:', opts: ['Does the Rajiv Chowk Yellow Line train stop on Platform 2?', 'Rajiv train coming this side yes?', 'Give me seat immediately.'], ans: 0, tip: 'Include destination + line name cleanly.' },
        { cue: 'Doors start beeping while a family has luggage. You say politely:', opts: ['Excuse me, stepping through quickly—mind the doors!', 'Move out my way right now!', 'Stop the whole train driver!'], ans: 0, tip: '"Excuse me, stepping through" moves crowds politely!' }
      ]
    },
    {
      id: 'srv_upi', title: 'Fix Double UPI Charge!', icon: '🏦', mission: 'Bank chat timer is ticking—recover ₹480 calmly!',
      steps: [
        { cue: 'Support asks why you opened urgent chat. Explain in 1 crisp line:', opts: ['My ₹480 UPI transaction debited twice due to weak signal; I have both UTR IDs.', 'Your app stole my money, arrest manager!', 'Check yesterday balance please maybe.'], ans: 0, tip: 'State amount + issue + UTR availability right away.' },
        { cue: 'Agent asks for your 12-digit reference code. Watch out for fraud:', opts: ['Sure, my 12-digit UTR number is 412988001122.', 'Sure, my ATM PIN is 4829 and OTP is 1109.', 'I threw away my phone yesterday.'], ans: 0, tip: 'NEVER share PIN or OTP—ONLY give the 12-digit UTR!' },
        { cue: 'Agent confirms reversal in 48 hours. Close professionally:', opts: ['Thank you! Could you share the complaint ticket ID for my reference?', 'Okay bye whatever.', 'Send money right this second!'], ans: 0, tip: 'Always ask politely for the complaint ticket ID.' }
      ]
    },
    {
      id: 'srv_hr', title: 'Clear Surprise HR Call!', icon: '💼', mission: 'Recruiter called unexpectedly—ace 3 rapid prompts!',
      steps: [
        { cue: 'Recruiter opens: "Hi! Are you free for a quick 2-minute screen?"', opts: ['Yes, good morning! Finding a quiet corner—go ahead please.', 'Speak fast, I am busy.', 'Why you calling now?'], ans: 0, tip: 'Warm greeting + "go ahead please" buys focus smoothly.' },
        { cue: 'She asks: "Why did you leave your previous shop/office role?"', opts: ['I learned billing & customer handling well and now seek stronger growth.', 'My old boss shouted every single Monday.', 'Because salary was tiny joke.'], ans: 0, tip: 'Focus forward on growth, never complain about old bosses.' },
        { cue: 'She asks: "When can you join if shortlisted?"', opts: ['I can join next Monday after completing a clean handover.', 'Maybe next month whenever free.', 'Tomorrow morning without telling current boss.'], ans: 0, tip: 'Specific date + clean handover shows high reliability.' }
      ]
    },
    {
      id: 'srv_clinic', title: 'Clinic Check-In Rush!', icon: '🏥', mission: 'OPD closes in 5 mins—get your token & report sorted!',
      steps: [
        { cue: 'Desk nurse looks busy with files. Get attention politely:', opts: ['Excuse me, we have Token 19 for Dr. Verma—should we wait near Cabin B?', 'Hey sister see our paper fast!', 'Why nobody calling my uncle name?'], ans: 0, tip: 'Quote your token + cabin number politely.' },
        { cue: 'Doctor asks how long the fever has lasted:', opts: ['Since Tuesday evening—mostly mild fever with a dry cough.', 'Too many days, maybe morning-night.', 'No idea, ask my neighbor.'], ans: 0, tip: 'Name start day ("Since Tuesday") + key symptoms clearly.' },
        { cue: 'You also need the lab blood report PDF later:', opts: ['Will the evening blood report arrive on WhatsApp before 9 PM?', 'Send SMS or whatever tomorrow.', 'Give blank paper right now.'], ans: 0, tip: 'Confirm exact channel & timing calmly.' }
      ]
    }
  ];

  const DESI_ENGLISH_SLIPS = [
    { id: 'slip_1', wrong: 'Myself Rahul from Pune.', why: 'Never use "Myself" to start an introduction—in English "myself" is only used back to yourself ("I made it myself").', fix: 'Hi, I am Rahul from Pune.' },
    { id: 'slip_2', wrong: 'Please revert back to me ASAP.', why: '"Revert" already means return—adding "back" is redundant, and in modern offices "reply" sounds much cleaner!', fix: 'Please reply to me when you get a chance.' },
    { id: 'slip_3', wrong: 'I passed out from college in 2023.', why: 'Outside South Asia, "passed out" means fainted unconscious from heat or exhaustion!', fix: 'I graduated from college in 2023.' },
    { id: 'slip_4', wrong: 'What is your good name?', why: 'A direct word-for-word translation of "Shubh naam"—native English simply uses "name" warmly!', fix: 'May I ask your name, please?' },
    { id: 'slip_5', wrong: 'My exam got preponed by two days.', why: '"Prepone" is rarely understood globally; say "moved up" or "brought forward" instead.', fix: 'My exam has been moved up by two days.' },
    { id: 'slip_6', wrong: 'Today morning I reached station late.', why: 'In English we say "this morning" (not "today morning") and "last night" (not "yesterday night").', fix: 'This morning I reached the station late.' },
    { id: 'slip_7', wrong: 'He is my real brother.', why: 'In everyday English, "brother" already means sibling; say "younger/older brother" or just "my brother".', fix: 'He is my younger brother.' },
    { id: 'slip_8', wrong: 'Excuse me sir, I have one doubt!', why: '"Doubt" implies you distrust someone; when asking for clarity in class or work, say "question".', fix: 'Excuse me, I have a quick question.' },
    { id: 'slip_9', wrong: 'Actually, my boss is out of station.', why: 'Dates back to old railway/colonial postings—today everyone simply says "out of town".', fix: 'My manager is out of town this week.' },
    { id: 'slip_10', wrong: 'Wait two minutes, I am coming only!', why: 'Ending sentences with extra "only" ("there only", "doing only") is a classic Hindi "hi" translation.', fix: 'Just two minutes, I am right on my way!' }
  ];

  const ZIPPY_CLOSET_ITEMS = [
    { id: 'shades', slot: 'glasses', val: 'sunglasses', name: 'Cool Shades', icon: '😎', cost: 0 },
    { id: 'star_shades', slot: 'glasses', val: 'star_shades', name: 'Star Glasses', icon: '🌟', cost: 15 },
    { id: 'wizard', slot: 'hat', val: 'wizard', name: 'Wizard Hat', icon: '🧙', cost: 0 },
    { id: 'crown', slot: 'hat', val: 'crown', name: 'Royal Crown', icon: '👑', cost: 25 },
    { id: 'space', slot: 'hat', val: 'space', name: 'Space Helmet', icon: '🚀', cost: 35 },
    { id: 'party', slot: 'hat', val: 'party', name: 'Party Hat', icon: '🥳', cost: 10 },
    { id: 'superhero', slot: 'cape', val: 'superhero', name: 'Hero Cape', icon: '🦸', cost: 20 },
    { id: 'royal', slot: 'cape', val: 'royal', name: 'Royal Cape', icon: '💜', cost: 30 }
  ];

  const KIDS_STICKER_BUDDIES = [
    { id: 'stk_owl', img: 'assets/speakquest/kids_stk_owl.png', icon: '🦉', name: 'Space Owl' },
    { id: 'stk_frog', img: 'assets/speakquest/kids_stk_frog.png', icon: '🐸', name: 'Ninja Frog' },
    { id: 'stk_dino', img: 'assets/speakquest/kids_stk_dino.png', icon: '🦖', name: 'Dino Rex' },
    { id: 'stk_cat', img: 'assets/speakquest/kids_stk_cat.png', icon: '🐱', name: 'Taco Cat' },
    { id: 'stk_dog', img: 'assets/speakquest/kids_stk_dog.png', icon: '🐶', name: 'Rocket Pup' },
    { id: 'stk_uni', img: 'assets/speakquest/kids_stk_uni.png', icon: '🦄', name: 'Star Unicorn' },
    { id: 'stk_bunny', img: 'assets/speakquest/kids_stk_bunny.png', icon: '🐰', name: 'Cloud Bunny' },
    { id: 'stk_panda', img: 'assets/speakquest/kids_stk_panda.png', icon: '🐼', name: 'Bam Panda' },
    { id: 'stk_bear', img: 'assets/speakquest/kids_stk_bear.png', icon: '🐻', name: 'Honey Bear' },
    { id: 'stk_koala', img: 'assets/speakquest/kids_stk_koala.png', icon: '🐨', name: 'Chill Koala' },
    { id: 'stk_parrot', img: 'assets/speakquest/kids_stk_parrot.png', icon: '🦜', name: 'Word Parrot' },
    { id: 'stk_penguin', img: 'assets/speakquest/kids_stk_penguin.png', icon: '🐧', name: 'Captain Pip' }
  ];

  const KIDS_BUBBLE_WORDS = [
    { word: 'Bicycle', icon: '🚲', color: 'purple' },
    { word: 'Apple', icon: '🍎', color: 'coral' },
    { word: 'Puppy', icon: '🐶', color: 'gold' },
    { word: 'Train', icon: '🚂', color: 'sky' },
    { word: 'Balloon', icon: '🎈', color: 'purple' },
    { word: 'Star', icon: '⭐', color: 'gold' },
    { word: 'Rocket', icon: '🚀', color: 'mint' },
    { word: 'Rainbow', icon: '🌈', color: 'sky' },
    { word: 'Cookie', icon: '🍪', color: 'gold' },
    { word: 'Banana', icon: '🍌', color: 'gold' },
    { word: 'Turtle', icon: '🐢', color: 'mint' },
    { word: 'Books', icon: '📚', color: 'purple' },
    { word: 'Football', icon: '⚽', color: 'mint' },
    { word: 'Castle', icon: '🏰', color: 'purple' },
    { word: 'Butterfly', icon: '🦋', color: 'sky' },
    { word: 'Ice Cream', icon: '🍦', color: 'coral' },
    { word: 'Elephant', icon: '🐘', color: 'sky' },
    { word: 'Guitar', icon: '🎸', color: 'coral' }
  ];

  const KIDS_PICTURE_WORDS = [
    { id: 'kpw_1', icon: '🐶', word: 'PLAYFUL', def: 'Full of energy and fun to play with!', ex: 'The playful puppy chased the red ball!', blankBefore: 'The puppy wants its', blankWord: 'bone', blankAfter: '.', opts: [{ icon: '🦴', w: 'bone' }, { icon: '☁️', w: 'cloud' }, { icon: '👟', w: 'shoe' }] },
    { id: 'kpw_2', icon: '🦋', word: 'GENTLE', def: 'Soft, kind, and careful with others.', ex: 'Be gentle when holding the little butterfly!', blankBefore: 'A tiny butterfly landed on a', blankWord: 'flower', blankAfter: '.', opts: [{ icon: '🌸', w: 'flower' }, { icon: '🚂', w: 'train' }, { icon: '🔨', w: 'hammer' }] },
    { id: 'kpw_3', icon: '🚀', word: 'CURIOUS', def: 'Excited to learn and explore new things!', ex: 'Curious Mia asked how rockets fly to space!', blankBefore: 'Astronauts fly into space in a', blankWord: 'rocket', blankAfter: '.', opts: [{ icon: '🚀', w: 'rocket' }, { icon: '🍕', w: 'pizza' }, { icon: '🛋️', w: 'sofa' }] },
    { id: 'kpw_4', icon: '🌈', word: 'BRIGHT', def: 'Shining with happy, vivid colors!', ex: 'Look at that bright rainbow after the rain!', blankBefore: 'After rain, we saw a colorful', blankWord: 'rainbow', blankAfter: '.', opts: [{ icon: '🌈', w: 'rainbow' }, { icon: '🧦', w: 'sock' }, { icon: '🔑', w: 'key' }] },
    { id: 'kpw_5', icon: '🍦', word: 'DELICIOUS', def: 'Super tasty and yummy to eat!', ex: 'This cold mango ice cream tastes delicious!', blankBefore: 'On sunny days I love cold', blankWord: 'ice cream', blankAfter: '.', opts: [{ icon: '🍦', w: 'ice cream' }, { icon: '🧱', w: 'brick' }, { icon: '📎', w: 'clip' }] },
    { id: 'kpw_6', icon: '🤝', word: 'POLITE', def: 'Using magic words like Please and Thank You!', ex: 'Saying thank you makes you a polite friend!', blankBefore: 'Always say thank you with a big', blankWord: 'smile', blankAfter: '.', opts: [{ icon: '😊', w: 'smile' }, { icon: '🌩️', w: 'storm' }, { icon: '🪨', w: 'rock' }] }
  ];

  const KIDS_ADVENTURE_CHATS = [
    {
      id: 'kchat_1', icon: '🍦', title: 'Ice Cream Shop Adventure',
      sub: 'Ordering your favorite scoop politely with a smile!',
      them: 'Shopkeeper: "Hi buddy! Would you like mango or chocolate scoop?"',
      you: 'Yes please, one chocolate scoop in a cone!',
      phrases: [
        'Hello! May I have one chocolate scoop, please?',
        'Yes please, in a crunchy cone!',
        'Can I add colorful sprinkles on top?',
        'Thank you very much! Have a nice day!'
      ]
    },
    {
      id: 'kchat_2', icon: '🐶', title: 'Meeting a Cute Puppy',
      sub: 'Asking permission before petting an adorable puppy!',
      them: 'Friend: "Look at my tiny puppy! Would you like to pet him?"',
      you: 'He is adorable! May I gently pat his head?',
      phrases: [
        'Your puppy is so cute and fluffy!',
        'What is your puppy’s name?',
        'May I gently pat his head?',
        'He likes playing catch with the red ball!'
      ]
    },
    {
      id: 'kchat_3', icon: '🏫', title: 'Classroom Show & Tell',
      sub: 'Sharing your favorite toy confidently in front of friends!',
      them: 'Teacher: "What favorite toy did you bring today, champ?"',
      you: 'I brought my blue toy dinosaur because he loves roaring!',
      phrases: [
        'Good morning, everyone! Look what I brought today.',
        'I brought my blue toy dinosaur!',
        'He has big green wings and loves roaring!',
        'Thank you for listening to my story!'
      ]
    },
    {
      id: 'kchat_4', icon: '🧸', title: 'Sharing Toys at the Park',
      sub: 'Inviting new friends to take turns and play kindly!',
      them: 'Classmate: "That frisbee looks awesome! Can I play too?"',
      you: 'Sure! Let us stand across and catch together!',
      phrases: [
        'Hey friend! Would you like to play catch with me?',
        'Sure! Let us take turns throwing the frisbee.',
        'Great catch! Watch out for the tall oak tree!',
        'Playing together makes the park even more fun!'
      ]
    },
    {
      id: 'kchat_5', icon: '🚀', title: 'Space Rocket Countdown',
      sub: 'Pretend astronaut mission with Zippy the Space Owl!',
      them: 'Mission Control: "Astronaut, is your silver rocket ready to launch?"',
      you: 'Yes! Five, four, three, two, one, blast off to the moon!',
      phrases: [
        'Space helmet on! I am ready for liftoff!',
        'Look out the round window at the bright stars!',
        'Five, four, three, two, one, blast off!',
        'Wave hello to the friendly moon!'
      ]
    },
    {
      id: 'kchat_6', icon: '🦁', title: 'Safari Zoo Ranger',
      sub: 'Spotting friendly jungle animals and asking cool questions!',
      them: 'Ranger: "Look near the pond! Which giant animal do you spot?"',
      you: 'I see a playful baby elephant splashing water with its trunk!',
      phrases: [
        'Look! A tall giraffe is munching green leaves!',
        'That playful baby elephant has a long trunk!',
        'Why do zebras have black and white stripes?',
        'Being kind to animals makes us great rangers!'
      ]
    }
  ];

  const KIDS_SPEAKING_DECK = [
    {
      situation: '🍦 Ordering a sweet treat at the ice cream cart',
      themSay: 'Shopkeeper: "Hi kiddo! What flavor would you like today?"',
      polite: 'May I have one chocolate scoop in a cone, please?',
      casual: 'One chocolate cone, please! Thank you!',
      examplePair: 'Ex 1: "Can I add rainbow sprinkles?" • Ex 2: "This tastes delicious!"',
      mistakeToAvoid: 'Give me ice cream fast.',
      hint: 'Always add "please" and "May I have..." when asking nicely!'
    },
    {
      situation: '🦖 Classroom Show & Tell with your friends',
      themSay: 'Teacher: "Tell the class why you love your favorite toy!"',
      polite: 'I brought my green dinosaur because he loves big adventures!',
      casual: 'Look at my cool green dino! He is super brave!',
      examplePair: 'Ex 1: "His name is Rex!" • Ex 2: "Thank you for listening!"',
      mistakeToAvoid: 'My toy dinosaur nice very.',
      hint: 'Use "because" to share why your toy is special!'
    },
    {
      situation: '🐶 Meeting a neighbor’s playful puppy',
      themSay: 'Neighbor: "Sunny loves making new friends! Say hello!"',
      polite: 'Hello, Sunny! May I gently pat your puppy’s head?',
      casual: 'Hi, puppy! You are so soft and playful!',
      examplePair: 'Ex 1: "What is his favorite game?" • Ex 2: "He wags his tail!"',
      mistakeToAvoid: 'Touch dog I want.',
      hint: 'Always ask politely before petting someone’s pet!'
    },
    {
      situation: '🚀 Zippy’s Space Rocket Countdown!',
      themSay: 'Captain Zippy: "Explorer, tell Space Control we are launching!"',
      polite: 'Space Control, our shiny silver rocket is ready for blast off!',
      casual: 'Five, four, three, two, one — blast off to the stars!',
      examplePair: 'Ex 1: "I see bright planets!" • Ex 2: "Let us land on the moon!"',
      mistakeToAvoid: 'Rocket go up sky now.',
      hint: 'Speak clearly and loudly like a real astronaut!'
    },
    {
      situation: '🎨 Sharing crayons in art class',
      themSay: 'Classmate: "Oh no, I cannot find my purple crayon!"',
      polite: 'No problem! Would you like to share my bright purple crayon?',
      casual: 'Here you go! Let us color this giant rainbow together!',
      examplePair: 'Ex 1: "You can use my blue marker too!" • Ex 2: "Great drawing!"',
      mistakeToAvoid: 'Take crayon mine.',
      hint: 'Sharing with friends starts with "Would you like to..."!'
    },
    {
      situation: '🦁 Spotting animals with the Zoo Ranger',
      themSay: 'Ranger: "Tell me what that happy elephant is doing!"',
      polite: 'Look! The playful elephant is splashing water with its long trunk!',
      casual: 'Whoa, look at that big elephant splashing in the pond!',
      examplePair: 'Ex 1: "Giraffes are so tall!" • Ex 2: "Look at the sleeping tiger!"',
      mistakeToAvoid: 'Elephant water throw.',
      hint: 'Use "-ing" action words like "splashing" and "running"!'
    },
    {
      situation: '☔ Looking out the window on a rainy day',
      themSay: 'Mom: "The rain just stopped! What do you see in the sky?"',
      polite: 'Look up high! There is a bright seven-color rainbow in the sky!',
      casual: 'Yay, a giant colorful rainbow! Can I jump in puddles?',
      examplePair: 'Ex 1: "My yellow raincoat is cozy!" • Ex 2: "Look at the green frogs!"',
      mistakeToAvoid: 'Sky color line came.',
      hint: 'Start with "There is a..." when pointing out something cool!'
    },
    {
      situation: '🎂 Wishing your best friend Happy Birthday',
      themSay: 'Best Friend: "I am so happy you came to my party!"',
      polite: 'Happy Birthday, Sam! I brought a fun puzzle book just for you!',
      casual: 'Happy Birthday! Let us play party games and eat cake!',
      examplePair: 'Ex 1: "Make a big wish!" • Ex 2: "Your cake looks yummy!"',
      mistakeToAvoid: 'Happy birthday to you gift take.',
      hint: 'Smile and speak cheerfully when giving birthday wishes!'
    }
  ];

  const KIDS_HERO_BACKDROPS = [
    { id: 'castle', icon: '🏰', name: 'Castle Sky', cost: 0, desc: 'Magical purple aurora with glowing fairy castle spires.' },
    { id: 'galaxy', icon: '🚀', name: 'Space Galaxy', cost: 25, desc: 'Twinkling cosmic stars, glowing moons & ringed planets!' },
    { id: 'jungle', icon: '🦕', name: 'Dino Jungle', cost: 25, desc: 'Sunny emerald meadow & giant palm tree leaves!' }
  ];

  const KIDS_BUDDY_LINES = {
    stk_owl: 'Hoo-hoo! Let’s blast off into English space!',
    stk_frog: 'Ribbit! Super ninja jump and speak fast!',
    stk_dino: 'Roar! Feed me yummy words in Hungry Dino!',
    stk_cat: 'Meow! Taco Cat says you are awesome!',
    stk_dog: 'Woof! Ready for a rocket ride, explorer?',
    stk_uni: 'Sparkle! Believe in your magic voice!',
    stk_bunny: 'Hop-hop! You speak so smoothly today!',
    stk_panda: 'Yum! Bamboo crunch and high-five!',
    stk_bear: 'Hugs! Barnaby Bear loves your story voice!',
    stk_koala: 'Chill! Slow, calm English sounds great!',
    stk_parrot: 'Squawk! Repeat after me like a pro!',
    stk_penguin: 'Waddle! Captain Pip salutes your streak!'
  };

  const KIDS_HUNGRY_DINO_ROUNDS = [
    {
      prompt: 'Feed Dino a word starting with B!',
      hint: 'Starts with letter B!',
      answer: 'Banana',
      choices: [
        { word: 'Banana', icon: '🍌', color: 'gold' },
        { word: 'Apple', icon: '🍎', color: 'coral' },
        { word: 'Cookie', icon: '🍪', color: 'mint' },
        { word: 'Star', icon: '⭐', color: 'sky' },
        { word: 'Rocket', icon: '🚀', color: 'purple' }
      ]
    },
    {
      prompt: 'Feed Dino a sweet red fruit!',
      answer: 'Apple',
      choices: [
        { word: 'Apple', icon: '🍎', color: 'coral' },
        { word: 'Turtle', icon: '🐢', color: 'mint' },
        { word: 'Bicycle', icon: '🚲', color: 'purple' },
        { word: 'Star', icon: '⭐', color: 'gold' },
        { word: 'Books', icon: '📚', color: 'sky' }
      ]
    },
    {
      prompt: 'Feed Dino something you fly to space in!',
      answer: 'Rocket',
      choices: [
        { word: 'Rocket', icon: '🚀', color: 'purple' },
        { word: 'Cookie', icon: '🍪', color: 'gold' },
        { word: 'Puppy', icon: '🐶', color: 'mint' },
        { word: 'Banana', icon: '🍌', color: 'coral' },
        { word: 'Butterfly', icon: '🦋', color: 'sky' }
      ]
    },
    {
      prompt: 'Feed Dino a yummy baked snack!',
      answer: 'Cookie',
      choices: [
        { word: 'Cookie', icon: '🍪', color: 'gold' },
        { word: 'Train', icon: '🚂', color: 'sky' },
        { word: 'Elephant', icon: '🐘', color: 'purple' },
        { word: 'Guitar', icon: '🎸', color: 'coral' },
        { word: 'Rainbow', icon: '🌈', color: 'mint' }
      ]
    },
    {
      prompt: 'Feed Dino a word starting with G!',
      answer: 'Guitar',
      choices: [
        { word: 'Guitar', icon: '🎸', color: 'coral' },
        { word: 'Banana', icon: '🍌', color: 'gold' },
        { word: 'Castle', icon: '🏰', color: 'purple' },
        { word: 'Turtle', icon: '🐢', color: 'mint' },
        { word: 'Star', icon: '⭐', color: 'sky' }
      ]
    },
    {
      prompt: 'Feed Dino a cold sweet treat!',
      answer: 'Ice Cream',
      choices: [
        { word: 'Ice Cream', icon: '🍦', color: 'coral' },
        { word: 'Bicycle', icon: '🚲', color: 'purple' },
        { word: 'Puppy', icon: '🐶', color: 'gold' },
        { word: 'Turtle', icon: '🐢', color: 'mint' },
        { word: 'Rocket', icon: '🚀', color: 'sky' }
      ]
    }
  ];

  const KIDS_SOUND_SAFARI_ROUNDS = [
    { clue: 'Who says "MOO" on the sunny farm?', answer: 'Cow', choices: [{ word: 'Cow', icon: '🐮', color: 'mint' }, { word: 'Lion', icon: '🦁', color: 'gold' }, { word: 'Frog', icon: '🐸', color: 'sky' }, { word: 'Duck', icon: '🦆', color: 'purple' }] },
    { clue: 'Who lets out a big jungle "ROAR!"?', answer: 'Lion', choices: [{ word: 'Lion', icon: '🦁', color: 'gold' }, { word: 'Bunny', icon: '🐰', color: 'coral' }, { word: 'Cat', icon: '🐱', color: 'purple' }, { word: 'Fish', icon: '🐠', color: 'sky' }] },
    { clue: 'Who hops by the pond and says "RIBBIT"?', answer: 'Frog', choices: [{ word: 'Frog', icon: '🐸', color: 'mint' }, { word: 'Elephant', icon: '🐘', color: 'purple' }, { word: 'Puppy', icon: '🐶', color: 'gold' }, { word: 'Bee', icon: '🐝', color: 'coral' }] },
    { clue: 'Who says "QUACK QUACK" while swimming?', answer: 'Duck', choices: [{ word: 'Duck', icon: '🦆', color: 'gold' }, { word: 'Owl', icon: '🦉', color: 'purple' }, { word: 'Tiger', icon: '🐯', color: 'coral' }, { word: 'Penguin', icon: '🐧', color: 'sky' }] },
    { clue: 'Who zooms up high into starry space?', answer: 'Rocket', choices: [{ word: 'Rocket', icon: '🚀', color: 'purple' }, { word: 'Train', icon: '🚂', color: 'mint' }, { word: 'Bicycle', icon: '🚲', color: 'gold' }, { word: 'Boat', icon: '⛵', color: 'sky' }] },
    { clue: 'Who wags a happy tail and says "WOOF!"?', answer: 'Puppy', choices: [{ word: 'Puppy', icon: '🐶', color: 'gold' }, { word: 'Duck', icon: '🦆', color: 'sky' }, { word: 'Lion', icon: '🦁', color: 'coral' }, { word: 'Panda', icon: '🐼', color: 'mint' }] }
  ];

  window.SpeakQuestContentData = {
    DAILY_VOCAB_STREAM,
    getTodayVocabIndex,
    SPEAKING_STUDIO_DECK,
    generateExtraSpeakingCard,
    generateInfinityConversation,
    getInfinityPoolCount,
    listInfinityScenarios,
    LISTEN_AUDIO_PACKS,
    LISTEN_BRANCH_ENDINGS,
    SURVIVAL_BOSS_MISSIONS,
    DESI_ENGLISH_SLIPS,
    ZIPPY_CLOSET_ITEMS,
    KIDS_STICKER_BUDDIES,
    KIDS_BUBBLE_WORDS,
    KIDS_PICTURE_WORDS,
    KIDS_ADVENTURE_CHATS,
    KIDS_SPEAKING_DECK,
    KIDS_HERO_BACKDROPS,
    KIDS_BUDDY_LINES,
    KIDS_HUNGRY_DINO_ROUNDS,
    KIDS_SOUND_SAFARI_ROUNDS,
    buildTrackModules
  };
})();
