// Word lists for falling-words mode and sentences for sentence mode.
// Plain words only (no accents), the game filters by length for each difficulty.
// Author: lowkey-daxos - License: MIT

const W1=`
admire advice against ancient animal arrive attempt balance battle beneath blanket bridge
brother burning captain careful century certain chamber channel chapter circle citizen
clever coastal comfort compass concern courage crystal curious current danger decide
defend desert destiny distant dragon eleven empire enough evening explore fabric faithful
farmer fiction flicker forest forget fortune freedom gather gentle glitter golden ground
guardian harbor healthy helpful honest horizon hunger imagine island journey kingdom
ladder lantern legend letter little machine meadow memory message middle minute mirror
mistake morning mountain narrow nature nobody notice number orange palace pardon pattern
people picture pillow planet pocket polite powder prayer pretend problem promise protect
puzzle quarter quickly rabbit reason record remain remember rescue restore return reward
rhythm ribbon sailor scatter season second secret settle shadow shelter shiver signal
silent silver simple sister slowly smooth soften soldier spirit spread spring square
stable station steady stolen strange stream strength strike student sudden summer sunlight
surface survive swallow system talent tender thunder ticket tonight toward travel trouble
twelve unseen valley vessel victory village visible voyage warning weather whisper window
winter wisdom wonder yellow younger
`.trim().split(/\s+/);

const W2=`
abundant adventure afternoon agreement anything beautiful beginning boundary breakfast
brilliant carriage celebrate challenge character childhood chocolate collapse companion
complete conquered continue courtyard creature darkness daughter delicate departure
direction discover distance doorstep elephant emergency encourage enormous entrance
equation evidence exciting familiar fearless festival firelight forgiven fragment friendly
frontier generous glorious grateful guidance handsome harmless heritage homeland hospital
imagined incident innocent invisible landmark language lifetime listener location majestic
marching meanwhile midnight mischief mystery neighbor nonsense obstacle occasion offering
opposite ordinary outstanding painting passage patience peaceful perfectly pleasant
powerful practice precious prisoner progress protector question quietly reliable remember
resource response restless riverbank sacrifice scenario seashore shoreline skeleton
sleepless snowfall sometimes sparkling starlight stillness strength struggle suddenly
surprise survivor sweetness tangled terrible thorough thousand traveler treasure triumph
twilight umbrella universe unknown vanished vengeance victorious villager wandering
wilderness wonderful yesterday
`.trim().split(/\s+/);

const W3=`
accomplishment achievement acquaintance adventurous anniversary apprehensive atmosphere
battlefield bewildered brotherhood catastrophe celebration circumstance civilization
combination communicate compassion complicated concentrate confidence connection
consequence conspiracy courageous determined disastrous discovered earthquake entertained
enthusiasm exceptional exhausted expedition experience explanation extinguish fascinating
fortunate foundation frightened generation grandfather guardianship heartbreaking
helplessness hospitality imagination impossible impression independent influence
inhabitants inspiration instrument intelligence interesting invitation knowledgeable
lighthouse loneliness magnificent mysterious navigation neighborhood nevertheless
observation opportunity passionate perseverance persistent protection remarkable
resistance responsible restoration revolution satisfaction shipwrecked spectacular
suspicious temptation thoughtful tremendous unbelievable understanding unexpected
unfortunate
`.trim().split(/\s+/);

const W4=`
accomplishments characteristics circumstances collaboration communication comprehensively
concentration congratulations consideration controversial demonstration determination
disappointment entertainment enthusiastically environmental exceptionally extraordinary
incomprehensible indescribable individuality inexperienced inspirational interpretation
miscellaneous misunderstanding overwhelmingly professionally representative responsibility
revolutionary significantly simultaneously sophisticated straightforward thoughtfulness
transformation trustworthiness unbelievably uncharacteristic uncomfortable uncontrollable
understandable unforgettable unfortunately unprecedented unquestionably unsuccessfully
`.trim().split(/\s+/);


const SENT={
  easy:[
    "the sun is up and the sea is calm",
    "we can see the boat near the shore",
    "a small bird sat on the old wall",
    "she likes to read books in the sun",
    "the dog ran down the hill to the lake",
    "my friend has a red kite and a blue hat",
    "it is good to rest when you feel tired",
    "the lamp on the table gave a warm light"
  ],
  medium:[
    "The quick brown fox jumps over the lazy dog.",
    "Practice makes progress, so keep your fingers relaxed.",
    "Every morning, the baker opens the shop before sunrise.",
    "Good typing is calm, even and accurate.",
    "Please send the report to the team by Friday.",
    "A steady rhythm matters more than raw speed.",
    "The train to the coast leaves at noon, not later.",
    "Keep your wrists level and your shoulders loose."
  ],
  hard:[
    "\"Accuracy first,\" she said, \"and the speed will follow in its own time.\"",
    "When the weather turns, the ferry stops running; nobody is surprised, and nobody complains.",
    "Before you ask for help, check the settings, restart the program, and read the message twice.",
    "It's well-known that most typing errors come from rushing, not from lack of skill.",
    "If the storm passes by morning, we'll walk to the harbor, buy bread, and watch the boats leave.",
    "Strong typists look at the screen, not at the keys - and they rarely look worried.",
    "\"Where did you put the keys?\" he asked. \"On the shelf, next to the lamp,\" she replied.",
    "Although it was late, the team finished the review, fixed the last bug, and went home happy."
  ],
  expert:[
    "On 14 May, 36 students solved 27 of the 40 puzzles; nobody quit before 18:30.",
    "The invoice (No. 2047) totals $318.50, including 21% tax, and is due by 30 June 2027.",
    "Wait! Did you really type 1,250 characters in 5 minutes with only 3 mistakes?",
    "Her address is 58 Harbor Road, Apt. 9 - just past the old bridge, on the left.",
    "Q: Why practice every day? A: Because muscle memory needs 100s of repetitions.",
    "Order #5521 shipped on 03/11; tracking code: XK-4471-ZQ (valid for 90 days).",
    "Use the formula (a + b) * 2 = c; if c > 50, round it up and write \"done\".",
    "Save the file as report_v2.txt, then email it to team@example.com before 9:15 AM."
  ]
};
