/* =========================================================
   LingoVantage — Homework Bank
   Each unit = 10 auto-graded questions + 1 voice note (≤60s).
   ---------------------------------------------------------
   Question types:
   1) Fill-in-the-blank (text):
        { q, text, accept: [ ["am","m"] ] }
      - "accept" is an array of BLANKS; each blank is a list of
        acceptable answers. Multi-blank questions have >1 entry.
      - Answers are matched case-insensitively, ignoring
        punctuation & apostrophes (so "aren't" == "arent").
      - 1 mark per question (all blanks must be correct).
   2) Multiple choice: { q, text, options:[["a","…"]], answer:"a" }
   3) Right/Wrong:     { q, text, type:"rw", answer:"RIGHT"|"WRONG" }

   Set "available: false" to show a unit as "Coming soon".
   ========================================================= */

window.LV_HOMEWORK = [
  {
    unit: 1, title: "Unit 1 Homework", subtitle: "Hello!", available: true, voiceSeconds: 60,
    voicePrompt: "Introduce yourself: say your name, where you're from, your nationality, and one thing about you. Speak for up to 60 seconds.",
    questions: [
      { q: 1,  text: "\"I ____ a student.\"", accept: [["am", "m"]] },
      { q: 2,  text: "\"We ____ from the UK.\" (contracted negative)", accept: [["arent", "are not"]] },
      { q: 3,  text: "A: \"____ you Berkay?\"  B: \"Yes, I ____.\"", accept: [["are"], ["am"]] },
      { q: 4,  text: "\"He ____ Japanese.\"", accept: [["is", "s"]] },
      { q: 5,  text: "\"They ____ American. They are Canadian.\" (negative)", accept: [["arent", "are not"]] },
      { q: 6,  text: "\"My name's Harumi. I'm from Tokyo, in ____.\"", accept: [["japan"]] },
      { q: 7,  text: "\"Hi, I'm Pablo. I'm from Puebla, in ____.\"", accept: [["mexico"]] },
      { q: 8,  text: "\"I'm from Brazil. I'm ____.\" (nationality)", accept: [["brazilian"]] },
      { q: 9,  text: "\"They are from Spain. They are ____.\" (nationality)", accept: [["spanish"]] },
      { q: 10, text: "A: \"Who is ____?\"  B: \"He's my friend Lee.\" (this/these)", accept: [["this"]] }
    ]
  },
  {
    unit: 2, title: "Unit 2 Homework", subtitle: "All About Me", available: true, voiceSeconds: 60,
    voicePrompt: "Describe your home and something you have (or don't have). Use possessive adjectives (my, his, her…). Speak for up to 60 seconds.",
    questions: [
      { q: 1,  text: "\"Javier is from Barcelona. ____ home is in a nice part of the city.\"", accept: [["his"]] },
      { q: 2,  text: "\"Sarah is from England. ____ town is near Hastings.\"", accept: [["her"]] },
      { q: 3,  text: "Make it negative (contracted): \"It's a big flat.\" → \"____ a big flat.\"", accept: [["it isnt", "it is not"]] },
      { q: 4,  text: "\"I ____ a phone in my bag, but I don't have a computer.\" (have)", accept: [["have", "ve"]] },
      { q: 5,  text: "\"____ you ____ an umbrella at home?\" (auxiliary + verb)", accept: [["do"], ["have"]] },
      { q: 6,  text: "Opposite adjective: \"My flat isn't small. It is very ____.\"", accept: [["big", "large"]] },
      { q: 7,  text: "Plural: \"I have two ____ (watch) in my pocket.\"", accept: [["watches"]] },
      { q: 8,  text: "Plural: \"Are these your ____ (knife)?\"", accept: [["knives"]] },
      { q: 9,  text: "\"You use this to open a door or a lock. It is a ____.\"", accept: [["key", "keys"]] },
      { q: 10, text: "Form fields: \"____: Sophia   /   ____: Taylor\" (First name / Surname)", accept: [["first name"], ["surname"]] }
    ]
  },
  {
    unit: 3, title: "Unit 3 Homework", subtitle: "Food and Drink", available: true, voiceSeconds: 60,
    voicePrompt: "Talk about food: what you like and don't like, and what you eat at what time. Use frequency adverbs. Speak for up to 60 seconds.",
    questions: [
      { q: 1,  text: "\"I like rice, but I ____ like bread.\"", accept: [["dont", "do not"]] },
      { q: 2,  text: "\"____ you eat meat?\"  \"Yes, we do.\"", accept: [["do"]] },
      { q: 3,  text: "\"We ____ fruit every day.\"", accept: [["eat", "like"]] },
      { q: 4,  text: "Put in order: \"sometimes / we / eat / at / fish / dinner\"", accept: [["we sometimes eat fish at dinner"]] },
      { q: 5,  text: "\"My friends and I ____ have lunch at work. We always go to the café.\" (frequency)", accept: [["usually", "always"]] },
      { q: 6,  text: "\"Apples, oranges, and bananas are all types of ____.\"", accept: [["fruit"]] },
      { q: 7,  text: "\"A ____ is made with two pieces of bread, with cheese, meat, or salad.\"", accept: [["sandwich"]] },
      { q: 8,  text: "\"02:15 is '(a) ____ past two'.\"", accept: [["quarter"]] },
      { q: 9,  text: "\"____ time do you have breakfast?\"  \"At 7:30.\"", accept: [["what"]] },
      { q: 10, text: "Café: \"Can I ____ a chocolate cake and a tea, please?\"", accept: [["have", "order", "get"]] }
    ]
  },
  {
    unit: 4, title: "Unit 4 Homework", subtitle: "My Life and My Family", available: true, voiceSeconds: 60,
    voicePrompt: "Describe your family or a photo of them using 'this/these' and present simple verbs. Speak for up to 60 seconds.",
    questions: [
      { q: 1,  text: "\"Where ____ you live?\" (do/does/are)", accept: [["do"]] },
      { q: 2,  text: "Put in order: \"study at / university / do you / what\"", accept: [["what university do you study at"]] },
      { q: 3,  text: "\"Our daughter ____ (eat) rice every day.\"", accept: [["eats"]] },
      { q: 4,  text: "Correct the spelling: \"My brother studys Spanish.\" → \"My brother ____ Spanish.\"", accept: [["studies"]] },
      { q: 5,  text: "\"What time ____ you go to school?\" (do/does/is)", accept: [["do"]] },
      { q: 6,  text: "Which is NOT possible? \"I meet my friends for coffee / to the gym / people at work.\"", accept: [["to the gym"]] },
      { q: 7,  text: "Spell the number: \"75 = seventy-____\"", accept: [["five"]] },
      { q: 8,  text: "Spell the number: \"48 = ____-eight\"", accept: [["forty"]] },
      { q: 9,  text: "Plural: \"She is a woman, but they are ____.\"", accept: [["women"]] },
      { q: 10, text: "\"____ are my friends.\" (This/These)", accept: [["these"]] }
    ]
  },
  {
    unit: 5, title: "Unit 5 Homework", subtitle: "Places", available: true, voiceSeconds: 60,
    voicePrompt: "Describe a place you know (your town, a hotel, or a hostel) using 'there is / there are'. Speak for up to 60 seconds.",
    questions: [
      { q: 1,  text: "\"In Timbuktu, there ____ a large market.\" (is/are)", accept: [["is"]] },
      { q: 2,  text: "\"There ____ any blankets or pillows on the beds.\" (isn't/aren't)", accept: [["arent", "are not"]] },
      { q: 3,  text: "\"____ there a swimming pool at the hotel?\" (Is/Are)", accept: [["is"]] },
      { q: 4,  text: "A: \"Are there any cafés near here?\"  B: \"Yes, there ____.\"", accept: [["are"]] },
      { q: 5,  text: "Correct it: \"Is there a hotel on this street? Yes, there's.\" → \"Yes, there ____.\"", accept: [["is"]] },
      { q: 6,  text: "Place: \"We go here to keep or withdraw our money.\"", accept: [["bank"]] },
      { q: 7,  text: "Place: \"Children go here to learn and study with teachers.\"", accept: [["school"]] },
      { q: 8,  text: "Unscramble (i p o w l l): \"You put your head on this in bed.\"", accept: [["pillow"]] },
      { q: 9,  text: "Unscramble (w e r h o s): \"You stand under this to wash in the bathroom.\"", accept: [["shower"]] },
      { q: 10, text: "\"There is a beautiful park near the hotel, ____ it is very small.\" (and/but)", accept: [["but"]] }
    ]
  },
  {
    unit: 6, title: "Unit 6 Homework", subtitle: "Work and Routines", available: true, voiceSeconds: 60,
    voicePrompt: "Describe your daily routine and your job (or someone's job) with times. Speak for up to 60 seconds.",
    questions: [
      { q: 1,  text: "\"My sister ____ (not live) at home.\"", accept: [["doesnt live", "does not live"]] },
      { q: 2,  text: "Correct it: \"She don't like cake.\" → \"____\"", accept: [["she doesnt like cake", "she does not like cake"]] },
      { q: 3,  text: "A: \"____ your sister work in a bank?\"  B: \"No, she ____.\"", accept: [["does"], ["doesnt", "does not"]] },
      { q: 4,  text: "Put in order: \"where / your brother / work\"", accept: [["where does your brother work"]] },
      { q: 5,  text: "\"I sleep ____ 11:00 pm ____ 7:00 am.\" (for/from/to/until)", accept: [["from"], ["to"]] },
      { q: 6,  text: "Job: \"She works in a hospital and helps sick people. She is a ____.\"", accept: [["doctor"]] },
      { q: 7,  text: "Job: \"He drives people around a city. He is a ____.\"", accept: [["taxi driver"]] },
      { q: 8,  text: "\"I always ____ home at 6:30 in the evening after work.\" (get/go/have)", accept: [["get"]] },
      { q: 9,  text: "\"I usually have ____ at 8:00 am, and then I have a ____ at my desk.\"", accept: [["breakfast"], ["coffee"]] },
      { q: 10, text: "\"I walk to work every day ____ my flat is near the office.\" (because/also)", accept: [["because"]] }
    ]
  },
  {
    unit: 7, title: "Unit 7 Homework", subtitle: "Shopping and Fashion", available: true, voiceSeconds: 60,
    voicePrompt: "Talk about your favorite clothes or a recent shopping trip. Describe colors, prices, and what you or others are wearing using demonstratives (this/that/these/those). Speak for up to 60 seconds.",
    questions: [
      { q: 1,  text: "\"Excuse me, how much is ___________ lamp over there?\" (pointing to a lamp far away)", accept: [["that"]] },
      { q: 2,  text: "\"I love ___________ flowers here in my hand.\"", accept: [["these"]] },
      { q: 3,  text: "\"This is ___________ phone.\" (belonging to Kate)", options: [["a","Kates'"],["b","Kate's"],["c","Kates"]], answer: "b" },
      { q: 4,  text: "\"The ___________ lesson starts at nine.\" (belonging to two or more girls)", options: [["a","girl's"],["b","girls'"],["c","girls"]], answer: "b" },
      { q: 5,  text: "\"My ___________ are dark blue.\"", options: [["a","brother's jeans"],["b","jeans of my brother"],["c","brother jeans"]], answer: "a" },
      { q: 6,  text: "\"You use a ___________ to carry your clothes when you travel.\"", accept: [["suitcase", "bag"]] },
      { q: 7,  text: "Write the price in words as spoken: \"€13.50\" → \"___________\"", accept: [["thirteen euros fifty", "thirteen fifty"]] },
      { q: 8,  text: "\"He is wearing a light green shirt and dark blue ___________.\"", accept: [["trousers", "jeans", "shoes"]] },
      { q: 9,  text: "Complete the opposite pair: \"light blue\" ↔ \"___________ blue\"", accept: [["dark"]] },
      { q: 10, text: "Rewrite with punctuation (commas/full stops): \"I need to buy a bag a lamp and a chair\" → \"___________\"", accept: [["i need to buy a bag a lamp and a chair"]] }
    ]
  },
{
    unit: 8, title: "Unit 8 Homework", subtitle: "Past Events", available: true, voiceSeconds: 60,
    voicePrompt: "Talk about a memorable holiday or a specific day last week. Describe where you went, who you talked to, and what you did using the past simple form of regular and irregular verbs. Speak for up to 60 seconds.",
    questions: [
      { q: 1,  text: "\"Last week my family and I ___________ in Dublin for a holiday.\" (was/were)", accept: [["were"]] },
      { q: 2,  text: "\"James ___________ at work this morning because he was sick.\" (wasn't/weren't)", accept: [["wasnt", "was not"]] },
      { q: 3,  text: "\"Yesterday, I ___________ (talk) to my friend Katie on the phone for an hour.\"", accept: [["talked"]] },
      { q: 4,  text: "\"We ___________ (go) to a really nice Italian restaurant last night.\"", accept: [["went"]] },
      { q: 5,  text: "\"Where ___________ you yesterday afternoon at 3:00? I called you but you didn't answer.\" (was/were)", accept: [["were"]] },
      { q: 6,  text: "\"I went to a big museum in Paris three years ___________.\" (yesterday/ago/last)", accept: [["ago"]] },
      { q: 7,  text: "Write the past simple form of the irregular verb 'have': \"We ___________ sandwiches for lunch yesterday.\"", accept: [["had"]] },
      { q: 8,  text: "\"On Saturday, I decided to stay at home and ___________ a book.\" (read)", accept: [["read"]] },
      { q: 9,  text: "\"I usually go ___________ a walk in the park on Sunday mornings.\" (preposition)", accept: [["for"]] },
      { q: 10, text: "Complete the suggestion: A: \"We ___________ go to the cinema tonight.\" B: \"Yes, that's a great idea!\" (Let's/Shall/could)", accept: [["could"]] }
    ]
  },
  {
    unit: 9, title: "Unit 9 Homework", subtitle: "Holidays", available: true, voiceSeconds: 60,
    voicePrompt: "Talk about your last holiday or a trip you took. Explain how you traveled there (by plane, train, etc.), what the weather was like, and what you did during the trip. Speak for up to 60 seconds.",
    questions: [
      { q: 1,  text: "\"We had a great holiday, but we _______________ in a hotel. We camped in a garden.\" (stay - past simple negative)", accept: [["didnt stay", "did not stay"]] },
      { q: 2,  text: "\"I _______________ any photos from my trip because I lost my phone.\" (have - past simple negative)", accept: [["didnt have", "did not have"]] },
      { q: 3,  text: "\"___________ you enjoy your holiday in Greece last year?\" (helper verb)", accept: [["did"]] },
      { q: 4,  text: "Rearrange the words to make a correct question: 'did / stay / where / you / in London / ?' ➔ \"___________\"", accept: [["where did you stay in london"]] },
      { q: 5,  text: "A: \"Did you see Youssef's place?\" B: \"No, I didn't. We _______________ there.\"", options: [["a","didn't went"],["b","didn't go"],["c","wasn't go"]], answer: "b" },
      { q: 6,  text: "\"We usually go to Alexandria ___________ train because it is fast and comfortable.\"", accept: [["by"]] },
      { q: 7,  text: "Complete the weather adjective: \"It was a ___________ day, so we stayed inside and watched a movie.\" (rain)", accept: [["rainy"]] },
      { q: 8,  text: "\"March, April, and May are the months of ___________ in Egypt.\"", accept: [["spring"]] },
      { q: 9,  text: "\"What was the weather ___________ during your trip to London?\"", accept: [["like"]] },
      { q: 10, text: "\"___________ you help me carry this suitcase, please?\" (Making requests)", accept: [["could", "can"]] }
    ]
  },
  {
    unit: 10, title: "Unit 10 Homework", subtitle: "Here and Now", available: true, voiceSeconds: 60,
    voicePrompt: "Describe what you or your family members are doing right now in different rooms of your house. Use the present continuous (e.g., I am studying, my mom is cooking). Speak for up to 60 seconds.",
    questions: [
      { q: 1,  text: "\"Shhh! Be quiet. I _______________ (study) really hard for my English exam in my bedroom right now.\"", accept: [["am studying", "m studying"]] },
      { q: 2,  text: "\"Look out of the window! _______________ outside, so we can't play football.\" (It rains / It's raining)", accept: [["its raining", "it is raining"]] },
      { q: 3,  text: "Correct the error: \"I am not like cooking tonight.\" ➔ \"I _______________ cooking tonight.\"", accept: [["am not", "m not"]] },
      { q: 4,  text: "A: \"Hi Juan, are you at the cinema?\" B: \"No, I'm at the bus stop. I _______________ (wait) for the bus.\"", accept: [["am waiting", "m waiting"]] },
      { q: 5,  text: "Put in order: 'wearing / you / shoes / black / why / are / ?' ➔ \"___________\"", accept: [["why are you wearing black shoes"]] },
      { q: 6,  text: "\"My mother is cooking dinner in the _______________, so there is a wonderful smell in the house.\"", accept: [["kitchen"]] },
      { q: 7,  text: "\"Where is Khalid? He is ___________ holiday in Barcelona this week.\" (at/on/in)", accept: [["on"]] },
      { q: 8,  text: "\"Don't leave your book on the floor. Put it _______________ the table in the living room.\" (preposition of place)", accept: [["on", "onto"]] },
      { q: 9,  text: "Passenger: \"Excuse me, which ___________ does the train to London leave from?\" Station Agent: \"It leaves from number 3.\"", accept: [["platform"]] },
      { q: 10, text: "Put in order to make a question: 'find / I / a / where / taxi / can / ?' ➔ \"___________\"", accept: [["where can i find a taxi"]] }
    ]
  },
  {
    unit: 11, title: "Unit 11 Homework", subtitle: "Achievers", available: true, voiceSeconds: 60,
    voicePrompt: "Talk about your abilities and life events. Describe what you can or can't do well (e.g., speak languages, play sports) and mention important years in your life using object pronouns. Speak for up to 60 seconds.",
    questions: [
      { q: 1,  text: "\"I love my parents very much, and I think they love ________ too.\" (me/my/mine)", accept: [["me"]] },
      { q: 2,  text: "\"Those shoes in the window are beautiful! I really want to buy ________.\" (it/them/they)", accept: [["them"]] },
      { q: 3,  text: "\"Sarah is a very good friend. I met ________ when we were at university.\" (she/her/hers)", accept: [["her"]] },
      { q: 4,  text: "\"Beto is an amazing piano player, but he ________ play guitar at all—he doesn't know how.\" (can/can't)", accept: [["cant", "can not"]] },
      { q: 5,  text: "\"________ you drive a car?\" \"Yes, I can, but not very well.\"", accept: [["can"]] },
      { q: 6,  text: "Complete the life event sequence: be born ➔ go to school ➔ finish school ➔ ________ a job ➔ get married.", accept: [["get"]] },
      { q: 7,  text: "How do you speak the year 1998 in words? ➔ \"___________\"", accept: [["nineteen ninety eight"]] },
      { q: 8,  text: "A: \"Can Leila sing?\" B: \"Yes, quite ________. She has a nice voice.\" (good/well/at all)", accept: [["well"]] },
      { q: 9,  text: "\"What do you ________ of Central Park?\" (think/like/agree)", accept: [["think"]] },
      { q: 10, text: "A: \"I think London Zoo is very nice.\" B: \"Maybe you're ________, but I think it's very expensive.\" (agree/right/think)", accept: [["right"]] }
    ]
  },
  {
    unit: 12, title: "Unit 12 Homework", subtitle: "Plans", available: true, voiceSeconds: 60,
    voicePrompt: "Talk about your future plans and intentions. Mention what you are going to do next week or during your next holiday, including dates and activities (e.g., travel, clean your room, visit friends). Speak for up to 60 seconds.",
    questions: [
      { q: 1,  text: "\"I am very tired tonight. I ________________________ (have) a long hot bath and sleep early.\" (be going to)", accept: [["m going to have", "am going to have"]] },
      { q: 2,  text: "\"We ________________________ (not watch) any TV this evening because we want to finish our homework.\" (be going to negative)", accept: [["arent going to watch", "are not going to watch"]] },
      { q: 3,  text: "\"___________ you ___________ (visit) your friend in London next weekend?\" (be going to question)", accept: [["are / going to visit", "are going to visit"]] },
      { q: 4,  text: "\"What time ___________ he ___________ (arrive) at the airport tomorrow morning?\" (be going to question)", accept: [["is / going to arrive", "is going to arrive"]] },
      { q: 5,  text: "Correct the error: 'He is going to plays football with us next Saturday.' ➔ \"He is going to ___________ football with us next Saturday.\"", accept: [["play"]] },
      { q: 6,  text: "Write the ordinal number in words: \"My birthday is on the 22nd of January.\" ➔ \"twenty-___________ of January.\"", accept: [["second"]] },
      { q: 7,  text: "Complete with the correct preposition (or type 'none' if no preposition is needed): \"They are going to travel to Spain ___________ next week.\"", accept: [["none", "x", "-"]] },
      { q: 8,  text: "\"I need to ___________ my bedroom because it is very messy.\" (do / make / clean / go)", accept: [["clean"]] },
      { q: 9,  text: "Which word contains the voiced /v/ sound? (week / window / visit / homework / warm)", accept: [["visit"]] },
      { q: 10, text: "A: \"Would you ___________ to come for coffee tomorrow?\" B: \"I'd ___________ to, but I'm busy.\"", accept: [["like / love", "like love"]] }
    ]
  },
];

