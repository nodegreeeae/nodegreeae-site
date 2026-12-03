/* Interview prep: what each round is, who is on the other side, and how to answer. Same for every client.
   Each question is [question, how to answer, example to start from, one-line tip]. The last two are optional.
   A client's own answers live in their saved progress (state.ans). Company-specific pieces Sam loads sit on the queue (queue.answers, company.iv). */
window.PREP = {
  stages: {
    rec: {
      who: 'A recruiter. Not a salesperson, and not your future boss.',
      day: 'They talk to 10 to 20 people a day and have heard every answer. It runs 15 to 20 minutes and most decide in the first 3.',
      worry: 'Passing someone weak to the hiring manager.',
      sell: 'Your background. You match your resume, you speak clearly, and you want this company.',
      lose: 'Rambling. Generic answers. Not knowing what the company does. Coming in too intense.',
      note: 'It is almost always the same three questions: tell me about yourself, why sales, why this company. Nail those and you pass most screens. The other five are the usual add-ons.',
      qs: ['tmay', 'why_sales', 'why_co', 'know', 'role', 'leaving', 'pay', 'elsewhere'],
      ask: ['Of the SDRs you\'ve hired, what separates the ones who make it from the ones who don\'t?', 'What moment made you feel this was the right place for you?', 'What does the rest of the process look like, and who would I meet?'],
      askNote: 'After they answer the first one, give one line of proof that you\'re that person. Match the question to the person. A recruiter knows the people and the process, so don\'t ask about company strategy, the pay plan, or the five-year vision. Three questions is the max. Short on time: ask the first and the third. Backups if one gets answered earlier: "What\'s the usual timeline for SDRs moving up to AE here?" or "What\'s the one question candidates never ask but should?"',
      close: 'I\'ve really enjoyed this, and I want this job. Based on what we talked about, is there anything that would stop you from moving me forward?',
      closeNote: 'Then stop talking. If they name something, answer it right there.',
      closeAfter: 'Great. When are you making the decision, and can we get the next round on the calendar now?'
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
    tmay: ['Tell me about yourself', '90 seconds to 2 minutes. Your name and where you\'re based, then one moment that shows who you are. Then how you got into sales and your best number. End on what you\'ve learned and why you\'re talking to them. Don\'t recite your resume.', 'Hey, I\'m [name], I\'m based in [city]. A good place to start to understand who I am is [a moment that shaped you]. [What you did about it.]\n\nSales wasn\'t the plan. [What you were going to do before.] Then I took a job at [where], and I found out I was good at the part everyone else hated: [the selling part]. I finished [your best number].\n\nWhat I\'ve learned is to go all in on the thing you\'re best at, and for me that\'s sales. That\'s why I\'m here.\n\nI think I have what it takes to be a great SDR, and I want to do it at [Company]. I talked to [rep] on your team, and I\'d love to learn from you and reps like [them].', '90 seconds. One moment, your best number, and why you\'re here.'],
    why_sales: ['Why sales?', 'Open with sales being the most transferable skill, then give four reasons: it makes you a better person, your income follows your effort, it leads to management, and the people. End with a one-line recap. Only say you\'ve talked to reps if you have.', 'Besides the fact that sales is the single most transferable skill, there are a few reasons why I want to get into sales.\n\nFirst, it forces you to become resilient, efficient and optimistic. Those values are really important to me, and I try to practice them every day.\n\nSecond is the financial side. It\'s no secret people get into sales to make money, but my favorite part is that my income is directly tied to my effort.\n\nThird, it\'s a route into management and other roles. Most CEOs and leaders either started their career in sales or spent time in it, and a lot of them say eventually everything becomes sales.\n\nFourth is the people. I\'ve spoken with a lot of SDRs, AEs and VPs, and I admire how hungry they are and how much they like to be challenged. I enjoy learning from them.\n\nBottom line, I\'d be building a skill every business will always need. If I do well, which I believe I will, I have a great chance of building wealth, and it forces me to become the best version of myself. I couldn\'t pick a better career for me.', 'Four reasons, then a one-line recap.'],
    why_co: ['Why this company?', '60 to 90 seconds. Pause first, then say you\'ll give four reasons: the team, the market, where it takes you, and how they work. Two sentences each, then recap all four in one line. Name the shift in their market in one line, or the next question is "what shift?" Pick the company value you have a real story for. Every bracket is a fact you looked up. Don\'t gush.', 'I can think of a few reasons why I want to work at [Company]. I\'ll give you four.\n\nFirst is the team. I talked to [rep] before I applied, and [they] told me [one specific thing they said]. That\'s the kind of team I want to be on.\n\nSecond is the market. You help [who they sell to] with [the problem, in your own words], and I see a huge shift happening there: [the shift, in one line]. With [your recent expansion: new product, new market, funding round, hiring push], I see a big opportunity, and I want to be part of it.\n\nThird is where it takes me. I looked at your SDRs on LinkedIn, and [name, or "several of them"] moved up to AE in about [N] months. That\'s the path I want.\n\nFourth is how you work. One of your values is [value]. That\'s how I already operate: [one line from your past, with a number if you have one].\n\nSo it\'s the people, the market, the path, and the way you work. That\'s why [Company].', 'Four reasons, two sentences each. Every bracket is a fact you looked up.'],
    know: ['What do you know about us?', 'About 30 seconds. In plain words: what problem the product removes, who feels it most, and what it costs them to keep doing it the old way. Then one customer story with a number, from a case study on their site. Read three or four before the call. Don\'t list features. End by asking if you\'re off on anything.', 'From what I\'ve read, you sell [the product, in plain words] to [job title] at [type of company]. The problem you fix is [the problem], and if they don\'t fix it, it costs them [what the old way costs: time, money, lost customers].\n\nThe one that stuck with me was [customer]. They [result, with the number from the case study].\n\nAm I off on anything, or is there something you\'d add?', '30 seconds. The problem, who has it, and one customer story.'],
    role: ['What do you know about the SDR role?', 'Show you know what you\'re signing up for. Start with the rep you talked to, then say the job in one line. Give the real numbers, what the first few months look like, and the path to AE. No real calls-per-day number? Say "a lot of calls a day." Say "earned a shot at AE," not "get promoted." End by asking if anything is different there.', 'From talking to [rep], the job is finding potential customers and booking meetings for the AEs who close them. It\'s about [number] calls a day plus emails and LinkedIn, most of them end in a no, and I\'m measured on meetings booked.\n\nThe first few months are learning the product and the process. After that it\'s hitting the number every day and getting sharper. Do that well for about [N] months and I\'ve earned a shot at AE.\n\nThat\'s the part I\'m already used to. At [where you work] I [one line: talked to strangers all day, hit a daily number].\n\nIs there anything about how the role works here that\'s different?', 'Show you know the job: the numbers, the first months, the path.'],
    leaving: ['Why are you leaving your job?', 'Three parts, in this order. What you liked and learned there. Then a reason about the business, never about the people: no path up, pay tops out, the store can\'t grow. Then why that leads here. They\'re checking whether you\'re running from something or moving toward something. Never knock your boss, and the reason has to be true. Don\'t say you\'re leaving to get training. Only say "everyone I\'ve talked to" if you\'ve talked to people there.', 'Don\'t get me wrong, I\'ve liked my time at [company] and I\'ve learned a lot there. [One thing: how to talk to anyone, how to hit a number every day.]\n\nBut I\'ve gone about as far as I can. [The business reason: there\'s one manager spot and it\'s filled, or pay tops out no matter how I do.] Getting better at the job doesn\'t change what I earn anymore.\n\nI had to figure most of it out on my own, and I did well. Now I see the opportunity at [Company], and from everyone I\'ve talked to, it\'s somewhere I can see myself for the next 5 to 10 years. That\'s why I\'m talking to you.', 'What you learned, a business reason, why here. Never the boss.'],
    pay: ['What are your pay expectations?', 'Always open with "the right fit matters more to me than the number." Then never give the first number. Check the job posting and RepVue before the call so you know the real range. If the posting lists a range, say it back and ask if it\'s right. If it doesn\'t, ask what range they\'ve set. Don\'t share what you make now.', 'If the posting lists a range:\nThe right fit matters more to me than the number right now. I saw on the job posting the range is [X to Y]. Is that still correct?\n\nIf it doesn\'t:\nThe right fit matters more to me than the number right now. What\'s the range you\'ve set for this role?\n\nWhen they tell you:\nThat works for me.\n\nIf they push for your number:\nFrom what I\'ve seen on RepVue, SDR roles like this are around [range] OTE. I\'m comfortable in that range.\n\nIf they ask what you make now:\nI\'d rather focus on what this role pays. What\'s the range?', 'Fit first. Never give the first number.'],
    elsewhere: ['Where else are you interviewing?', 'This is the one place to brag a little. Show you have options and that you\'re choosing, not hoping. Say you\'re in other conversations, that you\'re picky about where you land, and why this company is on your list. Then say you\'ll keep them posted. No company names, no numbers. Only say what\'s true, and never make up an offer.', 'Yes. I\'m in conversations with a few other software companies, and [a couple are moving to the next round]. I\'m being picky about where I land, because I want [what you\'re looking for: a team that promotes SDRs, a market that\'s growing]. You\'re on that list because [reason], and I\'ll keep you posted on timing if anything moves.\n\nIf this is the only one so far:\nYou\'re the first one I\'ve gone deep on. I\'m being picky about where I land, and you\'re at the top of the list because [reason].', 'Brag a little. You have options and you\'re picky.'],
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
