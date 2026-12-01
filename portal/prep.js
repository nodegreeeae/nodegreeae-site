/* Interview prep: what each round is, who is on the other side, and how to answer. Same for every client.
   A client's own answers live in their saved progress (state.ans). Company-specific pieces Sam loads sit on the queue (queue.answers, company.iv). */
window.PREP = {
  stages: {
    rec: {
      who: 'A recruiter. Not a salesperson, and not your future boss.',
      day: 'They talk to 10 to 20 people a day and have heard every answer. It runs 15 to 20 minutes and most decide in the first 3.',
      worry: 'Passing someone weak to the hiring manager.',
      sell: 'Your background. You match your resume, you speak clearly, and you want this company.',
      lose: 'Rambling. Generic answers. Not knowing what the company does.',
      note: 'It is almost always the same three questions: tell me about yourself, why sales, why this company. Nail those and you pass most screens.',
      qs: ['tmay', 'why_sales', 'why_co', 'know', 'role', 'leaving', 'pay'],
      ask: ['What do the SDRs who do best here have in common?', 'What does the rest of the process look like, and who would I meet?', 'What made you join?'],
      close: 'I\'ve enjoyed this. Is there anything that would stop you from moving me to the next round?'
    },
    mgr: {
      who: 'The SDR manager. The person you would report to.',
      day: 'They run the team and own its number. They probably came from three one-on-ones and owe their VP an answer on this month. Your results would land on their quota.',
      worry: 'A hire who takes months to ramp and needs hand-holding, or one who folds after a week of rejection.',
      sell: 'Your tactics. Stories with numbers, a plan for your first 90 days, and proof you know what the job is.',
      lose: 'Defending yourself ("yes, but I learn fast"). No plan. No questions for them.',
      note: 'They open with the same three questions the recruiter asked, then dig into your stories. Have 3 to 5 you can go deep on, and bring your first-90-days plan on one page.',
      qs: ['tmay', 'why_sales', 'why_co', 'noexp', 'rejection', 'adversity', 'feedback', 'behind', 'first90', 'pipeline', 'sale', 'weakness'],
      ask: ['What separates your top SDR from the middle of the team?', 'What percent of the team hit quota last quarter?', 'How long do SDRs here take to move to AE, and who did it last?', 'If you didn\'t pick me, what would be the most likely reason?'],
      close: 'Based on what we covered, is there anything that would stop you from moving me forward?'
    },
    mock: {
      who: 'Usually the hiring manager or a senior rep, playing a prospect.',
      day: 'They run this with every finalist. By now you are one of about three left.',
      worry: 'Someone who talks at people, freezes on a "no", or can\'t take coaching.',
      sell: 'That you listen. Questions first, calm when they push back, and you ask for the meeting.',
      lose: 'Pitching the product. Talking more than they do. Arguing with the objection.',
      note: 'It can be a cold call or a discovery call. Ask the recruiter which one, who you are calling, and what you are selling. If they give you feedback and have you go again, use it on the second try.',
      steps: ['Open with your name, the company, and why you are calling them, in one line.', 'Ask before you pitch: how they handle it today, and what that costs them.', 'Tie one thing they said to what the product does. One sentence.', 'When they push back, agree first, then ask one more question.', 'Ask for the meeting with a day and a time.'],
      objections: [['"Not interested."', 'Fair, I called out of nowhere. Before I go, how are you handling [the problem] today?'], ['"Send me an email."', 'Happy to. So I send the right thing, what would make it worth opening?'], ['"We already use someone."', 'Makes sense. If you could change one thing about it, what would it be?']],
      ask: ['What did the best mock call you have seen do differently?', 'If I ran that again, what would you have me change?'],
      close: 'Thanks for the feedback. Is there anything from that call that would stop you from moving me forward?'
    },
    peer: {
      who: 'One or more reps on the team. The people you would sit next to.',
      day: 'They are taking time away from their own calls. Afterward the manager asks them one thing: would you want this person on the team?',
      worry: 'Someone lazy, negative, or hard to be around.',
      sell: 'Your values. You work hard, you help the people around you, and you are easy to talk to.',
      lose: 'Treating it like another grilling. Asking them nothing. Acting like the SDR seat is beneath you.',
      note: 'Not every company has this round. If yours does, it can also be a panel of two or three people.',
      qs: ['why_co', 'team', 'stick', 'rejection', 'great'],
      ask: ['What does a normal day look like for you?', 'What do you wish you had known in your first month?', 'What does the manager do that helps you most?'],
      close: 'This helped a lot. Anything you would tell me to do before the next round?'
    },
    vp: {
      who: 'A VP of sales, a CRO, or at a startup the CEO.',
      day: 'The busiest person you will meet. The manager and the recruiter already told them you are good, so this is a check, not a test.',
      worry: 'A hire they could not put in front of a customer, or one who leaves in six months.',
      sell: 'Poise, and your plan for your career. Where you are going and why here.',
      lose: 'Trying to prove yourself all over again. Nerves. Reciting your resume.',
      note: 'You are one of about three. Relax and have a real conversation. It may drift to sports or travel, and that is fine.',
      qs: ['five', 'hire', 'why_co', 'great', 'weakness'],
      ask: ['Where is the company going in the next two years?', 'What do the people who get promoted fastest here do?', 'A year from now, what would make you say hiring me was a great call?'],
      close: 'I want this seat. Is there anything you would need to see from me to feel great about it?'
    },
    offer: {
      who: 'The recruiter again, usually by phone.',
      day: 'Their job now is to close you fast, inside the pay range they were given.',
      worry: 'Losing you, or having to ask for more budget.',
      sell: 'That they are your first choice, at the right number.',
      lose: 'Saying yes on the call. Negotiating on the call. Signing before Sam sees it.',
      note: 'Send the offer to Sam before you answer. Only mention another offer if you have one.',
      check: ['Base pay, and total pay at 100% of goal', 'What percent of SDRs hit quota last quarter', 'How long until you carry a full quota', 'How long SDRs take to move to AE, and how many did it last year', 'Days in the office, and the start date'],
      script: [['On the offer call', 'Thank you, I\'m excited about this. Can you send it over in writing? I\'d like two days to go through it, and I\'ll have an answer for you by [day].'], ['Two days later', 'You\'re my first choice. If you can get the base to [number], I\'ll sign today.']]
    }
  },
  q: {
    tmay: ['Tell me about yourself', '90 seconds, four beats. What you are known for. The moment that pointed you at sales. One result with a number. Why that leads to this company. End on the company so they don\'t have to ask why you are here.'],
    why_sales: ['Why sales?', 'Three or four real reasons, then a one-line recap. What it does for you as a person, pay tied to effort, where the career goes, and the people you have met doing it. Skip "I\'m a people person."'],
    why_co: ['Why this company?', 'Pause, then: "A few reasons. I\'ll give you four." Their market right now, what the role does for their customers, the people (name the reps you talked to), and one of their values tied to your past. Facts only.'],
    know: ['What do you know about us?', 'Who they sell to, which job titles buy, and the result customers get. One customer story beats a list of features. End with "Am I off on anything?"'],
    role: ['What do you know about the SDR role?', 'You find potential customers and book meetings for the reps who close. Calls and emails at volume. Do it well for 12 to 18 months and you move to AE. Name the SDR who told you what the day looks like.'],
    leaving: ['Why are you leaving your job?', 'Never knock the company. "I\'ve learned a lot there." Then the real reason: the ceiling on growth and pay. They are listening for how you will talk about them in two years.'],
    pay: ['What are your pay expectations?', 'Don\'t name a number first. "I care more about the right fit. What\'s the range for this role?" If they push, give the range from the posting.'],
    noexp: ['You don\'t have tech sales experience', 'Don\'t defend. Name the worry and ask: "Managers who bring that up are usually worried about a slow ramp, or someone who quits after a week of rejection. Which is it here?" Then stop talking and prove that one thing.'],
    rejection: ['How do you handle rejection?', 'It\'s feedback. Give your system: what you do right after a bad call, and one real rough day you worked through. They are asking whether you will stay on the phone.'],
    adversity: ['Tell me about a time you overcame adversity', 'Why it mattered, what you did, how it ended. Keep three stories ready: behind on a goal and caught up, something broke and you fixed it, you worked with another team to get it done.'],
    feedback: ['Tell me about a time you got hard feedback', 'Keep it low stakes. What you got wrong, the change you made fast, and what got better. They are checking that you are coachable.'],
    behind: ['You\'re at 50% of goal with 4 weeks left. What do you do?', 'Do the math out loud. Compare your activity to the top reps and close that gap today. Then check quality: recordings, reply rates, a call review with the manager. Put your time where a meeting is most likely.'],
    first90: ['What would you do in your first 90 days?', 'First 30 days: learn the buyer, the product, and the top reps\' calls. Booking meetings on your own by day 90. A plan to be at the top of the team in year one. Bring it on one page.'],
    pipeline: ['How would you get meetings with an account?', 'Not "calls and emails." Start with a reason to call: a new leader, new funding, heavy hiring, a competitor\'s contract coming up. Then reach every contact at the account inside a few days.'],
    sale: ['Walk me through a sale you made', 'One real sale, step by step. How you found it, how you opened, what almost broke it, how you saved it. Lead with the numbers.'],
    weakness: ['What\'s your biggest weakness?', 'A real one that has cost you, and what you do about it now. "I used to talk too much with customers. Now I ask questions and let them get there." Never a strength in disguise.'],
    team: ['Tell me about working on a team', 'A time you filled a gap nobody asked you to fill. Give the credit to the team.'],
    stick: ['This job is repetitive. Why will you stick with it?', 'Point to something you already repeated for small gains: a sport, the gym, a hundred customers a day. Then say what it got you.'],
    five: ['Where do you see yourself in 5 years?', 'Show you know the path. Top SDR in year one, AE in 12 to 18 months, then bigger accounts or leading a team. Say you want to do it here.'],
    hire: ['Why should we hire you?', 'Three things every manager needs: ramps fast, coachable, fits the team. One proof for each. Then ask: "Any hesitations I can clear up?"'],
    great: ['What makes you a great salesperson?', 'One personal reason you compete, plus the edge your background gives you. A short story, not a list of adjectives.']
  }
};
