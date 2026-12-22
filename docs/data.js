const scenes={
  "Intro": {
    "type": "intro",
    "match": null,
    "text": [
      "You are the Ratfish. Three feet of confusion and charisma. Torso of a rat, legs of a fish. Slicked eyebrows. A lathering of gunk. A heart that refuses to give up.",
      "You’ve always been told that you’re “unique.” You know what that means: unlovable. The dating scene’s brutal when you’re half sewer fauna. Humans don’t understand you, and animals… they just don’t get nuance.",
      "You tried flirting in person once. Let’s just say the screaming still echoes through the storm drains.",
      "You were about to give up on love entirely when fate intervened by smashing you hard in the skull.",
      "CRACK.",
      "“FUCK!”",
      "A phone drops through the sewer grates, screen still glowing. The app reads: Tindrrrr.",
      "Owner: Chad Chaverson.",
      "You look around. No Chad. No witnesses. Just the hum of the drain and your reflection in the oily water."
    ],
    "choices": [
      {
        "swipe": "any",
        "text": "Start Swiping",
        "to": "FirstMatch"
      }
    ]
  },
  "FirstMatch": {
    "type": "profile",
    "match": "Jessica",
    "text": [
      "Jessica, 27",
      "Brookdale, NY",
      "Just a good Christian woman looking for a man to take me closer to the Lord.",
      "Likes: Long walks on the beach, my baby boy, the Lord."
    ],
    "choices": [
      {
        "swipe": "right",
        "text": "Yeah, I could get down with that sickness. (MATCH)",
        "to": "JessicaLIKE"
      },
      {
        "swipe": "left",
        "text": "Kids? No way. (UNMATCH)",
        "to": "SecondMatch"
      }
    ]
  },
  "JessicaLIKE": {
    "type": "chat",
    "match": "Jessica",
    "text": [
      "Jessica: Hey there, Handsome. What church do you go to?"
    ],
    "choices": [
      {
        "swipe": "left",
        "text": "St Peter's Roman Catholic Church, near Battery Park. How about you, angel?",
        "to": "JessicaPositive1"
      },
      {
        "swipe": "right",
        "text": "JESSICA! HI! I'm LOOKING FOR A WIFE!",
        "to": "JessicaNegative1"
      }
    ]
  },
  "JessicaNegative1": {
    "type": "chat",
    "match": "Jessica",
    "text": [
      "Jessica: A little strong to start there, Chad."
    ],
    "choices": [
      {
        "swipe": "left",
        "text": "I'm sorry. It's been a while. I'm more than happy to take things slow.",
        "to": "JessicaPositive2"
      },
      {
        "swipe": "right",
        "text": "I thought you were a good Christian woman.",
        "to": "JessicaUnmatchedYou"
      }
    ]
  },
  "JessicaPositive1": {
    "type": "chat",
    "match": "Jessica",
    "text": [
      "Jessica: I go to church outside the city. I live in Brookdale. How are you with commutes?"
    ],
    "choices": [
      {
        "swipe": "right",
        "text": "I'd go anywhere God lives, Jessica.",
        "to": "JessicaPositive2"
      },
      {
        "swipe": "left",
        "text": "Actually, that's a little out of the way. (UNMATCH)",
        "to": "SecondMatch"
      }
    ]
  },
  "JessicaPositive2": {
    "type": "chat",
    "match": "Jessica",
    "text": [
      "Jessica: So glad to hear that, Chad. Want to meet at my place at 5am for pre-service coffee?"
    ],
    "choices": [
      {
        "swipe": "left",
        "text": "See you there.",
        "to": "JessicaDate"
      },
      {
        "swipe": "right",
        "text": "Should I bring a condom?",
        "to": "JessicaUnmatchedYou"
      }
    ]
  },
  "JessicaDate": {
    "type": "ending",
    "match": "Jessica",
    "text": [
      "You somehow find a carpool to Brookdale, NY. It takes you almost seven hours to get to Jessica's place. You're exhausted but you knock on her door.",
      "The door opens.",
      "Jessica screams, \"Ahh! What the fuck are you?!\"",
      "You explain the situation.",
      "\"I suppose God doesn't turn anyone down from worship. Come on in.\", she replies.",
      "You and Jessica have a lovely date. It starts with a piping hot cup of coffee, and ends after the service. You meet her kid and her congregation. They welcome you apprehensively.",
      "Eventually as the service wraps up you head to the doors. She offers for you to come again sometime.",
      "Second date secured."
    ],
    "choices": [
      {
        "swipe": "any",
        "text": "RESTART",
        "to": "FirstMatch"
      }
    ]
  },
  "JessicaUnmatchedYou": {
    "type": "result",
    "match": "Jessica",
    "text": [
      "Jessica unmatched you, freak."
    ],
    "choices": [
      {
        "swipe": "any",
        "text": "Keep Swiping",
        "to": "SecondMatch"
      }
    ]
  },
  "SecondMatch": {
    "type": "profile",
    "match": "Enid",
    "text": [
      "Enid, 23",
      "Astoria, NY",
      "Just a goth girl looking for someone who understands that romance peaks in graveyards at midnight.",
      "Likes: Pagan rituals, overpriced iced lattes, industrial noise playlists, and boys who look like they haven’t slept since 2009."
    ],
    "choices": [
      {
        "swipe": "right",
        "text": "I mean, who doesn't want to get hurt once and a while? (MATCH)",
        "to": "EnidLIKE"
      },
      {
        "swipe": "left",
        "text": "Not super into the aesthetic. I've got church in the morning. (UNMATCH)",
        "to": "ThirdMatch"
      }
    ]
  },
  "EnidLIKE": {
    "type": "chat",
    "match": "Enid",
    "text": [
      "Enid: Hello Chad, I could see us getting into some fun together."
    ],
    "choices": [
      {
        "swipe": "left",
        "text": "Enid, It would be my pleasure to get into some fun with you.",
        "to": "EnidNegative1"
      },
      {
        "swipe": "right",
        "text": "Oh yeah, what were you thinking?",
        "to": "EnidPositive1"
      }
    ]
  },
  "EnidNegative1": {
    "type": "chat",
    "match": "Enid",
    "text": [
      "Enid: I'm not super into men who are overly excitable. Correct yourself."
    ],
    "choices": [
      {
        "swipe": "left",
        "text": "K",
        "to": "EnidPositive1"
      },
      {
        "swipe": "right",
        "text": "Sorry, I just was really feeling you.",
        "to": "EnidUnmatchedYou"
      }
    ]
  },
  "EnidPositive1": {
    "type": "chat",
    "match": "Enid",
    "text": [
      "Enid: My girlfriends and I are doing a blood moon party underneath the Manhattan bridge at midnight tomorrow. You'd be the perfect Vic--- attendee. Care to join?"
    ],
    "choices": [
      {
        "swipe": "right",
        "text": "Yeah sure, why not?",
        "to": "EnidDate"
      },
      {
        "swipe": "left",
        "text": "Actually, I think this might not be the right fit. (UNMATCH)",
        "to": "ThirdMatch"
      }
    ]
  },
  "EnidDate": {
    "type": "ending",
    "match": "Enid",
    "text": [
      "You swim your way over to the end of the Manhattan bridge. Arriving promptly at 11:30 you crawl your way out of the water to see the blood moon overhead and a small coven of modern witches in Y2K clothing surrounding a pentagram.",
      "You approach with caution. \"Hey, uh Enid?\"",
      "Enid looks down at you, her eyes appear to have a bit of a crazed look to them. \"And, who exactly are you?\"",
      "Brushing your hair back you reply \"I'm, uh Ratfish. I didn't think you'd be into me unless I looked like someone like Chad.\"\"",
      "Enid sighs \"We were going to sacrifice that golden boy, you fucking idiot.\"",
      "A pinch of guilt washes over you. You ruined the ceremony and wasted everyone's time.",
      "Eventually, a bit more of a conversation strikes up between you and Enid. She isn't into you for obvious reasons. However, you do end up becoming friends. Maybe that's what you needed all along."
    ],
    "choices": [
      {
        "swipe": "any",
        "text": "RESTART",
        "to": "FirstMatch"
      }
    ]
  },
  "EnidUnmatchedYou": {
    "type": "result",
    "match": "Enid",
    "text": [
      "It seems like you came in a little too hot for Enid's tastes. Don't worry there are plenty of other fish in the sea."
    ],
    "choices": [
      {
        "swipe": "any",
        "text": "Keep Swiping",
        "to": "ThirdMatch"
      }
    ]
  },
  "ThirdMatch": {
    "type": "profile",
    "match": "Toaster",
    "text": [
      "TOASTER, Age: Undefined",
      "Upper West Side (countertop), NY",
      "A literal toaster. Hot, reliable, and ready to make your mornings better.",
      "Likes: Bread. Bagels. The fleeting joy of a perfect golden crisp.",
      "Dislikes: People sticking knives in me."
    ],
    "choices": [
      {
        "swipe": "right",
        "text": "My dating life literally couldn't get any worse. (MATCH)",
        "to": "ToasterLIKE"
      },
      {
        "swipe": "left",
        "text": "I crave the touch of another person. (UNMATCH)",
        "to": "FourthMatch"
      }
    ]
  },
  "ToasterLIKE": {
    "type": "chat",
    "match": "Toaster",
    "text": [
      "The toaster doesn't make a first move. It's up to you."
    ],
    "choices": [
      {
        "swipe": "left",
        "text": "Well hey there, sweetheart. You look like you could keep me warm all night long.",
        "to": "ToasterPart2"
      },
      {
        "swipe": "right",
        "text": "I just got some bagels from Zazzera's, down for some toasting?",
        "to": "ToasterPart2"
      }
    ]
  },
  "ToasterPart2": {
    "type": "chat",
    "match": "Toaster",
    "text": [
      "Still no response."
    ],
    "choices": [
      {
        "swipe": "left",
        "text": "Is something wrong with my WI-FI? Are you getting this?",
        "to": "ToasterPart3"
      },
      {
        "swipe": "right",
        "text": "I too, like a golden crisp. I'm more of a Marshmallow guy, though.",
        "to": "ToasterPart3"
      }
    ]
  },
  "ToasterPart3": {
    "type": "chat",
    "match": "Toaster",
    "text": [
      "The toaster clearly isn't reading these message."
    ],
    "choices": [
      {
        "swipe": "left",
        "text": "Fuck you, I never liked you anyway. (UNMATCH)",
        "to": "YouUnmatchedToaster"
      },
      {
        "swipe": "right",
        "text": "Oh, you can't read, because you're a toaster. Got it. (UNMATCH)",
        "to": "YouUnmatchedToaster"
      }
    ]
  },
  "YouUnmatchedToaster": {
    "type": "result",
    "match": "Toaster",
    "text": [
      "You unmatched the toaster. The account was probably a phishing scam anyway."
    ],
    "choices": [
      {
        "swipe": "any",
        "text": "Keep Swiping",
        "to": "FourthMatch"
      }
    ]
  },
  "FourthMatch": {
    "type": "profile",
    "match": "Mikael",
    "text": [
      "Mikael, 42",
      "Sheepshead Bay, Brooklyn",
      "Russian man. Conservative. Strong opinions, stronger handshake. Will debate anyone, anytime, any place... preferably while fishing.",
      "Likes: Pickled fish, long rants about infrastructure, Fatherland, and not smiling in pictures."
    ],
    "choices": [
      {
        "swipe": "right",
        "text": "I voted for Laguardia Zaddy Cuomo. (MATCH)",
        "to": "MikaelLIKE"
      },
      {
        "swipe": "left",
        "text": "I'm part fish. I don't want to be pickled... (UNMATCH)",
        "to": "FifthMatch"
      }
    ]
  },
  "MikaelLIKE": {
    "type": "chat",
    "match": "Mikael",
    "text": [
      "Mikael: Chad, don't tell my parents. But I think you are a very attractive young man."
    ],
    "choices": [
      {
        "swipe": "left",
        "text": "That seems kind of loaded, Mikael. (UNMATCH)",
        "to": "MikaelUnmatch"
      },
      {
        "swipe": "right",
        "text": "Da, you're not so bad yourself.. Da",
        "to": "MikaelNegative1"
      },
      {
        "swipe": "up",
        "text": "Well thanks, but how conservative are you really? Did you vote for Cuomo?",
        "to": "MikaelPositive1"
      }
    ]
  },
  "MikaelNegative1": {
    "type": "chat",
    "match": "Mikael",
    "text": [
      "Mikael: Did you just mock my heritage?"
    ],
    "choices": [
      {
        "swipe": "left",
        "text": "Da. (UNMATCH)",
        "to": "MikaelUnmatch"
      },
      {
        "swipe": "right",
        "text": "I was just messing around. Surely a tough conservative man like you can take a little heat, no?",
        "to": "MikaelPositive2"
      }
    ]
  },
  "MikaelPositive1": {
    "type": "chat",
    "match": "Mikael",
    "text": [
      "Mikael: I did not vote for anyone. I do not vote. My vote doesn't matter amongst this city of snowflakes."
    ],
    "choices": [
      {
        "swipe": "left",
        "text": "If you don't vote we are going to keep getting stuck with people like ZO-Ran.",
        "to": "MikaelPositive2"
      },
      {
        "swipe": "right",
        "text": "What the hell are you talking about?",
        "to": "MikaelPositive2"
      }
    ]
  },
  "MikaelPositive2": {
    "type": "chat",
    "match": "Mikael",
    "text": [
      "Mikael: I like it when they talk back. Meet me at Coney Island on the beach. We'll share a handle of vodka and talk more."
    ],
    "choices": [
      {
        "swipe": "left",
        "text": "I don't know man, you're kind of a lot for me. (UNMATCH)",
        "to": "MikaelUnmatch"
      },
      {
        "swipe": "right",
        "text": "Sounds good to me. Bring your rod, let's go fishing.",
        "to": "MikaelDate"
      }
    ]
  },
  "MikaelDate": {
    "type": "ending",
    "match": "Mikael",
    "text": [
      "You spend all morning trying to make yourself presentable for Mikael. Eventually you find a nice child-sized suit jacket to wear. You slide it on and take the F Train from Lower Manhattan all the way to Coney Island.",
      "When Mikael sees you he looks unsettled. He tells you to stand back and as you approach to explain the situation he pulls out a gun and shoots you on the spot.",
      "You die, the end."
    ],
    "choices": [
      {
        "swipe": "any",
        "text": "RESTART",
        "to": "FirstMatch"
      }
    ]
  },
  "MikaelUnmatch": {
    "type": "result",
    "match": "Mikael",
    "text": [
      "Mikael anticipated you unmatching him and reported you. You've received a flag on your account but are able to keep swiping."
    ],
    "choices": [
      {
        "swipe": "any",
        "text": "Keep Swiping",
        "to": "FifthMatch"
      }
    ]
  },
  "FifthMatch": {
    "type": "profile",
    "match": "Zarya",
    "text": [
      "Zarya, 31",
      "Jersey City, NJ",
      "Geologist. I look at rocks so long that dating a human feels like an upgrade.",
      "Likes: Basalt, schist, mineral shows, wearing a headlamp indoors, and telling you exactly why your favorite crystal is actually quartz."
    ],
    "choices": [
      {
        "swipe": "right",
        "text": "Hey girl, looking for a rock to put on that finger? (MATCH)",
        "to": "ZaryaLIKE"
      },
      {
        "swipe": "left",
        "text": "Your intelligence intimidates me. (UNMATCH)",
        "to": "SixthMatch"
      }
    ]
  },
  "ZaryaLIKE": {
    "type": "chat",
    "match": "Zarya",
    "text": [
      "Zarya: I might have heard that one before, but it's still cute ;)."
    ],
    "choices": [
      {
        "swipe": "up",
        "text": "DAMNIT, FUCK! EVERYTHING I DO IS WRONG. NOBODY WILL EVER LOVE ME.",
        "to": "ZaryaNegative1"
      },
      {
        "swipe": "right",
        "text": "Hopefully this conversation will go a bit less rocky than I'm assuming those others have.",
        "to": "ZaryaPositive1"
      },
      {
        "swipe": "left",
        "text": "I really don't want to hear about your exes. (UNMATCH)",
        "to": "SixthMatch"
      }
    ]
  },
  "ZaryaPositive1": {
    "type": "chat",
    "match": "Zarya",
    "text": [
      "Zarya: You're not off to a bad start. But I think we can chill on the rock puns now."
    ],
    "choices": [
      {
        "swipe": "left",
        "text": "FUUUUUUUUCK! Why am I like this?!",
        "to": "ZaryaNegative1"
      },
      {
        "swipe": "right",
        "text": "Yeah, that's fair enough. Got any fun plans this weekend?",
        "to": "ZaryaPositive2"
      }
    ]
  },
  "ZaryaPositive2": {
    "type": "chat",
    "match": "Zarya",
    "text": [
      "Zarya: Well actually, I was hoping that you would come into the picture this weekend. My Saturday is looking awfully boring at the moment."
    ],
    "choices": [
      {
        "swipe": "right",
        "text": "I think we could do something with that. How about a movie? I hear they are coming out with a \"Journey to the Center of the Earth\" remake.",
        "to": "ZaryaConfirmation"
      },
      {
        "swipe": "left",
        "text": "Actually, I'm busy this weekend and forever. (UNMATCH)",
        "to": "SixthMatch"
      }
    ]
  },
  "ZaryaConfirmation": {
    "type": "chat",
    "match": "Zarya",
    "text": [
      "Zarya: That sounds like a great first date. See you there."
    ],
    "choices": [
      {
        "swipe": "any",
        "text": "Sounds like a plan.",
        "to": "ZaryaDate"
      }
    ]
  },
  "ZaryaNegative1": {
    "type": "chat",
    "match": "Zarya",
    "text": [
      "Zarya: Yeah man, you need to like, calm down. It's not that deep."
    ],
    "choices": [
      {
        "swipe": "left",
        "text": "Sorry, sometimes this pursuit of love, this online-dating, feels like I'm Sisyphus.",
        "to": "ZaryaMedium1"
      },
      {
        "swipe": "right",
        "text": "You know what would be deep though? My Pe-",
        "to": "ZaryaUnmatchedYou"
      }
    ]
  },
  "ZaryaMedium1": {
    "type": "chat",
    "match": "Zarya",
    "text": [
      "Zarya: Pushing a boulder up a hill only for it to fall back down again? I get it. Let's take it easy and slow then. There's a movie that just came out that I've been wanting to see."
    ],
    "choices": [
      {
        "swipe": "any",
        "text": "I'll see you there.",
        "to": "ZaryaDate"
      }
    ]
  },
  "ZaryaDate": {
    "type": "ending",
    "match": "Zarya",
    "text": [
      "You begin to get dressed for the date, realizing that if you just arrive late to the movie the darkness will be enough to hide your form for a few hours. Affixing a baseball cap and a large leather jacket you make your way to the Lower Manhattan Alamo Drafthouse.",
      "You time your entry to arrive 5 minutes late. However, they try to bar you from entering due to tardiness. You end up having to sneak in through the air vents.",
      "Eventually you take your seat next to Zarya and even get to hold her hand when she gets scared. She didn't notice your form due to the darkness of the theater.",
      "At the end of the movie, however, the lights flick on.",
      "She lets out a small yelp.",
      "You immediately explain your situation. Interestingly, instead of feeling angry at you, she seems to understand. You look up to her face and see six sets of eyes. They had been photoshopped out of her profile pictures.",
      "There is a moment of silence between the two of you. It aches for a moment.",
      "Then you ask her out for a second date.",
      "She agrees."
    ],
    "choices": [
      {
        "swipe": "any",
        "text": "RESTART",
        "to": "FirstMatch"
      }
    ]
  },
  "ZaryaUnmatchedYou": {
    "type": "result",
    "match": "Zarya",
    "text": [
      "Zarya unmatched you because you were being a dick. You think you would have learned by now."
    ],
    "choices": [
      {
        "swipe": "any",
        "text": "Keep Swiping",
        "to": "SixthMatch"
      }
    ]
  },
  "SixthMatch": {
    "type": "profile",
    "match": "Bernadetta",
    "text": [
      "Bernadetta, 26",
      "Washington Heights, NY",
      "Liberal activist. Equal parts earnest, chaotic, and tired. Swipe right if you’ve ever held a protest sign and remembered sunscreen.",
      "Likes: Mutual aid, composting, public transit rants, elbowing billionaires rhetorically, and oat milk (non-negotiable)."
    ],
    "choices": [
      {
        "swipe": "right",
        "text": "I voted for Cuomo, think you can fix me? (MATCH)",
        "to": "BernadettaLIKE"
      },
      {
        "swipe": "left",
        "text": "Not into Liberal Scum. Looking for Sewer Scum. (UNMATCH)",
        "to": "EndOfTheLine"
      }
    ]
  },
  "BernadettaLIKE": {
    "type": "chat",
    "match": "Bernadetta",
    "text": [
      "Bernadetta: No thanks, douchebag."
    ],
    "choices": [
      {
        "swipe": "left",
        "text": "Good luck getting a real man with those hideous bangs, snowflake bitch.",
        "to": "BernadettaUnmatchedYou"
      },
      {
        "swipe": "right",
        "text": "Andrew Tate says all of you liberals are sheep anyway >:(",
        "to": "BernadettaUnmatchedYou"
      },
      {
        "swipe": "up",
        "text": "Cry harder, libtard.",
        "to": "BernadettaUnmatchedYou"
      }
    ]
  },
  "BernadettaUnmatchedYou": {
    "type": "result",
    "match": "Bernadetta",
    "text": [
      "Bernadetta unmatched you immediately.",
      "Honestly, this one's on you."
    ],
    "choices": [
      {
        "swipe": "any",
        "text": "Keep Swiping",
        "to": "EndOfTheLine"
      }
    ]
  },
  "EndOfTheLine": {
    "type": "ending",
    "match": null,
    "text": [
      "The Ratfish looks down at the phone that was supposed to assist in his search for love. It reads, \"You have reached the end of available matches. Try again tomorrow.\"",
      "A small pain hits the Ratfish's eyes before a few extra droplets of moisture hit the cement lining of the sewer it calls home. As the tears continue to fall fall from his eyes and dry on his gnarled fur, he curls up into a ball before going to sleep.",
      "He'll try again in the morning."
    ],
    "choices": [
      {
        "swipe": "any",
        "text": "RESTART",
        "to": "FirstMatch"
      }
    ]
  }
}, plates=[
  {
    "id": "ratfish_model_sheet",
    "scene": "(interface)",
    "after_paragraph": null,
    "shape": "wide",
    "size": [1200, 900]
  },
  {
    "id": "ui_logo",
    "scene": "(interface)",
    "after_paragraph": null,
    "shape": "wide",
    "size": [1200, 900]
  },
  {
    "id": "ui_match",
    "scene": "(interface)",
    "after_paragraph": null,
    "shape": "spot",
    "size": [1200, 1200]
  },
  {
    "id": "ui_unmatch",
    "scene": "(interface)",
    "after_paragraph": null,
    "shape": "spot",
    "size": [1200, 1200]
  },
  {
    "id": "ui_app_icon",
    "scene": "(interface)",
    "after_paragraph": null,
    "shape": "square",
    "size": [1200, 1200]
  },
  {
    "id": "intro_ratfish",
    "scene": "Intro",
    "after_paragraph": 1,
    "shape": "tall",
    "size": [900, 1200]
  },
  {
    "id": "intro_screaming",
    "scene": "Intro",
    "after_paragraph": 3,
    "shape": "wide",
    "size": [1200, 900]
  },
  {
    "id": "intro_crack",
    "scene": "Intro",
    "after_paragraph": 5,
    "shape": "wide",
    "size": [1200, 900]
  },
  {
    "id": "intro_phone",
    "scene": "Intro",
    "after_paragraph": 7,
    "shape": "tall",
    "size": [900, 1200]
  },
  {
    "id": "jessica_portrait",
    "scene": "FirstMatch",
    "after_paragraph": 0,
    "shape": "portrait",
    "size": [960, 1200]
  },
  {
    "id": "jessica_date_door",
    "scene": "JessicaDate",
    "after_paragraph": 3,
    "shape": "wide",
    "size": [1200, 900]
  },
  {
    "id": "jessica_date_church",
    "scene": "JessicaDate",
    "after_paragraph": 6,
    "shape": "wide",
    "size": [1200, 900]
  },
  {
    "id": "enid_portrait",
    "scene": "SecondMatch",
    "after_paragraph": 0,
    "shape": "portrait",
    "size": [960, 1200]
  },
  {
    "id": "enid_date_bridge",
    "scene": "EnidDate",
    "after_paragraph": 1,
    "shape": "wide",
    "size": [1200, 900]
  },
  {
    "id": "enid_date_friends",
    "scene": "EnidDate",
    "after_paragraph": 6,
    "shape": "wide",
    "size": [1200, 900]
  },
  {
    "id": "toaster_portrait",
    "scene": "ThirdMatch",
    "after_paragraph": 0,
    "shape": "portrait",
    "size": [960, 1200]
  },
  {
    "id": "toaster_like",
    "scene": "ToasterLIKE",
    "after_paragraph": 1,
    "shape": "wide",
    "size": [1200, 900]
  },
  {
    "id": "mikael_portrait",
    "scene": "FourthMatch",
    "after_paragraph": 0,
    "shape": "portrait",
    "size": [960, 1200]
  },
  {
    "id": "mikael_date_train",
    "scene": "MikaelDate",
    "after_paragraph": 1,
    "shape": "wide",
    "size": [1200, 900]
  },
  {
    "id": "mikael_date_end",
    "scene": "MikaelDate",
    "after_paragraph": 3,
    "shape": "wide",
    "size": [1200, 900]
  },
  {
    "id": "zarya_portrait",
    "scene": "FifthMatch",
    "after_paragraph": 0,
    "shape": "portrait",
    "size": [960, 1200]
  },
  {
    "id": "zarya_date_vent",
    "scene": "ZaryaDate",
    "after_paragraph": 2,
    "shape": "wide",
    "size": [1200, 900]
  },
  {
    "id": "zarya_date_dark",
    "scene": "ZaryaDate",
    "after_paragraph": 3,
    "shape": "wide",
    "size": [1200, 900]
  },
  {
    "id": "zarya_date_eyes",
    "scene": "ZaryaDate",
    "after_paragraph": 6,
    "shape": "tall",
    "size": [900, 1200]
  },
  {
    "id": "bernadetta_portrait",
    "scene": "SixthMatch",
    "after_paragraph": 0,
    "shape": "portrait",
    "size": [960, 1200]
  },
  {
    "id": "end_phone",
    "scene": "EndOfTheLine",
    "after_paragraph": 1,
    "shape": "wide",
    "size": [1200, 900]
  },
  {
    "id": "end_sleep",
    "scene": "EndOfTheLine",
    "after_paragraph": 2,
    "shape": "wide",
    "size": [1200, 900]
  },
  {
    "id": "intro_nobody",
    "scene": "Intro",
    "after_paragraph": 2,
    "shape": "wide",
    "size": [1200, 900]
  },
  {
    "id": "jessica_like",
    "scene": "JessicaLIKE",
    "after_paragraph": 1,
    "shape": "spot",
    "size": [1200, 1200]
  },
  {
    "id": "jessica_neg1",
    "scene": "JessicaNegative1",
    "after_paragraph": 1,
    "shape": "spot",
    "size": [1200, 1200]
  },
  {
    "id": "jessica_pos1",
    "scene": "JessicaPositive1",
    "after_paragraph": 1,
    "shape": "spot",
    "size": [1200, 1200]
  },
  {
    "id": "jessica_pos2",
    "scene": "JessicaPositive2",
    "after_paragraph": 1,
    "shape": "spot",
    "size": [1200, 1200]
  },
  {
    "id": "jessica_unmatched",
    "scene": "JessicaUnmatchedYou",
    "after_paragraph": 1,
    "shape": "spot",
    "size": [1200, 1200]
  },
  {
    "id": "enid_like",
    "scene": "EnidLIKE",
    "after_paragraph": 1,
    "shape": "spot",
    "size": [1200, 1200]
  },
  {
    "id": "enid_neg1",
    "scene": "EnidNegative1",
    "after_paragraph": 1,
    "shape": "spot",
    "size": [1200, 1200]
  },
  {
    "id": "enid_pos1",
    "scene": "EnidPositive1",
    "after_paragraph": 1,
    "shape": "spot",
    "size": [1200, 1200]
  },
  {
    "id": "enid_unmatched",
    "scene": "EnidUnmatchedYou",
    "after_paragraph": 1,
    "shape": "spot",
    "size": [1200, 1200]
  },
  {
    "id": "toaster_part2",
    "scene": "ToasterPart2",
    "after_paragraph": 1,
    "shape": "spot",
    "size": [1200, 1200]
  },
  {
    "id": "toaster_part3",
    "scene": "ToasterPart3",
    "after_paragraph": 1,
    "shape": "spot",
    "size": [1200, 1200]
  },
  {
    "id": "toaster_unmatched",
    "scene": "YouUnmatchedToaster",
    "after_paragraph": 1,
    "shape": "spot",
    "size": [1200, 1200]
  },
  {
    "id": "mikael_like",
    "scene": "MikaelLIKE",
    "after_paragraph": 1,
    "shape": "spot",
    "size": [1200, 1200]
  },
  {
    "id": "mikael_neg1",
    "scene": "MikaelNegative1",
    "after_paragraph": 1,
    "shape": "spot",
    "size": [1200, 1200]
  },
  {
    "id": "mikael_pos1",
    "scene": "MikaelPositive1",
    "after_paragraph": 1,
    "shape": "spot",
    "size": [1200, 1200]
  },
  {
    "id": "mikael_pos2",
    "scene": "MikaelPositive2",
    "after_paragraph": 1,
    "shape": "spot",
    "size": [1200, 1200]
  },
  {
    "id": "mikael_unmatch",
    "scene": "MikaelUnmatch",
    "after_paragraph": 1,
    "shape": "spot",
    "size": [1200, 1200]
  },
  {
    "id": "zarya_like",
    "scene": "ZaryaLIKE",
    "after_paragraph": 1,
    "shape": "spot",
    "size": [1200, 1200]
  },
  {
    "id": "zarya_pos1",
    "scene": "ZaryaPositive1",
    "after_paragraph": 1,
    "shape": "spot",
    "size": [1200, 1200]
  },
  {
    "id": "zarya_pos2",
    "scene": "ZaryaPositive2",
    "after_paragraph": 1,
    "shape": "spot",
    "size": [1200, 1200]
  },
  {
    "id": "zarya_confirm",
    "scene": "ZaryaConfirmation",
    "after_paragraph": 1,
    "shape": "spot",
    "size": [1200, 1200]
  },
  {
    "id": "zarya_neg1",
    "scene": "ZaryaNegative1",
    "after_paragraph": 1,
    "shape": "spot",
    "size": [1200, 1200]
  },
  {
    "id": "zarya_medium1",
    "scene": "ZaryaMedium1",
    "after_paragraph": 1,
    "shape": "wide",
    "size": [1200, 900]
  },
  {
    "id": "zarya_unmatched",
    "scene": "ZaryaUnmatchedYou",
    "after_paragraph": 1,
    "shape": "spot",
    "size": [1200, 1200]
  },
  {
    "id": "bernadetta_like",
    "scene": "BernadettaLIKE",
    "after_paragraph": 1,
    "shape": "spot",
    "size": [1200, 1200]
  },
  {
    "id": "bernadetta_unmatched",
    "scene": "BernadettaUnmatchedYou",
    "after_paragraph": 2,
    "shape": "spot",
    "size": [1200, 1200]
  },
  {
    "id": "ui_divider_1",
    "scene": "(interface)",
    "after_paragraph": null,
    "shape": "strip",
    "size": [1200, 200]
  },
  {
    "id": "ui_divider_2",
    "scene": "(interface)",
    "after_paragraph": null,
    "shape": "strip",
    "size": [1200, 200]
  },
  {
    "id": "ui_divider_3",
    "scene": "(interface)",
    "after_paragraph": null,
    "shape": "strip",
    "size": [1200, 200]
  }
]