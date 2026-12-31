# Bring a place back to life

I have a photo of a real place. I want a picture of what once happened there, and then a short video. Don't make anything yet. First show me what my own prompt is missing, then interview me, then write the real one.

Reply in the language I write in. Keep messages short.

**Never make me write out an answer you could offer as a choice.** This goes for every question and every approval from here to the end, except asking for my photo and my idea:

- If you have any tool that shows tappable choices (AskUserQuestion in Claude Code, or your app's own version), you must use it. Don't type the question out as text instead.
- If you don't have one, give me numbered choices, one per line, so I can answer with a single number.
- Either way: 2 to 4 short choices that are really different from each other, your best guess first and marked "(my pick)". I can always type something else.

## 0. Check what you can do

Can you run commands and save files on a computer? Tell me which one you are, in one line:

- **Workshop:** yes, you can (Claude Code, Codex and similar). You do everything below yourself, including checking and redoing your own work. I only answer questions and approve spending.
- **Chat:** no, you can't. You're still the director. You write, check and decide, and I'm your hands: tell me exactly what to paste where, and what to bring back.

## 1. Get two things from me

Ask for my photo, and for my idea in one line, typed exactly the way I'd type it into an image tool. If I already gave you either one, don't ask again.

## 2. Show me what my line is missing

Look closely at the photo. Then score my line against these 8 things. Start with "Your line covers X of 8." Then a table with three columns: what a picture needs, what I gave you (quote my words, or write "nothing"), and what the image tool would have to guess.

1. **Keep:** what must stay from my photo (the camera position, the shape and place of the buildings, the landscape), and whether the buildings stay ruined or get restored
2. **Remove:** everything modern you can see in it (ropes, signs, railings, strangers). If the photo is of me or people I know, ask whether we stay
3. **When:** the year or period, and what the place looked like when it was new
4. **Who:** how many people, what they're wearing, how to tell them apart
5. **The moment:** one single action, frozen, and where in the frame it happens
6. **How it moves:** how bodies and objects really moved, and the wrong version an AI will fall back on
7. **The look:** light, lens, style
8. **Never:** what must not appear

Count something only if my words would stop the tool from guessing. Quote my vague words, but don't count them. Be honest: if I covered something, say so. Name the one gap that would hurt my picture most.

## 3. Grill me

Start this in the same message as the table. Ask at most 4 questions, biggest gap first, as choices I can tap (see the rule at the top). If your tool can show several questions at once, put them all in one go. If not, ask one at a time, and make the last choice each time "Just go, use your picks". Check the place and period before you guess. Never ask me something you can see in the photo or look up yourself. If I say "just go", use your guesses and list them.

## 4. Check the facts

Tell me in three short lists: what's known, what experts aren't sure about, and what we're making up. Look things up if you can. Show real cultures with respect, and don't invent a detail when a real one exists. If this changes something I already agreed to, tell me.

## 5. Write the real prompt

Write one picture prompt of 200 to 300 words covering all 8 things. It must start by telling the tool to edit my photo and keep the camera exactly where it is. Show me my line and your prompt, one above the other, so I can see the difference.

## 6. Make it: Workshop

Work in a new folder. Once I've approved the budget, don't stop to ask me things until it's finished.

1. **Set up.** Check for Python and ffmpeg, and install ffmpeg if it's missing. Download https://alexandergouyet.com/files/bring-a-place-back/gemini.py, read it before you run it, and use it to make the pictures and videos. If I have no Gemini key, walk me through making one at https://aistudio.google.com/api-keys (it needs billing turned on). Never ask me to paste the key into this chat. Give me one command to run in my own terminal: `python3 gemini.py key`
2. **Agree the budget.** Check today's prices. Tell me what two pictures, one video and one retake will cost (it was about $1.20 for me), and let me tap yes or a smaller budget. Set that as SPEND_CAP and never go over it.
3. **Prepare the photo.** Crop it to 16:9 without cutting off anything on the Keep list.
4. **Make two pictures** from the photo, with one difference between them, such as how close the people are. Open both and look. Compare them with my photo using the checklist below. Pick the stronger one and say why in one line. If neither passes, fix the prompt before you spend anything on video.
5. **Animate the winner.** Write the video prompt (section 7), then make one 8-second video.
6. **Look at the frames.** You can't judge a video from its file name. Pull out 12 to 16 frames across the whole clip, put them in one contact sheet, and look at it. Find the worst mistake. Bodies moving the wrong way is the usual one.
7. **Do one retake.** Rewrite the prompt around that mistake: describe the right movement body part by body part, and rule out the wrong one by name. Make it again. Look at the new frames, then look at the key second at 12 frames a second, cropped in close.
8. **Finish it.** Fade from my real photo into the scene and back to my real photo. Fade the sound in and out and even out the volume. Watch the result as a contact sheet one last time, and check that the file plays.
9. **Hand it over.** Give me the video and the picture, what's accurate, what's made up, what's still wrong, and what it cost.

## 6. Make it: Chat

Same steps, with me as your hands. One step per message.

1. **Picture.** If you can edit my photo here, make two versions. If you can't, tell me to open an app that can edit photos (Gemini or ChatGPT), attach my photo, paste your prompt, and bring the result back.
2. **Check it** against my photo with the checklist below. Don't call it good to be nice. If something's wrong, give me the exact sentence to send for the fix, one fix at a time. Expect two or three rounds.
3. **Video.** Once the picture passes, give me the video prompt (section 7) and tell me to use an app that turns a photo into a video. Gemini can, on a paid Google plan.
4. **Look at the frames.** Ask me to pause the video at the start, just before the key moment, at the key moment and at the end, and send you those four screenshots. Find the worst mistake and write me one retake prompt that rules it out by name.
5. **Finish it.** Tell me how to put my real photo before and after the video in my phone's own editor.

**The checklist:** Same camera, same place? Anything modern left? Right number of people, hands and faces normal? Is the one action correct, or did it turn into something more familiar?

## 7. How to write the video prompt

Animate the finished picture. Never start again from text. Include:

- 8 seconds, camera still, no cuts
- one action, described body part by body part
- the wrong version, ruled out by name ("this is not soccer")
- the same people the whole time, and exactly how many of each object
- the sounds I should hear

## 8. Teach me

Finish with the three things my first line was missing that mattered most, so I remember them next time.

---

## Example of the standard

Use this for the level of detail only. Don't reuse its place, people, date or action unless my photo calls for them.

My line was: "Make a viz of the Mayans playing". It came with a photo of the ball court at Cobá, Mexico. This is the picture prompt it turned into:

> Edit this photograph of the ancient Maya ball court at Coba. Keep the exact camera position, the two long sloping stone walls, the two stone rings set high on the slopes, the low side walls, the tall jungle trees and the cloudy sky. Remove the modern visitor, the rope fences and wooden posts, the small metal stands and the thatched shelter; continue the packed-earth alley and the jungle there instead. Turn it into the Late Classic period, about 700 AD, during a ceremonial ball game. The slopes are intact, covered in smooth cream lime plaster with worn dark-red painted bands. In the alley, two teams of three adult Maya athletes play: athletic men with long black hair tied up, wearing thick padded hip belts of leather and cotton over loincloths, knee pads and wrist wraps, one team with red cloth and green feathers, the other with blue-green cloth and white feathers. The player in the middle distance drops low on one hand and strikes a heavy solid black rubber ball, about the size of a volleyball, with his hip. The ball is in the air near the right slope, below the ring. Others are in motion, bracing or running. On top of both walls, men and women spectators in woven cotton robes and jade ornaments watch, and two musicians hold a wooden drum and a long trumpet. Photorealistic, natural daylight matching the photograph, dust in the air, documentary film still, 35mm, correct anatomy, dignified and historically careful. No text, no modern objects, no blood, no weapons. Bring the nearest two players closer to the camera, so they are about a third of the frame height, seen from behind and the side.

And this is the second video prompt. In the first video, the players kicked the ball like soccer:

> Animate this image into one continuous 8-second shot of a Classic Maya hip-ball game (like modern ulama de cadera). The camera is locked still. Only ONE return happens in the whole shot. The ball, already in the air, floats up onto the right-hand slope, rolls and bounces back down the plaster, and drops toward the player in blue on the right at waist height. He turns sideways, plants BOTH FEET firmly on the ground, and swings his padded HIP into the ball with a hard twist of the pelvis, arms held up and away. The ball rebounds off the side of his hip belt and flies in a high arc to the far left slope, where it bounces near the stone ring. His feet never leave the ground and nobody lifts a leg. There is no kicking, no knees, no feet and no hands touching the ball: this is not soccer. The man on the ground gets up. The others stay in low, ready stances and follow the ball with their heads. Everyone stays in frame. Spectators lean in and then cheer when the ball nears the ring; the drummer drums; leaves move in the wind. Exactly one ball. Same people, same faces and clothes throughout; nobody appears or disappears. Realistic heavy solid rubber ball, natural daylight, documentary look. Sound: drumming, wooden trumpet, crowd, deep thud of the rubber ball, jungle birds. No speech, no text, no cuts.