window.LV_HOMEWORK_A2 = [
  {
    unit: 1, level: "A2", title: "A2 Session 1 Checkpoint", subtitle: "People", available: true, voiceSeconds: 30,
    voicePrompt: "Record a 30-second spoken introduction. Say your name and profession or status, your country of origin and nationality, and describe yourself with at least one personal adjective. Speak clearly and naturally.",
    questions: [
      { q: 1, text: "My colleagues ____ from Spain; they are from Brazil.", options: [["A", "isn't"], ["B", "aren't"], ["C", "not are"]], answer: "B" },
      { q: 2, text: "Choose the grammatically correct sentence.", options: [["A", "He a very professional manager."], ["B", "He is a very professional manager."], ["C", "He is very professional manager."]], answer: "B" },
      { q: 3, text: "Marta lives in Tokyo. She was born in Japan, so she is ____.", options: [["A", "Japanish"], ["B", "Japanese"], ["C", "Japanian"]], answer: "B" },
      { q: 4, text: "____ name is Fatima, and she is a highly skilled engineer at the tech firm.", options: [["A", "Her"], ["B", "She"], ["C", "Hers"]], answer: "A" },
      { q: 5, text: "\"____ you and Mahmoud from Jordan?\" — \"No, we ____.\"", options: [["A", "Are / aren't"], ["B", "Is / isn't"], ["C", "Do / don't"]], answer: "A" }
    ]
  },
  {
    unit: 2, level: "A2", title: "A2 Session 2 Checkpoint", subtitle: "Daily Jobs & Study Habits", available: true, voiceSeconds: 30,
    voicePrompt: "Record a 30-second voice note. State your job title, use one positive sentence about your daily routine, and use one negative sentence with don't.",
    questions: [
      { q: 1, text: "A person who welcomes guests and helps visitors at an office or hotel entrance is a ____.", options: [["A", "engineer"], ["B", "receptionist"], ["C", "mechanic"], ["D", "manager"]], answer: "B" },
      { q: 2, text: "My colleagues and I ____ in a large department store in the city center.", options: [["A", "works"], ["B", "work"], ["C", "working"], ["D", "are work"]], answer: "B" },
      { q: 3, text: "Which sentence is grammatically correct?", options: [["A", "I not work on weekends because I relax."], ["B", "I no work on weekends because I relax."], ["C", "I don't work on weekends because I relax."], ["D", "I don't works on weekends because I relax."]], answer: "C" },
      { q: 4, text: "During our live online sessions, I always ____ notes in my English notebook.", options: [["A", "write"], ["B", "make"], ["C", "do"], ["D", "take"]], answer: "B" },
      { q: 5, text: "Identify the sentence with no grammatical errors.", options: [["A", "We don't study at night; we prefer the morning."], ["B", "We no study at night; we prefer the morning."], ["C", "We don't studies at night; we prefer the morning."], ["D", "We not study at night; we prefer the morning."]], answer: "A" }
    ]
  },
  {
    unit: 3, level: "A2", title: "A2 Session 3 Checkpoint", subtitle: "Work Routines & Questions", available: true, voiceSeconds: 30,
    voicePrompt: "The Daily Routine Interview Challenge: ask a colleague one Wh- question about their daily schedule (e.g. \"What time do you start work?\"), one Yes/No question about their work habits (e.g. \"Do you use English in meetings?\"), and state one positive and one negative routine about a manager or coworker (e.g. \"My manager finishes work at 5:00 PM, but he doesn't work on weekends.\"). Record yourself for up to 30 seconds.",
    questions: [
      { q: 1, text: "\"____ you work in a team or alone?\"", options: [["A", "Does"], ["B", "Do"], ["C", "Are"], ["D", "Is"]], answer: "B" },
      { q: 2, text: "Choose the sentence with the correct question word order:", options: [["A", "Where you work every day?"], ["B", "Where do you work every day?"], ["C", "Where work you every day?"], ["D", "Where you do work every day?"]], answer: "B" },
      { q: 3, text: "\"What time ____ he ____ work in the evening?\"", options: [["A", "does / finishes"], ["B", "do / finish"], ["C", "does / finish"], ["D", "is / finishing"]], answer: "C" },
      { q: 4, text: "Student A: \"Does Sarah travel to other cities for her job?\"  Student B: \"No, she ____.\"", options: [["A", "doesn't"], ["B", "don't"], ["C", "isn't"], ["D", "not"]], answer: "A" },
      { q: 5, text: "Identify the sentence that is 100% grammatically correct:", options: [["A", "What time do your manager start work?"], ["B", "Where do your colleagues have lunch?"], ["C", "When does you finish your study?"], ["D", "How you travel to the office?"]], answer: "B" }
    ]
  },
  {
    unit: 4, level: "A2", title: "A2 Session 4 Checkpoint", subtitle: "Daily Technology & Gadgets", available: true, voiceSeconds: 30,
    voicePrompt: "Describe the technology gadgets you use every day for work or study. Include one gadget you have got, one gadget you haven't got, and two adverbs of frequency in the correct position. Speak for 30 seconds.",
    questions: [
      { q: 1, text: "I use my __________ every night in bed to read books because the screen is easy on my eyes.", options: [["A", "satnav"], ["B", "e-reader"], ["C", "printer"], ["D", "keyboard"]], answer: "B" },
      { q: 2, text: "Select the sentence with the correct word order:", options: [["A", "He uses always his smartphone in meetings."], ["B", "He always uses his smartphone in meetings."], ["C", "He uses his smartphone always in meetings."], ["D", "Always he uses his smartphone in meetings."]], answer: "B" },
      { q: 3, text: "Which sentence correctly describes someone's gadgets using the third-person form?", options: [["A", "She has got a new laptop, but she haven't got headphones."], ["B", "She have got a new laptop, but she hasn't got headphones."], ["C", "She's got a new laptop, but she hasn't got headphones."], ["D", "She's got a new laptop, but she don't have got headphones."]], answer: "C" },
      { q: 4, text: "Identify the sentence that places the adverb of frequency correctly with the verb be:", options: [["A", "My laptop is usually on my desk."], ["B", "My laptop usually is on my desk."], ["C", "My laptop is on my desk usually."], ["D", "Usually my laptop on my desk."]], answer: "A" },
      { q: 5, text: "Which sentence is grammatically correct and avoids common translation errors?", options: [["A", "I haven't got a tablet, but I always use my laptop for work."], ["B", "I don't got a tablet, but I use always my laptop for work."], ["C", "I no have got a tablet, but I always am using my laptop for work."], ["D", "I hasn't got a tablet, but I work always with my laptop."]], answer: "A" }
    ]
  },
  {
    unit: 5, level: "A2", title: "A2 Session 5 Checkpoint", subtitle: "Making Social Arrangements & Have Got Questions", available: true, voiceSeconds: 30,
    voicePrompt: "Invite a friend or colleague to a weekend social activity. Use an invitation phrase, ask a question with have got, and state a proposed time and location. Speak for 30 seconds.",
    questions: [
      { q: 1, text: "Which sentence is a correct way to invite a colleague to an activity?", options: [["A", "Would you like to go for a coffee after work?"], ["B", "Do you want like to go for a coffee after work?"], ["C", "Are you like going for a coffee after work?"], ["D", "Have you like to go for a coffee after work?"]], answer: "A" },
      { q: 2, text: "Your classmate invites you: \"Shall we study together at the library tomorrow?\" How do you decline politely?", options: [["A", "I'd love to, but I'm afraid I can't. I'm busy."], ["B", "No, I don't want."], ["C", "I not have time tomorrow."], ["D", "I am can't study tomorrow."]], answer: "A" },
      { q: 3, text: "Which question is grammatically correct when asking if someone has something?", options: [["A", "Have you got tickets for the match on Sunday?"], ["B", "Do you got tickets for the match on Sunday?"], ["C", "Are you got tickets for the match on Sunday?"], ["D", "Have you get tickets for the match on Sunday?"]], answer: "A" },
      { q: 4, text: "Has he got a laptop for the meeting? Choose the correct short answer.", options: [["A", "Yes, he has."], ["B", "Yes, he got."], ["C", "Yes, he does."], ["D", "Yes, he is."]], answer: "A" },
      { q: 5, text: "Choose the sentence with the correct word order for making plans:", options: [["A", "What time shall we meet at the mall?"], ["B", "What time we shall meet at the mall?"], ["C", "What time do shall we meet at the mall?"], ["D", "What time shall we meeting at the mall?"]], answer: "A" }
    ]
  },
  {
    unit: 6, level: "A2", title: "A2 Session 6 Checkpoint", subtitle: "The Food We Eat", available: true, voiceSeconds: 30,
    voicePrompt: "Describe the food items you have in your kitchen or fridge for the week. Use countable and uncountable nouns with suitable quantifiers and at least one container expression. Speak for 30 seconds.",
    questions: [
      { q: 1, text: "Which container expressions best complete the sentence? \"Could you please buy a __________ of olive oil and a __________ of biscuits from the supermarket?\"", options: [["A", "bottle / box"], ["B", "cup / tin"], ["C", "slice / packet"], ["D", "glass / carton"]], answer: "A" },
      { q: 2, text: "Choose the sentence that correctly uses some and any:", options: [["A", "We need any butter for the cake, but we don't have some milk."], ["B", "We need some butter for the cake, but we don't have any milk."], ["C", "We need a butter for the cake, but we don't have an milk."], ["D", "We need many butter for the cake, but we don't have any milks."]], answer: "B" },
      { q: 3, text: "Which question correctly uses quantifiers for countable and uncountable food items?", options: [["A", "How much apples do you eat every week, and how many sugar do you take in your tea?"], ["B", "How many apples do you eat every week, and how much sugar do you take in your tea?"], ["C", "How many apple do you eat every week, and how many sugars do you take in your tea?"], ["D", "How much apple do you eat every week, and how much sugars do you take in your tea?"]], answer: "B" },
      { q: 4, text: "Identify the sentence that is grammatically correct and avoids Arabic L1 agreement errors:", options: [["A", "I bought a lot of apples and some fresh bread for lunch."], ["B", "I bought a lot of apple and some fresh breads for lunch."], ["C", "I bought many apple and a lot of breads for lunch."], ["D", "I bought much apples and a fresh bread for lunch."]], answer: "A" },
      { q: 5, text: "Select the sentence with the correct verb agreement and quantifier usage:", options: [["A", "There isn't much rice left in the kitchen, and there aren't many eggs."], ["B", "There aren't much rice left in the kitchen, and there isn't many eggs."], ["C", "There isn't many rice left in the kitchen, and there aren't much eggs."], ["D", "There don't have much rice left in the kitchen, and there isn't many egg."]], answer: "A" }
    ]
  },
  {
    unit: 7, level: "A2", title: "A2 Session 7 Checkpoint", subtitle: "Ordering a Meal & Restaurant Service", available: true, voiceSeconds: 30,
    voicePrompt: "Imagine you are at a café or restaurant ordering lunch for yourself and a colleague. Include two polite requests for food or drinks using \"I'd like...\" or \"Could I have...?\", one question asking about an ingredient or quantifier, and a polite closing request for the bill. Speak for 30 seconds.",
    questions: [
      { q: 1, text: "Which sentence is the most polite and natural way to order food in a café or restaurant?", options: [["A", "I want the chicken soup now."], ["B", "Give me the chicken soup, please."], ["C", "Could I have the chicken soup, please?"], ["D", "I am needing the chicken soup."]], answer: "C" },
      { q: 2, text: "How do you politely ask the waiter for the total cost at the end of a meal?", options: [["A", "Could we have the bill, please?"], ["B", "How much money you want?"], ["C", "Give me the paper for price."], ["D", "Do we pay now or what?"]], answer: "A" },
      { q: 3, text: "Choose the correct option to complete the customer's question: \"Excuse me, how __________ sugar is in this lemonade?\"", options: [["A", "many"], ["B", "much"], ["C", "a lot"], ["D", "number of"]], answer: "B" },
      { q: 4, text: "Identify the sentence that correctly avoids literal translation errors when ordering a drink:", options: [["A", "I want a cold water."], ["B", "I'd like a glass of water, please."], ["C", "Bring me water now."], ["D", "I do want water please."]], answer: "B" },
      { q: 5, text: "Select the grammatically correct response from the waiter:", options: [["A", "We don't have much tables available outside."], ["B", "We don't have many tables available outside."], ["C", "We don't have much table available outside."], ["D", "We haven't got many table available outside."]], answer: "B" }
    ]
  },
  {
    unit: 8, level: "A2", title: "A2 Session 8 Checkpoint", subtitle: "Neighborhoods & Places", available: true, voiceSeconds: 30,
    voicePrompt: "Describe your neighborhood or your dream apartment. Include at least two sentences using \"There is\" or \"There are\", one negative sentence using \"There isn't\" or \"There aren't any\", and at least three vocabulary words for city places or furniture. Speak for 30 seconds.",
    questions: [
      { q: 1, text: "Choose the word that best completes the sentence: \"I need to buy stamps and mail this package, so I'm going to the __________.\"", options: [["A", "sports centre"], ["B", "post office"], ["C", "concert hall"], ["D", "police station"]], answer: "B" },
      { q: 2, text: "Select the sentence that is grammatically correct:", options: [["A", "There is three nice cafes in my street."], ["B", "There are three nice cafes in my street."], ["C", "There be three nice cafes in my street."], ["D", "Is three nice cafes in my street."]], answer: "B" },
      { q: 3, text: "Which question correctly asks about facilities in a neighborhood?", options: [["A", "Are there any hotels near the station?"], ["B", "Is there any hotels near the station?"], ["C", "Do there have hotels near the station?"], ["D", "Are there some hotel near the station?"]], answer: "A" },
      { q: 4, text: "Identify the sentence that correctly avoids the L1 Arabic plural agreement trap (\"There is some shops\"):", options: [["A", "There is a lot of shops near my house."], ["B", "There are some shops near my house."], ["C", "There is some shops near my house."], ["D", "There has some shops near my house."]], answer: "B" },
      { q: 5, text: "Which sentence correctly combines existential there is with a preposition of place?", options: [["A", "There is a quiet park behind the bank."], ["B", "There is behind the bank a quiet park."], ["C", "Behind the bank is a quiet park there."], ["D", "Is a quiet park behind the bank."]], answer: "A" }
    ]
  },
  {
    unit: 9, level: "A2", title: "A2 Session 9 Checkpoint", subtitle: "Giving Directions & Prepositions of Movement", available: true, voiceSeconds: 30,
    voicePrompt: "Give directions to a tourist or colleague from the train station to a nearby café or hotel. Use at least two directional phrases, at least one preposition of place, and a possessive form or possessive pronoun. Speak for 30 seconds.",
    questions: [
      { q: 1, text: "Which question is the most polite and natural way to ask for directions in a new city?", options: [["A", "Where is bank?"], ["B", "Excuse me, could you tell me how to get to the train station?"], ["C", "Tell me the road to train station."], ["D", "How I go to train station please?"]], answer: "B" },
      { q: 2, text: "Complete the sentence: \"Walk down Main Street, ________ the post office, and the cinema is on your left.\"", options: [["A", "go past"], ["B", "go between"], ["C", "go under"], ["D", "go opposite"]], answer: "A" },
      { q: 3, text: "Which sentence correctly describes the location of two buildings?", options: [["A", "The hospital is opposite to the hotel."], ["B", "The hospital is opposite the hotel."], ["C", "The hospital is between the hotel."], ["D", "The hospital is next the hotel."]], answer: "B" },
      { q: 4, text: "Choose the grammatically CORRECT sentence:", options: [["A", "This is the car my father."], ["B", "This is my father car."], ["C", "This is my father's car."], ["D", "This is the car of my father's."]], answer: "C" },
      { q: 5, text: "Sentence: \"That isn't your jacket. It's _______.\" Choose the correct possessive pronoun:", options: [["A", "my"], ["B", "mine"], ["C", "me"], ["D", "I"]], answer: "B" }
    ]
  },
  {
    unit: 10, level: "A2", title: "A2 Session 10 Checkpoint", subtitle: "Family History & Past 'be' (was / were)", available: true, voiceSeconds: 30,
    voicePrompt: "Share a brief family history story about where a family member was born, grew up, or moved in the past. Use both was and were correctly, include at least two regular past simple verbs, and mention a specific year or date in the past. Speak for 30 seconds.",
    questions: [
      { q: 1, text: "Where __________ your grandparents born in 1955?", options: [["A", "was"], ["B", "were"], ["C", "are"], ["D", "did"]], answer: "B" },
      { q: 2, text: "My family __________ to Dubai five years ago because of my father's job.", options: [["A", "move"], ["B", "moved"], ["C", "moves"], ["D", "was moved"]], answer: "B" },
      { q: 3, text: "Which sentence correctly uses the past simple of be?", options: [["A", "My uncle and his wife was in Cairo last week."], ["B", "My uncle and his wife were in Cairo last week."], ["C", "My uncle and his wife did in Cairo last week."], ["D", "My uncle and his wife been in Cairo last week."]], answer: "B" },
      { q: 4, text: "How do you correctly pronounce the regular past simple ending in the verb \"started\"?", options: [["A", "/t/ (like 'talked')"], ["B", "/d/ (like 'lived')"], ["C", "/ɪd/ (like 'needed')"], ["D", "/s/ (like 'works')"]], answer: "C" },
      { q: 5, text: "Choose the correct phrase to complete the sentence: \"My parents got married in 1998, and three years later, my sister was _________ in Alexandria.\"", options: [["A", "grew up"], ["B", "born"], ["C", "died"], ["D", "lived"]], answer: "B" }
    ]
  },
  {
    unit: 11, level: "A2", title: "A2 Session 11 Checkpoint", subtitle: "Past Simple Irregular Verbs & Voicemails", available: true, voiceSeconds: 30,
    voicePrompt: "Record a 30-second voicemail message for a colleague or friend explaining why you missed a meeting or dinner appointment. State why you are calling, use at least two irregular past simple verbs (e.g., went, took, had, saw, came, lost, spoke), use at least one time connector (e.g., then, after that, finally), and request a call back or suggest a new meeting time.",
    questions: [
      { q: 1, text: "Which sentence correctly uses the past simple of the verb go and see?", options: [["A", "Yesterday I went to the city center and saw my cousin."], ["B", "Yesterday I goed to the city center and seed my cousin."], ["C", "Yesterday I go to the city center and see my cousin."], ["D", "Yesterday I was go to the city center and was see my cousin."]], answer: "A" },
      { q: 2, text: "Choose the correct connector to sequence past events: \"I finished my work at 5:00 PM. __________, I took a taxi to the restaurant.\"", options: [["A", "After that"], ["B", "Because"], ["C", "But"], ["D", "Although"]], answer: "A" },
      { q: 3, text: "How do you state the reason for your call in a voicemail message?", options: [["A", "I'm calling to ask about our meeting tomorrow."], ["B", "I call for ask about our meeting tomorrow."], ["C", "I am call to ask about our meeting tomorrow."], ["D", "I calling about ask our meeting tomorrow."]], answer: "A" },
      { q: 4, text: "Which sentence is grammatically CORRECT and avoids regularizing irregular verbs?", options: [["A", "We had lunch together, and then he gave me the report."], ["B", "We haved lunch together, and then he gived me the report."], ["C", "We did have lunch together, and then he was give me the report."], ["D", "We have lunch yesterday, and then he give me the report."]], answer: "A" },
      { q: 5, text: "Choose the correct sentence to leave a call-back request in a voicemail:", options: [["A", "Please call me back when you get this message."], ["B", "Please to call me back when you get this message."], ["C", "Please calling me back when you getting this message."], ["D", "Please you call back me when you get this message."]], answer: "A" }
    ]
  },
  {
    unit: 12, level: "A2", title: "A2 Session 12 Checkpoint", subtitle: "Journeys and Travel: Past Simple Negatives", available: true, voiceSeconds: 30,
    voicePrompt: "Describe your last vacation or journey. Mention how you traveled, where you stayed, and at least two things you DID NOT do or like using Past Simple negatives (didn't + base verb). Include at least two transport or travel words (e.g., train, flight, hotel, ferry), at least two Past Simple negative sentences with correct form (e.g., didn't go, didn't like, didn't stay), and at least one transport adjective (e.g., comfortable, crowded, expensive). Speak for 30 seconds.",
    questions: [
      { q: 1, text: "Choose the word that best completes the sentence: \"The morning metro train was extremely __________; there were so many people that I couldn't find a seat.\"", options: [["A", "comfortable"], ["B", "crowded"], ["C", "cheap"], ["D", "quiet"]], answer: "B" },
      { q: 2, text: "Select the grammatically correct sentence describing a past travel experience:", options: [["A", "We didn't went to London by train last summer."], ["B", "We didn't go to London by train last summer."], ["C", "We wasn't go to London by train last summer."], ["D", "We didn't going to London by train last summer."]], answer: "B" },
      { q: 3, text: "Identify the sentence that correctly avoids the double-past tense error:", options: [["A", "He didn't bought a ticket at the station."], ["B", "He didn't buy a ticket at the station."], ["C", "He not bought a ticket at the station."], ["D", "He didn't buys a ticket at the station."]], answer: "B" },
      { q: 4, text: "Choose the correct option to complete the dialogue: Person A: \"Did you enjoy the long ferry trip across the lake?\" Person B: \"Not really. The sea was rough and I __________ very well.\"", options: [["A", "didn't felt"], ["B", "didn't feel"], ["C", "don't feel"], ["D", "wasn't feel"]], answer: "B" },
      { q: 5, text: "Which sentence is grammatically correct and avoids auxiliary confusion?", options: [["A", "I didn't stay in an expensive hotel because I didn't have enough money."], ["B", "I didn't stayed in an expensive hotel because I didn't had enough money."], ["C", "I wasn't stay in an expensive hotel because I didn't have enough money."], ["D", "I don't stayed in an expensive hotel because I didn't stayed."]], answer: "A" }
    ]
  },
  {
    unit: 13, level: "A2", title: "A2 Session 13 Checkpoint", subtitle: "Travel Problems & Past Questions", available: true, voiceSeconds: 30,
    voicePrompt: "Describe a real or imagined travel problem you experienced (a lost bag, a delayed flight, or a missed train). Explain what happened, ask a question you asked to the airport or station staff, and explain how the problem was resolved. Include at least two travel problem words (delay, lost luggage, missed train, airport desk), at least one Past Simple question (Did you see...?, How did I get...?), and at least two Past Simple affirmative or negative sentences (The flight was delayed, I didn't find my bag). Speak for 30 seconds.",
    questions: [
      { q: 1, text: "Choose the option that best completes the sentence: \"Our flight to Cairo had a 3-hour __________ because of bad weather, so we arrived at the hotel after midnight.\"", options: [["A", "luggage"], ["B", "ticket"], ["C", "delay"], ["D", "station"]], answer: "C" },
      { q: 2, text: "Select the grammatically correct question asking about a past journey:", options: [["A", "Where you went on holiday last month?"], ["B", "Where did you go on holiday last month?"], ["C", "Where did you went on holiday last month?"], ["D", "Where was you go on holiday last month?"]], answer: "B" },
      { q: 3, text: "Identify the question that correctly avoids the double-past tense error:", options: [["A", "Did you lose your luggage at the airport?"], ["B", "Did you lost your luggage at the airport?"], ["C", "Do you lost your luggage at the airport?"], ["D", "Did you losing your luggage at the airport?"]], answer: "A" },
      { q: 4, text: "Choose the correct option to complete the conversation: Passenger: \"Excuse me, did the train to Alexandria leave from Platform 4?\" Agent: \"No, __________. It left from Platform 2.\"", options: [["A", "it didn't"], ["B", "it didn't left"], ["C", "it wasn't"], ["D", "it don't"]], answer: "A" },
      { q: 5, text: "Which option arranges the words in the grammatically correct question order?", options: [["A", "How did you solve the problem with your missed flight?"], ["B", "How you did solve the problem with your missed flight?"], ["C", "How did you solved the problem with your missed flight?"], ["D", "How solved you the problem with your missed flight?"]], answer: "A" }
    ]
  },
  {
    unit: 14, level: "A2", title: "A2 Session 14 Checkpoint", subtitle: "Physical Abilities & Rules", available: true, voiceSeconds: 30,
    voicePrompt: "Describe your physical abilities in the past versus the present, and mention one rule or obligation at your workplace or gym. Use could / couldn't, can / can't, and have to / don't have to. Requirements: (1) at least one past ability statement (When I was young, I could/couldn't...), (2) at least one present ability statement (Now I can/can't...), and (3) at least one obligation or lack of obligation statement (At my gym/work, I have to / don't have to...). Speak for 30 seconds.",
    questions: [
      { q: 1, text: "Choose the word that best completes the sentence: \"When my grandfather was five years old, he __________ swim very well, but now he is a master swimmer.\"", options: [["A", "can't"], ["B", "couldn't"], ["C", "doesn't have to"], ["D", "can"]], answer: "B" },
      { q: 2, text: "Select the grammatically correct sentence expressing lack of obligation (not necessary):", options: [["A", "You don't have to wear a formal suit on Fridays; smart casual clothes are okay."], ["B", "You mustn't to wear a formal suit on Fridays; smart casual clothes are okay."], ["C", "You haven't to wear a formal suit on Fridays; smart casual clothes are okay."], ["D", "You not have to wear a formal suit on Fridays; smart casual clothes are okay."]], answer: "A" },
      { q: 3, text: "Choose the option that best completes the sentence: \"Before you start running or doing intense gymnastics, you should stretch your __________ so you don't hurt your legs.\"", options: [["A", "symptoms"], ["B", "muscles"], ["C", "treatments"], ["D", "prescriptions"]], answer: "B" },
      { q: 4, text: "Identify the sentence that correctly expresses present physical ability without structural transfer errors:", options: [["A", "She can speaks three languages fluently."], ["B", "She can speak three languages fluently."], ["C", "She is can speak three languages fluently."], ["D", "She can speaking three languages fluently."]], answer: "B" },
      { q: 5, text: "Which sentence correctly expresses obligation (necessary rule) in the workplace or gym?", options: [["A", "Employees have to show their ID card when entering the fitness center."], ["B", "Employees has to showing their ID card when entering the fitness center."], ["C", "Employees is having to show their ID card when entering the fitness center."], ["D", "Employees having to show their ID card when entering the fitness center."]], answer: "A" }
    ]
  },
  {
    unit: 15, level: "A2", title: "A2 Session 15 Checkpoint", subtitle: "Health Problems & Giving Advice", available: true, voiceSeconds: 30,
    voicePrompt: "A colleague calls you and says they feel sick with a headache and a high fever. Record a 30-second voicemail giving them advice on what they SHOULD and SHOULD NOT do. Requirements: (1) mention at least two health symptoms (headache, fever, cough, sore throat), (2) give at least two pieces of positive advice using should + base verb (should rest, should drink water, should see a doctor), and (3) give at least one piece of negative advice using shouldn't + base verb (shouldn't go to work, shouldn't drink cold drinks). Speak for 30 seconds.",
    questions: [
      { q: 1, text: "Choose the word that best completes the sentence: \"I have a terrible __________ and it hurts to speak or swallow food.\"", options: [["A", "toothache"], ["B", "sore throat"], ["C", "stomach ache"], ["D", "broken leg"]], answer: "B" },
      { q: 2, text: "Select the grammatically correct sentence offering medical advice:", options: [["A", "You should to go to bed and rest."], ["B", "You should go to bed and rest."], ["C", "You should going to bed and rest."], ["D", "You should went to bed and rest."]], answer: "B" },
      { q: 3, text: "Identify the sentence that correctly avoids the modal preposition trap:", options: [["A", "If you have a high fever, you shouldn't to drink cold water."], ["B", "If you have a high fever, you shouldn't drinking cold water."], ["C", "If you have a high fever, you shouldn't drink cold water."], ["D", "If you have a high fever, you don't should drink cold water."]], answer: "C" },
      { q: 4, text: "Choose the option that best completes the doctor-patient dialogue: Patient: \"I have a bad cough and a headache.\" Doctor: \"You __________ stay at home and drink hot tea, but you __________ go to the hospital unless it gets worse.\"", options: [["A", "should / don't have to"], ["B", "shouldn't / have to"], ["C", "should to / don't"], ["D", "must to / shouldn't to"]], answer: "A" },
      { q: 5, text: "Which sentence is grammatically correct when giving negative advice?", options: [["A", "You shouldn't eat heavy food when you have a stomach ache."], ["B", "You shouldn't to eat heavy food when you have a stomach ache."], ["C", "You not should eat heavy food when you have a stomach ache."], ["D", "You shouldn't eating heavy food when you have a stomach ache."]], answer: "A" }
    ]
  },
  {
    unit: 16, level: "A2", title: "A2 Session 16 Checkpoint", subtitle: "Clothes & Shopping", available: true, voiceSeconds: 30,
    voicePrompt: "Describe what clothes you are wearing right now (using Present Continuous be + verb-ing) and contrast it with what you usually wear to work or university (using Present Simple). Also mention your favorite shopping venue or clothing store. Requirements: (1) use at least two Present Continuous sentences with correct copulas (I am wearing..., My friend is wearing...), (2) use at least one Present Simple sentence for routine habits (I usually wear...), and (3) include at least three clothes or color vocabulary words (jeans, jacket, shirt, blue, dark). Speak for 30 seconds.",
    questions: [
      { q: 1, text: "Choose the option that best completes the sentence: \"Excuse me, I like this jacket, but it is too small. Have you got it in a larger __________?\"", options: [["A", "color"], ["B", "size"], ["C", "price"], ["D", "receipt"]], answer: "B" },
      { q: 2, text: "Select the grammatically correct sentence describing what someone is wearing right now:", options: [["A", "She wearing a blue dress and black shoes today."], ["B", "She is wearing a blue dress and black shoes today."], ["C", "She is wear a blue dress and black shoes today."], ["D", "She wears wearing a blue dress and black shoes today."]], answer: "B" },
      { q: 3, text: "Identify the sentence that correctly avoids the L1 Arabic copula drop trap:", options: [["A", "Look! He standing near the boutique entrance."], ["B", "Look! He is standing near the boutique entrance."], ["C", "Look! He be standing near the boutique entrance."], ["D", "Look! He does standing near the boutique entrance."]], answer: "B" },
      { q: 4, text: "Choose the correct option to complete the comparison: \"Tarek usually __________ formal suits to the office, but today he __________ casual jeans and a T-shirt.\"", options: [["A", "is wearing / wears"], ["B", "wears / is wearing"], ["C", "wear / wearing"], ["D", "is wear / is wearing"]], answer: "B" },
      { q: 5, text: "Which sentence is the most polite and natural way to ask to try on clothes in a shop?", options: [["A", "I want put this shirt on now."], ["B", "Could I try this shirt on, please? Where are the fitting rooms?"], ["C", "Give me this shirt for trying."], ["D", "Do I try on this shirt here?"]], answer: "B" }
    ]
  },
  {
    unit: 17, level: "A2", title: "A2 Session 17 Checkpoint", subtitle: "Modern Technology & Comparatives", available: true, voiceSeconds: 30,
    voicePrompt: "Compare two electronic gadgets or devices that you own or use (e.g., your smartphone vs. your laptop, or your tablet vs. your e-reader). Use at least three comparative adjectives (cheaper, faster, lighter, larger, more expensive, better) to explain which one you prefer and why. Requirements: (1) mention at least two technology devices (smartphone, laptop, tablet, smartwatch), (2) use at least three comparative adjectives with correct syntax (-er than / more... than / better than), and (3) ensure you avoid double comparatives (e.g., say faster NOT more faster, and than NOT from). Speak for 30 seconds.",
    questions: [
      { q: 1, text: "Choose the word that best completes the sentence: \"I bought a new __________ because I wanted a lightweight device with a big screen to read books and watch videos on the train.\"", options: [["A", "smartwatch"], ["B", "tablet"], ["C", "keyboard"], ["D", "printer"]], answer: "B" },
      { q: 2, text: "Select the grammatically correct sentence comparing two laptops:", options: [["A", "My new laptop is more fast than my old one."], ["B", "My new laptop is faster than my old one."], ["C", "My new laptop is faster from my old one."], ["D", "My new laptop is more faster than my old one."]], answer: "B" },
      { q: 3, text: "Identify the sentence that correctly avoids the double-marked comparative error:", options: [["A", "This smartphone is more cheaper than that model."], ["B", "This smartphone is cheaper than that model."], ["C", "This smartphone is more cheap than that model."], ["D", "This smartphone is more better than that model."]], answer: "B" },
      { q: 4, text: "Choose the correct option to complete the dialogue: Person A: \"Which gadget is better for graphic design work?\" Person B: \"The desktop computer is __________ than the tablet, but it is also __________ expensive.\"", options: [["A", "gooder / more"], ["B", "better / more"], ["C", "more good / very"], ["D", "better / most"]], answer: "B" },
      { q: 5, text: "Which sentence is grammatically correct and uses the correct comparative preposition?", options: [["A", "A wireless keyboard is more convenient than a wired keyboard."], ["B", "A wireless keyboard is more convenient from a wired keyboard."], ["C", "A wireless keyboard is most convenient than a wired keyboard."], ["D", "A wireless keyboard is convenienter than a wired keyboard."]], answer: "A" }
    ]
  },
  {
    unit: 18, level: "A2", title: "A2 Session 18 Checkpoint", subtitle: "Superlatives & IT Help Desk", available: true, voiceSeconds: 30,
    voicePrompt: "Describe an IT issue or technical device experience you had recently. Mention what the device or app was, use at least one superlative adjective (the fastest, the most expensive, the worst, the easiest), and explain how you asked for help or resolved the problem using polite expressions (I had a problem with..., Could you help me...?). Requirements: (1) include at least two IT vocabulary words (laptop, screen, app, password, connection, crash), (2) use at least one correct superlative adjective with the (the fastest, the most useful, the worst), and (3) use a polite request or problem statement (I've got a problem with..., Could you help me...?). Speak for 30 seconds.",
    questions: [
      { q: 1, text: "Choose the grammatically correct sentence describing a technology device:", options: [["A", "This new laptop is fastest computer in our office."], ["B", "This new laptop is the fastest computer in our office."], ["C", "This new laptop is the most fastest computer in our office."], ["D", "This new laptop is more faster computer in our office."]], answer: "B" },
      { q: 2, text: "Identify the sentence that correctly avoids double-superlative marking:", options: [["A", "What is the most best smartphone application for learning English?"], ["B", "What is the best smartphone application for learning English?"], ["C", "What is the most better smartphone application for learning English?"], ["D", "What is best smartphone application for learning English."]], answer: "B" },
      { q: 3, text: "Select the correct superlative form for a long adjective:", options: [["A", "Security is the most important feature when choosing a new router."], ["B", "Security is the importantest feature when choosing a new router."], ["C", "Security is most important feature when choosing a new router."], ["D", "Security is the more important feature when choosing a new router."]], answer: "A" },
      { q: 4, text: "Choose the best phrase to complete the IT support request:", options: [["A", "I want you fix my password right now!"], ["B", "Excuse me, I've got a problem with my laptop screen. Could you help me, please?"], ["C", "You must install this app on my computer immediately."], ["D", "Why my computer crashed yesterday?"]], answer: "B" },
      { q: 5, text: "Choose the option that correctly completes the sentence:", options: [["A", "Yesterday, my computer crashed and I couldn't save my work. It was the worst day of the week."], ["B", "Yesterday, my computer crashed and I couldn't save my work. It was the most bad day of the week."], ["C", "Yesterday, my computer crashed and I couldn't save my work. It was the worstest day of the week."], ["D", "Yesterday, my computer crashed and I couldn't save my work. It was badder day of the week."]], answer: "A" }
    ]
  },
  {
    unit: 19, level: "A2", title: "A2 Session 19 Checkpoint", subtitle: "Lifetime Experiences & Present Perfect", available: true, voiceSeconds: 30,
    voicePrompt: "Talk about three memorable lifetime entertainment or travel experiences. Mention two exciting things you have done in your life and one thing you haven't done yet (e.g., films, concerts, famous places, or meeting people). Requirements: (1) use at least two positive Present Perfect sentences (have/has + past participle, e.g., I have seen / I have visited / I have met), (2) use at least one negative Present Perfect sentence (haven't/hasn't + past participle, e.g., I haven't been to / I haven't tried), (3) include at least two entertainment/experience vocabulary words (concert, film, festival, stadium, actor), and (4) Crucial Rule (L1 Anchor): Do NOT mention specific past time words (yesterday, last year, in 2020) when using the Present Perfect! Speak for 30 seconds.",
    questions: [
      { q: 1, text: "Choose the option that best completes the sentence: \"I love live music, and last weekend my friend and I went to an amazing open-air __________ in the park.\"", options: [["A", "concert"], ["B", "cinema"], ["C", "exhibition"], ["D", "rehearsal"]], answer: "A" },
      { q: 2, text: "Choose the sentence that correctly uses the Present Perfect to talk about a lifetime experience:", options: [["A", "She has visited three different continents in her life."], ["B", "She have visited three different continents in her life."], ["C", "She has visit three different continents in her life."], ["D", "She is visited three different continents in her life."]], answer: "A" },
      { q: 3, text: "Which sentence is grammatically correct and avoids mixing the Present Perfect with a specific past time marker?", options: [["A", "I have seen that famous action film yesterday evening."], ["B", "I saw that famous action film yesterday evening."], ["C", "I have saw that famous action film last night."], ["D", "I have see that famous action film two days ago."]], answer: "B" },
      { q: 4, text: "Select the grammatically correct negative statement:", options: [["A", "We haven't never been to an opera."], ["B", "We haven't seen that new comedy series yet."], ["C", "We hasn't saw that new comedy series yet."], ["D", "We haven't saw that new comedy series yet."]], answer: "B" },
      { q: 5, text: "Choose the correct pair of verb forms to complete the conversation: Speaker A: \"__________ you ever __________ a famous actor?\" Speaker B: \"Yes, I __________ Tom Hanks at an airport in 2019.\"", options: [["A", "Have / meet — have met"], ["B", "Did / meet — have seen"], ["C", "Have / met — met"], ["D", "Have / meet — met"]], answer: "C" }
    ]
  },
  {
    unit: 20, level: "A2", title: "A2 Session 20 Checkpoint", subtitle: "Asking About Experiences (Ever / Never)", available: true, voiceSeconds: 30,
    voicePrompt: "Imagine you are in a professional or social networking conversation. Share three lifetime experiences: (1) mention one exciting thing you have done and specify when or where you did it using the Past Simple (\"I have... I went there in...\"), (2) ask one question using \"Have you ever...?\" to your listener, and (3) mention one thing you have never done in your life (\"I have never...\"). Requirements: use at least one Present Perfect question with ever, use at least one sentence with never without double negatives, and use the correct tense shift from Present Perfect to Past Simple for specific details. Speak for 30 seconds.",
    questions: [
      { q: 1, text: "Choose the grammatically correct question asking about a lifetime experience:", options: [["A", "Did you ever eaten sushi?"], ["B", "Have you ever eaten sushi?"], ["C", "Have you ever ate sushi?"], ["D", "Are you ever eaten sushi?"]], answer: "B" },
      { q: 2, text: "Select the sentence that correctly avoids the double-negative error when expressing a lifetime negative experience:", options: [["A", "I haven't never traveled outside my country."], ["B", "I have never traveled outside my country."], ["C", "I don't have never traveled outside my country."], ["D", "I didn't never traveled outside my country."]], answer: "B" },
      { q: 3, text: "Which question demonstrates the correct syntactic word order?", options: [["A", "Has she ever flown in a helicopter?"], ["B", "Has ever she flown in a helicopter?"], ["C", "She has ever flown in a helicopter?"], ["D", "Ever has she flown in a helicopter?"]], answer: "A" },
      { q: 4, text: "Choose the correct verb forms to complete the dialogue naturally: Speaker A: \"Have you ever visited Istanbul?\" Speaker B: \"Yes, I __________ . I __________ there on holiday in 2021.\"", options: [["A", "have / have gone"], ["B", "did / went"], ["C", "have / went"], ["D", "have / was gone"]], answer: "C" },
      { q: 5, text: "Choose the correct response to complete the professional interview exchange: Interviewer: \"Have you ever managed a project team?\" Candidate: \"No, I __________ , but I have assisted senior project managers.\"", options: [["A", "haven't"], ["B", "didn't"], ["C", "am not"], ["D", "never"]], answer: "A" }
    ]
  },
  {
    unit: 21, level: "A2", title: "A2 Session 21 Checkpoint", subtitle: "Future Plans & Intentions (be going to)", available: true, voiceSeconds: 30,
    voicePrompt: "Describe your next business or holiday trip planned for the upcoming months. Mention where you are going, when you are going to leave, what the weather will be like, and at least one thing you ARE NOT going to do on the trip. Requirements: (1) use at least two positive sentences with be going to (am/is/are + going to + base verb), (2) use at least one negative sentence with be going to (am not / isn't / aren't + going to + base verb), and (3) include at least one weather adjective (warm, sunny, cool, freezing, rainy) and one future time expression (next month, in July, next week, tomorrow). Speak for 30 seconds.",
    questions: [
      { q: 1, text: "Choose the word that best completes the sentence: \"Make sure to pack a heavy winter coat, gloves, and a scarf because the weather in the mountains will be absolutely __________.\"", options: [["A", "sunny"], ["B", "freezing"], ["C", "warm"], ["D", "humid"]], answer: "B" },
      { q: 2, text: "Select the sentence that correctly expresses a future intention:", options: [["A", "She is going to start a new job in Dubai next month."], ["B", "She going to start a new job in Dubai next month."], ["C", "She is go to start a new job in Dubai next month."], ["D", "She is going start a new job in Dubai next month."]], answer: "A" },
      { q: 3, text: "Identify the sentence that is grammatically correct and avoids dropping the auxiliary be verb:", options: [["A", "I going to book the flight tickets this evening."], ["B", "We going to spend our summer vacation in Spain."], ["C", "I am going to book the flight tickets this evening."], ["D", "He not going to attend the conference tomorrow."]], answer: "C" },
      { q: 4, text: "Choose the correct option to complete the negative statement: \"We __________ stay in a luxury hotel because we want to save money for excursions.\"", options: [["A", "aren't going to"], ["B", "don't going to"], ["C", "isn't going to"], ["D", "not going to"]], answer: "A" },
      { q: 5, text: "Choose the option that correctly completes the sentence: \"My manager __________ an important client in Frankfurt __________.\"", options: [["A", "is going to meet / next week"], ["B", "is going to meeting / next week"], ["C", "going to meet / yesterday"], ["D", "are going to meet / next week"]], answer: "A" }
    ]
  },
  {
    unit: 22, level: "A2", title: "A2 Session 22 Checkpoint", subtitle: "Future Arrangements & Invitations", available: true, voiceSeconds: 30,
    voicePrompt: "Imagine you are inviting a colleague to a social or professional event next week (e.g., a networking dinner, a conference, or a sports match). State what the event is, ask if they would like to come, describe two specific things you are going to do, and explain when and where you are going to meet. Requirements: (1) use polite invitation phrases (\"Would you like to join me...?\" or \"How about coming to...?\"), (2) use at least two future sentences with 'be going to' (am/is/are going to + base verb), and (3) include calendar/schedule details (day, time, or location). Speak for 30 seconds.",
    questions: [
      { q: 1, text: "Choose the grammatically correct question asking about a colleague's future weekend plan:", options: [["A", "Are you going to attend the marketing workshop on Saturday?"], ["B", "Do you going to attend the marketing workshop on Saturday?"], ["C", "Are you going attend the marketing workshop on Saturday?"], ["D", "You are going to attend the marketing workshop on Saturday?"]], answer: "A" },
      { q: 2, text: "Select the sentence that correctly avoids copula deletion in an open future question:", options: [["A", "Where you going to stay during the conference?"], ["B", "Where are you going to stay during the conference?"], ["C", "Where do you going to stay during the conference?"], ["D", "Where are you going staying during the conference?"]], answer: "B" },
      { q: 3, text: "Choose the most polite and natural response to decline this invitation: Colleague: \"Would you like to join us for dinner after the team meeting tonight?\"", options: [["A", "No, I don't want to come with you."], ["B", "I'm afraid I can't. I'm going to visit my grandparents tonight."], ["C", "I not going to come because I busy."], ["D", "I cannot because tonight I am eat at home."]], answer: "B" },
      { q: 4, text: "Which phrase correctly completes the invitation to a business lunch: \"__________ to have lunch together tomorrow to discuss the new project schedule?\"", options: [["A", "Would you like"], ["B", "Do you like"], ["C", "Are you like"], ["D", "Would you liking"]], answer: "A" },
      { q: 5, text: "Choose the correct question and short answer combination: Speaker A: \"__________ your manager __________ visit the regional branch next week?\" Speaker B: \"Yes, __________.\"", options: [["A", "Is / going to — he is"], ["B", "Does / going to — he does"], ["C", "Is / go to — he is"], ["D", "Are / going to — he is"]], answer: "A" }
    ]
  }
];

/* Shared answer-normalizer (used by portal + dashboard) */
window.LV_normAnswer = function (s) {
  return String(s == null ? "" : s)
    .toLowerCase()
    .replace(/[''`]/g, "")          // drop apostrophes: aren't -> arent
    .replace(/[^a-z0-9 ]/g, " ")    // other punctuation -> space
    .replace(/\s+/g, " ")
    .trim();
};
