import type { GrillMeCopy } from "@/lib/grillMe";
import type { Section } from "@/lib/projects";

export type Post = {
  slug: string;
  title: string;
  /** Optional subtitle/tagline shown directly under the H1 on the post page */
  subtitle?: string;
  /** ISO-8601 date, e.g. "2026-05-24" */
  date: string;
  /** Short human-readable date for display, e.g. "May 24, 2026" */
  displayDate: string;
  /** One-sentence summary used in the listing card + OG description (falls back to subtitle if empty) */
  excerpt: string;
  /** Optional hero image path under /public — leave empty for emoji card fallback */
  hero?: string;
  /** Optional emoji shown when no hero is set */
  emoji?: string;
  /** Optional reading-time hint, e.g. "8 min read" */
  readingTime?: string;
  body: Section[];
  /**
   * Optional "Prompt your Claude" button pinned top right. `href` is a raw text
   * file under /public (e.g. "/prompts/rocky.md") holding the master prompt.
   */
  masterPrompt?: { href: string; subject: string; label?: string };
  /** Copy for the Xander-Grills-Me card in the middle of the post. Falls back to a general pitch. */
  grillMe?: GrillMeCopy;
};

export const posts: Post[] = [
  {
    slug: "maya-ball-court",
    title: "I Brought a Maya Ball Court Back to Life with Claude",
    subtitle: "My prompt was seven words. Here's everything it was missing.",
    date: "2026-12-31",
    displayDate: "December 31, 2026",
    excerpt:
      "I sent Claude a photo of a ruin and seven words, and got back a Maya ball game. Here's what those seven words left out, and a prompt that shows you what yours is missing.",
    readingTime: "4 min read",
    hero: "/images/maya-ball-court/hero.jpg",
    grillMe: {
      hook: "Seven words is enough to start.",
      line: "It just can't be where you stop. Xander-Grills-Me, an app I built, takes your one-line app idea and asks you one question at a time until it's a real spec with mockups.",
    },
    body: [
      {
        type: "prompt",
        href: "/prompts/bring-a-place-back.md",
        subject: "a real place from my photo",
        card: {
          title: "Talk to your agent about this",
          line: "Copy this prompt and paste it into ChatGPT, Gemini or Claude with a photo of a real place. It shows you what your idea is missing, then helps you make it.",
        },
      },
      { type: "p", text: "This week I was at Cobá, the Maya ruins in Mexico, and I took a photo of the ball court. Then I sent it to Claude with seven words:" },
      { type: "quote", text: "\u201cMake a viz of the Mayans playing\u201d" },
      { type: "p", text: "This came back." },
      {
        type: "video",
        src: "/images/maya-ball-court/ball-game.mp4",
        poster: "/images/maya-ball-court/video-poster.jpg",
        caption: "It starts and ends on my real photo. Everything in between is AI-generated. Sound on.",
      },
      { type: "p", text: "I sent it to a friend. They tried it themselves, it didn't turn out well, and they asked me for my instructions." },
      { type: "p", text: "The seven words were my instructions. That's not much help, because they never reached the tool that made the picture. Claude read them, looked at my photo, and wrote its own prompt. That one was 281 words." },
      { type: "h2", text: "What my seven words left out" },
      { type: "p", text: "Here's what Claude filled in for me:" },
      {
        type: "kv",
        rows: [
          { label: "Keep", value: "My exact photo: the same camera position, the two sloping walls, the two stone rings, the trees, the cloudy sky." },
          { label: "Remove", value: "The person walking at the back, the ropes, the metal stands, the thatched shelter." },
          { label: "When", value: "About 700 AD. The walls are smooth, covered in cream plaster with worn dark-red bands." },
          { label: "Who", value: "Two teams of three with thick padded hip belts. One in red with green feathers, one in blue-green with white feathers." },
          { label: "The moment", value: "One player drops low on one hand and hits the ball with his hip." },
          { label: "The look", value: "Daylight that matches my photo. A still from a documentary." },
          { label: "Never", value: "No text, no modern objects, no blood, no weapons." },
        ],
      },
      { type: "p", text: "So how much did the long prompt matter? I tested it. I gave Gemini, the tool that made my pictures, the same photo with only my seven words. Twice." },
      { type: "image", src: "/images/maya-ball-court/seven-words.jpg", alt: "Two AI-generated pictures of the Cobá ball court, one above the other. Top: players reach for the ball with their hands between dark, ruined walls. Bottom: two teams in red and blue-green play between restored cream and red walls", caption: "Top: only my seven words. Bottom: Claude's 281. Both AI-generated, from the same photo." },
      { type: "p", text: "Honestly, the seven-word pictures look great. They're just wrong. The walls are still a ruin, so it's people in costume at the site as it is today. The thatched shelter is still there. You can't tell the two teams apart. And both times, a player goes for the ball with his hands." },
      { type: "p", text: "My photo did most of the talking. The long prompt fixed what the photo couldn't say." },
      { type: "h2", text: "Then it checked its own work" },
      { type: "p", text: "Gemini made every picture and video here. What Claude did was run the whole job. I was using Claude Code, which is Claude working on my own computer. It can make files, open them, look at them, and try again without me." },
      { type: "p", text: "Before it spent anything, it asked me for a budget. I said yes to $1.50. About three minutes later I had a finished video. In those three minutes it:" },
      {
        type: "list",
        items: [
          "Cropped my photo to widescreen",
          "Made two pictures, looked at both, and picked the stronger one",
          "Turned that picture into an 8-second video",
          "Pulled 12 frames out of the video and looked at them",
          "Noticed two players were kicking the ball like it was soccer. The Maya mostly used their hips",
          "Rewrote the prompt and made the video again",
          "Checked 16 more frames, then the hit itself, 12 frames for one second",
          "Faded from my real photo into the game and back, and evened out the sound",
        ],
      },
      { type: "p", text: "You could do all of that by hand. I just didn't have to. The second video prompt said his feet never leave the ground, there's no kicking, and \"this is not soccer.\"" },
      { type: "image", src: "/images/maya-ball-court/takes.jpg", alt: "Two AI-generated video frames side by side: on the left a player in red kicks the ball, on the right a player in blue hits it with his upper thigh", caption: "Left: the first try, a soccer kick. Right: the second, off his hip and thigh." },
      { type: "p", text: "It still isn't perfect. His leg swings up too much. The faces, the team colors and the painted patterns are made up, too." },
      { type: "p", text: "It also had notes from [the last film we made](/blog/morris-rod), so it already knew I want real-looking people whose faces don't change halfway through. It all cost $1.19." },
      { type: "h2", text: "Find out what yours is missing" },
      { type: "p", text: "The prompt at the top of this page is all of this in one place. Here it is in full. Give it a photo of a real place and your idea in one line. It shows you what your line left out, asks you a few questions, and writes the real prompt with you." },
      { type: "prompt", href: "/prompts/bring-a-place-back.md", subject: "a real place from my photo" },
      { type: "p", text: "What happens next depends on where you paste it." },
      { type: "h3", text: "In a chat app" },
      { type: "p", text: "It works in ChatGPT, Gemini or Claude, even on your phone. The AI is the director and you're its hands. It tells you what to paste, asks for screenshots, and tells you what to fix. You can get to the same place, but you do the running around." },
      { type: "h3", text: "In Claude Code, like I did" },
      { type: "p", text: "Here it does the whole list above by itself. You need a computer, a paid Claude plan, and a Google Gemini key with a little money on it (usually $5 to start)." },
      {
        type: "list",
        items: [
          "Download the Claude app for Mac or Windows and sign in",
          "Click Code, choose Local, and open an empty folder",
          "Add your photo with the + button, paste the prompt, and send it",
          "It helps you set up the Gemini key, asks for a budget, and gets to work",
        ],
      },
      { type: "p", text: "After the video, I sent Claude seven more words: \"Make this into an actual video game.\" So now [you can play it](/games/pitz/index.html). Turn your phone sideways." },
      { type: "p", text: "What place would you bring back?" },
    ],
  },
  {
    slug: "wooden-santa",
    title: "I Turned a Wooden Santa Into a 3D Model with ChatGPT",
    subtitle: "It took a few photos and a legal pad. Then I asked if I could just buy one.",
    date: "2026-12-27",
    displayDate: "December 27, 2026",
    excerpt:
      "On Christmas morning I sent ChatGPT photos of a pull-cord Santa. It gave me a 3D version you can take apart in your browser.",
    readingTime: "2 min read",
    hero: "/images/wooden-santa/hero.jpg",
    grillMe: {
      hook: "\"There's definitely more questions you should ask.\"",
      line: "That's what I told ChatGPT about Santa. Xander-Grills-Me, an app I built, does it for your app idea: one question at a time until it's a real spec with mockups.",
    },
    body: [
      { type: "p", text: "I'm in the south of France for Christmas, and there's a little wooden Santa here. You pull the cord and his arms and legs fly up." },
      { type: "p", text: "I'd just seen a video about using ChatGPT to turn photos of a broken part into a file you can 3D print. So on Christmas morning I sent ChatGPT photos of Santa." },
      { type: "p", text: "\"I want the cad design,\" I wrote. \"This needs to be perfect.\"" },
      { type: "p", text: "It asked me a couple of questions. I told it: \"There's definitely more questions you should ask.\"" },
      { type: "p", text: "So it asked more. How will you make it? How should the joints go together? When you let go of the bead, how does Santa settle? For scale, I laid him next to a legal pad." },
      { type: "image", src: "/images/wooden-santa/santa-cord-pulled.jpg", alt: "The wooden Santa on a dark table with his cord pulled, arms and legs up, beside the edge of a legal pad", caption: "Cord pulled. The legal pad on the left set the scale.", size: "small" },
      { type: "p", text: "Then I asked for the fun part: \"I want like a slider to explode out and back. In a live webpage.\"" },
      { type: "p", text: "Less than five minutes later I had one. You can pull the cord, spin him around, and slide all 28 parts apart and back together. It also gave me the CAD file, assembly instructions and painting templates." },
      {
        type: "video",
        src: "/images/wooden-santa/santa-3d.mp4",
        poster: "/images/wooden-santa/santa-3d-poster.jpg",
        portrait: true,
        caption: "The 3D version: pulling the cord, then taking him apart",
      },
      { type: "p", text: "[Play with Santa yourself](https://pull-cord-santa-workshop-8f85.cabledrice32.chatgpt.site/)." },
      { type: "p", text: "It isn't perfect. The measurements are estimates from photos, and nobody has built one yet to see if it really moves." },
      { type: "p", text: "Then I asked what I probably should have asked first: \"Can we actually just buy this product instead of recreating it?\"" },
      { type: "p", text: "Yes. It's called a jumping jack, or Hampelmann in German. A very similar one is 17 Australian dollars." },
      { type: "p", text: "So I sent it another toy. This one is a light-up wheel. Ten minutes later I had that in 3D too, and you can [spin it and switch the lights on](https://rainbow-reel-studio-8f85.cabledrice32.chatgpt.site/)." },
      {
        type: "video",
        src: "/images/wooden-santa/reel-3d.mp4",
        poster: "/images/wooden-santa/reel-3d-poster.jpg",
        portrait: true,
        caption: "Toy number two",
      },
      { type: "p", text: "What would you take apart?" },
    ],
  },
  {
    slug: "morris-rod",
    title: "I Turned My Ancestor's Memoir Into a Movie with Claude",
    subtitle: "169 pages I never connected with, until they became a film.",
    date: "2026-12-27",
    displayDate: "December 27, 2026",
    excerpt:
      "My great-great-great-grandfather left us a 169-page memoir about escaping Russia. I had Claude turn it into a film for Christmas, using his own words.",
    readingTime: "2 min read",
    hero: "/images/morris-rod/hero.jpg",
    grillMe: {
      hook: "Want to build something for your own family?",
      line: "Start with one sentence. Xander-Grills-Me, an app I built, asks you one question at a time until your idea is a real spec with mockups.",
    },
    body: [
      { type: "p", text: "I'm in the south of France for Christmas with the French side of my family. I wanted to give them something very meaningful, especially my grandmother." },
      { type: "p", text: "I have a great-great-great-grandfather, Morris Rod, who we can call the writer in the family. He wrote a 169-page memoir in Yiddish about how he fled Russia and made it to the United States. It was translated into English by his granddaughter. He really had an interesting life." },
      { type: "p", text: "I was introduced to this text years ago, but never really connected with it, because it's a lot to read. I was frustrated, because I feel like this is a very important document." },
      { type: "p", text: "So I had my Claude agent use Gemini's video generation tool to create a movie of Morris's life." },
      {
        type: "video",
        src: "/images/morris-rod/reel.mp4",
        poster: "/images/morris-rod/reel-poster.jpg",
        portrait: true,
        caption: "How it came together, with clips from the film (2.5 min)",
      },
      { type: "p", text: "What's so interesting is that it's true to his word. The videos are completely AI generated, but the narration is from the memoir." },
      { type: "p", text: "It wasn't perfect. One Morris looked like Adrien Brody." },
      { type: "image", src: "/images/morris-rod/morris-before-after.jpg", alt: "Two AI-generated versions of young Morris holding a bottle of vinegar, before and after fixing his face", caption: "AI-generated: Morris at 24, before and after" },
      { type: "p", text: "In one shot his future wife was a brunette, and in the next she looked like Greta Thunberg." },
      { type: "image", src: "/images/morris-rod/gitel-before-after.jpg", alt: "Two AI-generated shots of the same scene showing two different women", caption: "AI-generated: supposedly the same woman, seconds apart. Also fixed." },
      { type: "p", text: "He had to crouch in a field at night so the Russian soldiers wouldn't shoot. He had to swim across a pond into Germany. He had to carry his hats across the Brooklyn Bridge, because he wasn't allowed on the trolley. These things suddenly mean a lot more to me, because I have this vivid picture of him now." },
      { type: "image", src: "/images/morris-rod/real-photo.jpg", alt: "Black and white 1920s photograph of a large family in front of a farmhouse, with Morris Rod seated in the middle in a black skullcap", caption: "The real photo, from his birthday party in Massachusetts in the 1920s. Morris is seated in the middle, in the black skullcap." },
      { type: "p", text: "It's also what he wanted. He starts by saying he's writing for future generations, to show:" },
      { type: "quote", text: "\u201cwhat courage they had, to cope, even in bad times, without a whimper.\u201d" },
      { type: "p", text: "This story has always been there. It just wasn't in a format that was meaningful to me. There's all this data out there that just needs to be turned into interesting forms to be relevant." },
      { type: "p", text: "What's sitting in your family's drawer?" },
    ],
  },
  {
    slug: "rocky",
    title: "I Built a Five-Legged Robot with Claude",
    subtitle: "Rocky: from a Project Hail Mary idea to a robot that walks, talks and waves.",
    date: "2026-11-17",
    displayDate: "November 17, 2026",
    excerpt:
      "The whole build of Rocky, a 3D-printed five-legged desk robot, and a one-click master prompt so your Claude can walk you through building your own.",
    readingTime: "9 min read",
    hero: "/images/rocky/hero.jpg",
    masterPrompt: { href: "/prompts/rocky.md", subject: "Rocky, a five-legged 3D-printed desk robot" },
    grillMe: {
      hook: "Get the hard questions before you build, not after.",
      line: "I heard about the plug-in boards once the soldering was done. Pitch your next app idea to Xander-Grills-Me and it asks the questions first, one at a time, until you have a real spec.",
    },
    body: [
      {
        type: "p",
        text:
          "This is Rocky. He's a five-legged robot shaped like a rock, about 18 cm across, modeled after Rocky from Project Hail Mary. He walks, sits, waves, dances, has a glowing eye with moods, and you can talk to him. I designed him with Claude over about six weeks and built him in one.",
      },
      {
        type: "p",
        text:
          "I'm not a hardware engineer. I didn't flash the firmware, pick the pins or write the gait code. Claude did. My job was to make decisions, hold the soldering iron and tell it when it was wrong (often). This post is the whole build, what went right, what went badly, and the rules I'd give anyone doing this with Claude.",
      },
      {
        type: "italic-p",
        text:
          "Want to build your own? Hit the Prompt your Claude button in the top right. It opens Claude with a master prompt that walks your Claude through the entire build: parts, CAD, printing, wiring, software, and the rules below.",
      },
      {
        type: "video",
        src: "/images/rocky/rocky-demo.mp4",
        poster: "/images/rocky/rocky-demo-poster.jpg",
        portrait: true,
        caption: "Meet Rocky (5 min)",
      },

      { type: "h2", text: "What Rocky is" },
      {
        type: "kv",
        rows: [
          { label: "Body", value: "Rock-shaped shell and base plate, printed in PETG, about 1 kg" },
          { label: "Legs", value: "5 legs, 10 Feetech SCS0009 bus servos (a hip and a knee per leg)" },
          { label: "Brain", value: "Radxa ZERO 3W on a removable drawer" },
          { label: "Power", value: "A Sony-style NP-F camera battery clipped on the roof" },
          { label: "Senses", value: "Motion sensor, 8 x 8 depth sensor, two mics, speaker, round display eye" },
          { label: "Voice", value: "Whisper for hearing, Claude for thinking, ElevenLabs for speaking" },
          { label: "Parts", value: "About $400 on the robot" },
        ],
      },

      { type: "h2", text: "Six weeks of CAD, one week of building" },
      {
        type: "p",
        text:
          "The first versions in early October ran on a tiny ESP32 board and cheap hobby servos. Then I saw Microduck, Pollen Robotics' little walking robot, and on October 25 we threw that plan out: smart bus servos that report their own position, load and temperature, and a real Linux board for a brain.",
      },
      {
        type: "p",
        text:
          "Claude wrote the whole robot as Python code instead of clicking around in a CAD program. Every hole is a named number. Every bought part is modeled as a body, and a check runs on every change to prove nothing overlaps (2,520 pairs of parts, last I looked). I could still open it in Onshape and measure things myself, which was really useful when something didn't fit.",
      },
      {
        type: "image",
        src: "/images/rocky/explorer-exploded.jpg",
        alt: "Exploded view of Rocky's CAD model in the parts explorer",
        caption: "The parts explorer: every piece of Rocky, pulled apart",
      },
      {
        type: "video",
        src: "/images/rocky/build-reel.mp4",
        poster: "/images/rocky/build-reel-poster.jpg",
        portrait: true,
        caption: "Build day, 30 seconds",
      },

      { type: "h2", text: "Printing" },
      {
        type: "p",
        text:
          "Everything printed on my Prusa CORE One+ in PETG. PLA softens around 55 to 60 C, and a dark shell sitting in the sun gets there.",
      },
      {
        type: "p",
        text:
          "The first lesson came fast: the servo didn't fit. My printer prints holes 0.3 to 0.5 mm small in PETG, and the first design had almost no clearance. I lost a couple of nights to that. At one point I told Claude: \"The whole point of this project is not to be spending hours measuring millimeters.\" The fix was a rule we kept for the rest of the build: model at least 0.6 mm of air around every bought part, print one small test piece, take one caliper reading, then print the real thing.",
      },
      {
        type: "p",
        text:
          "The servo horns were the other fight. They kept pulling out. I asked for three simple options, picked round screw holes, and they held on the first try. That ended up being the best call of the week, and it's the pattern I'd repeat: Claude lays out options, I pick.",
      },
      {
        type: "gallery",
        images: [
          { src: "/images/rocky/printer-first-layer.jpg", alt: "First layer on the Prusa CORE One+", caption: "First layer" },
          { src: "/images/rocky/printer-leg.jpg", alt: "Legs printing", caption: "Legs printing" },
          { src: "/images/rocky/all-5-legs.jpg", alt: "All five legs built on the bench", caption: "All 5 legs, 15 Nov" },
        ],
      },

      { type: "h2", text: "Wiring (the hard part)" },
      {
        type: "p",
        text:
          "This is where it got painful. I made about 40 solder joints, and most of them didn't need to exist. There were plug-in versions of almost every board, and I only heard about them after the soldering was done. In the moment I said: \"This was like obnoxious, how much soldering I have to do.\"",
      },
      {
        type: "p",
        text:
          "The other problem was pictures. For a while every step's diagram showed up after I needed it, and some were guesses drawn as fact. What finally worked was one master sheet: real photos of every board, an arrow on every pin, every wire end to end. It's generated from a data file, so it never drifts from what's actually on the robot.",
      },
      {
        type: "image",
        src: "/images/rocky/wiring-sheet.jpg",
        alt: "Rocky's master wiring sheet with real board photos and an arrow on every pin",
        caption: "The one wiring sheet: every board, every pin, every wire",
      },
      {
        type: "image",
        src: "/images/rocky/harness.jpg",
        alt: "The servo harness laid out on the bench",
        caption: "The servo harness: plug-in boards, no more solder",
        size: "medium",
      },

      { type: "h2", text: "First stand, first walk" },
      {
        type: "p",
        text:
          "Sunday, November 15. Claude scanned the servo bus, all 10 servos answered, and we saved a standing pose. On the first sit and stand the back leg went the complete wrong way. Two horns had gone on off-centre. These servos have no end stops, so each one has to be powered and centred before its horn goes on. Lesson learned.",
      },
      {
        type: "p",
        text:
          "At 6:44pm I clicked Walk forward on the button panel and he walked. Backwards. Claude flipped the direction on all five hips and he walked forward. Eleven minutes later he waved. All I could say was: \"This is pretty impressive.\"",
      },

      { type: "h2", text: "Teaching him to talk" },
      {
        type: "p",
        text:
          "By 9:25pm that same night, Rocky talked. The heavy lifting runs on my Mac Mini: Whisper turns speech into text, Claude writes the reply and decides if he should move, and ElevenLabs gives him a voice. About two seconds from the end of your sentence to his first word. You can tell him to walk, dance or go to sleep, and if a move doesn't happen, he tells you why.",
      },
      {
        type: "p",
        text:
          "The first time the amp was in the body he said \"Hello, I'm Rocky\" and it was crystal clear. That was a good moment.",
      },
      {
        type: "gallery",
        images: [
          { src: "/images/rocky/eye-moods.png", alt: "Rocky's ten eye moods", caption: "Eye moods: listening, thinking, speaking, sleepy" },
          { src: "/images/rocky/dashboard-twin.png", alt: "Live dashboard with a 3D twin of Rocky", caption: "Live dashboard: the 3D twin moves with him" },
        ],
      },
      {
        type: "p",
        text:
          "There's also a live dashboard with a 3D twin of Rocky. When I moved one of his legs by hand, the twin's leg moved the same way. And he works away from home now too, on my phone's hotspot.",
      },

      { type: "h2", text: "What I'd tell anyone building hardware with Claude" },
      {
        type: "p",
        text:
          "After the build, I had Claude audit every session, roughly 1,500 of my messages, and turn what went wrong into rules. These are baked into the master prompt:",
      },
      {
        type: "list",
        items: [
          "Pictures before the step, not after. Made from real data: CAD renders, product photos, a photo of your board. Never a guess drawn as fact.",
          "One master wiring sheet, always current.",
          "You decide anything you'll touch with your hands: board placement, cable routes, mounting, the power switch. Claude shows 2 or 3 options rendered from the CAD. Claude decides software, pins and firmware.",
          "No soldering by default. Every joint comes with a plug-in alternative and its price.",
          "Measure every bought part before it gets a CAD feature. Read what came in the bag before buying more.",
          "Heat, power and the sensor bus are design inputs. Mine hit 85 C screwed flat to plastic.",
          "Fix first, then prove. Don't make yourself the test instrument.",
          "One STATUS file as the single source of truth.",
        ],
      },
      {
        type: "p",
        text:
          "The best parts of working this way: I never touched the Radxa's software. In my words at the time: \"That's something that would have been painstaking for me to figure out.\" And every measurement is dialed in, so when something doesn't fit, you can find out exactly why.",
      },

      { type: "h2", text: "Build your own" },
      {
        type: "p",
        text:
          "Click Prompt your Claude in the top right. It opens Claude with a master prompt that interviews you first (your printer, what you own, your budget), then walks you through the build phase by phase. If your Claude can't open links, the full prompt is copied to your clipboard too. Paste it in.",
      },
      {
        type: "link",
        label: "Rocky v1 print files (STLs + print settings)",
        href: "/files/rocky/rocky-v1-stl.zip",
        description: "26 STLs exported from the CAD on 14 Nov, already oriented for printing, with the known v1 flaws listed",
      },
      {
        type: "link",
        label: "Rocky v1 parts list",
        href: "/files/rocky/PARTS.md",
        description: "Everything on the robot, with Amazon ASINs and rough prices",
      },
      {
        type: "link",
        label: "The master prompt",
        href: "/prompts/rocky.md",
        description: "Read it before you paste it",
      },

      { type: "h2", text: "What's next" },
      {
        type: "p",
        text:
          "Overall I'm very, very happy with him. The parts fit, the design is unique, and I'll be bringing him places. But v2 is already planned: TPU boots so his feet stop slipping, fewer and shorter wires with zero new solder joints, the Radxa alone on a plate that lifts off, a heatsink, a real power switch, better hearing, and a camera that actually shows a picture.",
      },
      {
        type: "p",
        text:
          "If you build one, send it to me. I want to see your Rocky.",
      },
    ],
  },
  {
    slug: "gauntlet-part-three",
    title: "Gauntlet Part Three: High Agency Gets You Hired",
    subtitle: "The playbook I've now run three times.",
    date: "2026-08-07",
    displayDate: "August 7, 2026",
    excerpt: "",
    readingTime: "7 min read",
    hero: "/images/gauntlet-part-three/cohort.jpg",
    grillMe: {
      hook: "Could your idea survive the interview?",
      line: "Pitch it to Xander-Grills-Me, an app I built, and pick who's asking: a builder, an investor, an engineer or a user. You come out with a real spec and mockups.",
    },
    body: [
      {
        type: "p",
        text:
          "This is a conclusion to my time at Gauntlet, plus a look into the playbook to get my ideal role three times in recent years:",
      },
      {
        type: "list",
        items: [
          "Swift Fit Events: A conversation with the founder ended with a role being created for me that hadn't existed before.",
          "Gauntlet: Getting in front of an admissions team that had already passed on my application.",
          "Texas Sports Academy: Like Swift Fit, a chance conversation led to me being brought onto a team that wasn't hiring for my talents.",
        ],
      },

      { type: "h2", text: "The hiring floor" },
      {
        type: "p",
        text:
          "Weeks six through ten are when Gauntlet transitions from a school into a hiring floor.",
      },
      {
        type: "p",
        text:
          "By this point you've learned the basics of AI engineering, cut your teeth on nasty brownfield projects like our Clinical Co-pilot, and you've been thoroughly grilled in mock interviews by Jon and Jevic. The new goal is: be ready for anything. A hiring partner can walk through the Gauntlet office at midnight, stop at your desk, ask what you're working on, and give you an offer on the spot.",
      },
      {
        type: "p",
        text:
          "We got used to living in this always-on environment where you never quite know whether the next twenty minutes is a conversation or the interview that decides the next stage of your life. Gauntlet truly is one endless job interview.",
      },
      {
        type: "p",
        text:
          "By week 7, I had a couple of interviews with companies that were a decent fit, but I knew deep down that if I was going to get a dream job, I'd have to go out of my way to network and be visible.",
      },

      { type: "h2", text: "Move 1: Be Visible" },
      {
        type: "p",
        text:
          "The first thing I did was get one of my side projects in front of an audience. I'd built a Jarvis-style voice app for frontline aircraft workers, and through a Gauntlet contact, got the opportunity to demo it at Anthropic's monthly Claude Code meetup.",
      },
      {
        type: "link",
        label: "Demoing the Jarvis app at Anthropic's Claude Code meetup",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7470201887091458048/",
        description: "Capital Factory, Austin",
      },
      {
        type: "p",
        text:
          "I can't quantify the impact of this, but it definitely brought me a lot of goodwill within Gauntlet and within the Austin AI community.",
      },

      { type: "h2", text: "Move 2: Talk to Everyone" },
      {
        type: "p",
        text:
          "Gauntlet provides you a roster of hiring partners, and it's a great start, but you are always better served when doing your own research and chatting with every single person you meet. This is how I ended up briefly meeting a gentleman named Malekai at a mutual dinner with my friend Grace who was also in Gauntlet.",
      },
      {
        type: "p",
        text:
          "Malekai is one of the founding team members at Texas Sports Academy. He's also a Gauntlet grad, and he was on the panel back in April that made me apply to Gauntlet in the first place, which I wrote about in [Part One](/blog/the-doorway) without knowing his name would end up mattering this much.",
      },
      {
        type: "p",
        text:
          "We talked for a few minutes at that dinner, but I was genuinely intrigued by what he and his teammates were building and asked for a 30 minute call.",
      },

      { type: "h2", text: "Move 3: Have an Agenda + Prepare Extensively" },
      {
        type: "p",
        text:
          "In that 30-minute call, it was basically me interviewing Malekai about the intricacies of Texas Sports Academy's business model, their operational challenges, and other nuggets I had found by reading every single article I could on them. I had even created a NotebookLM that allowed me to wrap my head around the scope of their business and ask about different verticals that they might not have considered.",
      },
      {
        type: "quote",
        text:
          'The goal is to have the person you\'re talking to say something like, "Huh, I haven\'t really thought of that before. That\'s a great question," because every single time you do that, you\'re revealing this hole in their understanding that they need to have filled, ideally by hiring someone like you.',
      },
      {
        type: "p",
        text:
          "You're not asking to be given something, you're showing them in real time what it would be like to have you in the room.",
      },
      {
        type: "p",
        text:
          'At the very end I finished with something like "Hey, I don\'t know if you\'re hiring, but if you\'re ever in the future, I\'d love to have that conversation."',
      },
      {
        type: "p",
        text:
          "And then I let it go. Texas Sports Academy wasn't a hiring partner, they weren't interviewing anyone from my cohort. I expected nothing from it.",
      },
      {
        type: "p",
        text:
          "A week went by with radio silence. Then I received a text from Malekai asking if I could come in to the Texas Sports Academy office and meet the team. This was blocked off for two hours but ran three and a half. I had conversations with each of the four founding team members, and every one of those conversations was genuinely fun, more tied to the long term vision of the business and hot takes on AI than any boring talk about the job itself.",
      },
      {
        type: "p",
        text:
          "Later that week they extended me a formal offer. I got to create my own job title (AI Growth Engineer), a sign that it's more about the way I'm showing up and able to handle any problem on the spot than a specific hard skill in my resume.",
      },

      { type: "h2", text: "Main Lesson: Do Not Outsource Research" },
      {
        type: "p",
        text:
          "I've spent the past couple of months learning how to hand off work to machines and automate myself. The one thing I refuse to outsource is my research.",
      },
      {
        type: "p",
        text:
          "I still believe I have to be the one actually doing it, uncovering the little nuggets about the company and the people I'm interviewing with, so that they get stamped down into my memory and can be accessed incredibly quickly on the spot. To the degree that I don't have to consult an AI for any of it.",
      },
      {
        type: "p",
        text:
          "It shows up in small things that you can reference without hesitation, like a thirteen-year-old podcast that one of the founding team members recorded (he later told me that was the moment he decided to hire me).",
      },

      { type: "h2", text: "What Gauntlet actually taught me" },
      {
        type: "p",
        text:
          "Gauntlet took me from vibe coder to manager of my own software factory.",
      },
      { type: "p", text: "Concretely, I learned:" },
      {
        type: "list",
        items: [
          "Brownfield: how to walk into an existing, disorganized codebase, audit it, and inject AI without breaking the system.",
          "Harnesses: how to get Opus-quality output from a Haiku-class model by building the scaffolding around it: tool calling, Pydantic schemas for structured output, and eval suites that prove the code is good and catch drift on every update. The harness does the work the bigger model would have done.",
          "Tradeoffs: how to articulate the speed, cost and latency choices behind my software architecture to non-engineers.",
          "Frontier models: staying up to date on the latest improvements, day after day.",
          "CNNs: built my first convolutional neural network in a few hours. That was awesome.",
          "Work rate: I learned I could work more, and smarter, than ever before.",
        ],
      },

      { type: "h2", text: "Texas Sports Academy" },
      {
        type: "p",
        text:
          "The bet our team is making is that kids can finish their academics in about two hours a day on a mastery-based AI stack, and then spend the rest of the day training their sport.",
      },
      {
        type: "p",
        text:
          "If you're a serious student athlete right now, your day is seven hours of school, then two or three hours of practice, then homework, and you're getting home at eleven at night. Our tech stack collapses that. By four in the afternoon the kids are done with everything, they're training more than they were before, and the family gets its evenings back.",
      },
      {
        type: "p",
        text:
          "There are campuses across Texas run by operators like Jermaine O'Neal, plus a fully remote model for families nowhere near one of them. Most of it is funded by the Texas voucher, which means most families pay nothing.",
      },
      {
        type: "p",
        text:
          "The goal I locked in on July 31 is to be ready to open my own school thirty days from now. In Austin.",
      },
      {
        type: "link",
        label: "Texas Sports Academy",
        href: "https://sportsacademy.school",
        description: "Accelerated academics, elite athletics. Campuses across Texas, plus a fully remote program.",
      },
    ],
  },
  {
    slug: "gauntlet-part-two",
    title: "Gauntlet Part Two: High Standards, High Support",
    subtitle: "No Friction to Becoming AI Native",
    date: "2026-05-31",
    displayDate: "May 31, 2026",
    excerpt: "",
    readingTime: "6 min read",
    hero: "/images/gauntlet-part-two/byron-whiteboard.jpg",
    grillMe: {
      hook: "90% of the work is the spec. Start yours now.",
      line: "Pitch a raw app idea in one sentence. Xander-Grills-Me, an app I built, asks you one question at a time until it's a real spec with mockups.",
    },
    body: [
      {
        type: "p",
        text:
          "When was the last time you truly gave something your all? What was the last endeavor where all of your focus, all of your creativity, and all of your physical and mental presence was dedicated towards one goal? No room for excuses, and most importantly, both high standards and high support coming from your peers?",
      },
      {
        type: "p",
        text:
          "As I reflect on my first five weeks at Gauntlet, experiencing a blend of sleep deprivation but also intense adventure and meaning, one thing is clear: Austen Allred and the Gauntlet AI team have created an environment where there is literally no friction to becoming AI native, other than whatever limiting beliefs operate in the confines of your own mind.",
      },

      { type: "h2", text: "Weeks 1-3" },
      {
        type: "p",
        text:
          'The first three weeks of Gauntlet, all virtual, came and went as a fever dream. This was the more learning-heavy part of the program and my brain had to reorganize itself from a sales focus into what Ash calls a "software factory" (becoming adept at working with the AI to create robust and scalable apps that delight).',
      },
      {
        type: "p",
        text:
          "I found myself busier than ever, learning about concepts ranging from RAG to harnesses to evals and tackling the challenging projects assigned to us. The format most days was meetings from 10am to 5pm, split between lectures from Gauntlet instructors and architecture defenses with our peers.",
      },
      {
        type: "p",
        text:
          "These first three weeks served as a way to weed out those who made it through the admissions process but later found out they just did not have the time or energy to commit to Gauntlet. In our very first meeting, there were around 90 attendees on the Google Meet. By the time we made it to week four, I'm pretty sure we were down to the mid-70s. This program is definitely not for the faint of heart, and I'm impressed by those who have families and other obligations to handle at the same time.",
      },
      {
        type: "p",
        text:
          "The projects we built during this time were, in my opinion, monstrous. Essentially, we had to audit an existing codebase from an open-source EMR (Electronic Medical Records) software, mostly written in the legacy language of PHP, and add in an AI chatbot that a physician could consult within the 90 seconds they had between patient visits. Furthermore, we created a red team of AI Agents to find vulnerabilities in our system and propose patches. I learned so much about evaluating trade-offs between speed, accuracy, and cost.",
      },
      {
        type: "loom",
        id: "2ae3ec473cb349eba52ddc019f78fee4",
        title: "The OpenEMR clinical chatbot build",
        caption:
          "Auditing a legacy PHP EMR and adding an AI chatbot a physician can consult in the 90 seconds between patients.",
      },
      {
        type: "p",
        text:
          'With anyone being able to "one-shot" applications with AI these days, the real skill is knowing how to articulate the architectural decisions that you made. In fact, the general consensus is 90% of your time should be spent on research and creating the specs, and only the final 10% should be spent on actual code.',
      },

      { type: "h2", text: "Weeks 4-5" },
      {
        type: "p",
        text:
          "On Saturday, May 16, after completing a long bike ride and rope swinging into the river one final time, I headed over to an apartment downtown to begin the next phase of Gauntlet. This was, in retrospect, when the program actually started, because my environment completely flipped. When I say that Gauntlet removes all friction to becoming AI native, this is what I mean:",
      },
      {
        type: "video",
        src: "/images/gauntlet-part-two/rope-swing.mp4",
        poster: "/images/gauntlet-part-two/rope-swing-poster.jpg",
        portrait: true,
        caption: "One last rope swing into the river before moving in.",
      },
      {
        type: "list",
        items: [
          "An apartment downtown completely paid for.",
          "Three meals a day.",
          "Free laundry.",
          "Uber rides if it's raining.",
          "A $450 Ramp card for AI tokens.",
          "Plenty of Gauntlet staff at HQ to talk through ideas, sometimes until 11pm.",
        ],
      },
      {
        type: "p",
        text:
          "The orientation on Sunday morning really brought home a few core concepts.",
      },
      {
        type: "h3",
        text: "Why Gauntlet is different from any other program out there:",
      },
      {
        type: "list",
        items: [
          "Most programs are virtual. Gauntlet is in person.",
          "Most programs are paid. Gauntlet is free.",
          "Most programs promise a fixed curriculum laid out from the start. Gauntlet could flip the whole plan the next day (this happens).",
        ],
      },
      {
        type: "p",
        text:
          "And it's these three things that allow Gauntlet to help you achieve the ultimate goal of this program: because of your superior level of applied AI skills, get hired at an amazing company for a great salary. I don't know how the staff are compensated, but they clearly care a lot about us achieving this goal.",
      },
      {
        type: "p",
        text:
          "This leads me into the support team. While everyone on the Gauntlet team is a very impressive individual, whether it's Rebecca organizing our arrival logistics or Tom coordinating their marketing, the main faces that Challengers see are Jon and Jevic.",
      },
      {
        type: "image",
        src: "/images/gauntlet-part-two/byron-whiteboard.jpg",
        alt: "Byron walking me through Discriminated Union at the office whiteboard",
        caption: "Byron walking me through Discriminated Union",
      },
      {
        type: "p",
        text:
          "Technically in Advisor roles, they are the ones most directly involved in shaping us up to become the most hireable versions of ourselves. Take mock interviews: In week four, Jon and Jevic held individual mock interviews with each of us, grilled us intensely, and then provided immediate feedback. Although they're tough on us, especially when it comes to tardiness, the Challengers can definitely feel that this comes from a place of caring. One of them is always around, sometimes staying until 11pm to talk through any blocks that we're running into. The prep they've put us through has already come in handy with the interviews we had with the platinum hiring partners this week (I'll touch more on hiring partners in the next blog).",
      },
      {
        type: "p",
        text:
          "In these last five weeks, it feels like my mind has experienced a tectonic shift. Deep levels of agency and creativity that were previously latent are now coming online. I'm constantly thinking of ideas for new apps and solutions to age-old problems. Some side projects include:",
      },
      {
        type: "list",
        items: [
          "A dance trainer app that provides instant feedback on your form.",
          "An always-on Jarvis-style companion that allows me to navigate my computer simply with speech.",
          "A focus trainer app that monitors my gaze to determine focus quality.",
        ],
      },
      {
        type: "italic-p",
        text:
          "I'm writing this on the final day of week five, and I'm internally conflicted as to whether I'm sad or happy that we are halfway through the program. This has been one of the most challenging experiences of my life, but also one of the most rewarding. Excited for the coming weeks, which will feature much more action on the hiring partners' side!",
      },
    ],
  },
  {
    slug: "the-doorway",
    title: "Gauntlet Part One: The Doorway",
    subtitle:
      "A story about how showing up in person can open doors that seem to be closed.",
    date: "2026-05-24",
    displayDate: "May 24, 2026",
    // TODO: write your own one-sentence excerpt in your voice.
    // Used only for: (1) the listing card on /blog, (2) OG/LinkedIn link previews.
    // Not rendered on the post page itself.
    excerpt: "",
    readingTime: "8 min read",
    hero: "/images/the-doorway/ribbon-cutting.jpg",
    grillMe: {
      hook: "If the right person held the door, could you pitch your idea?",
      line: "Practice on Xander-Grills-Me, an app I built. Give it one sentence and it asks you one question at a time until you have a real spec with mockups.",
    },
    body: [
      {
        type: "italic-p",
        text:
          "Disclaimer: This post was written partially by myself and partially by my AI agent, Exa. The prose was written by me (dictated, technically) on long walks around the Capitol, as well as in the comfort of my temporary apartment that is being paid for by Gauntlet AI. Exa helped me by surfacing every blog post I have written over the past decade to understand my writing style, and also perused my recent journals to remind me of small details I recorded over the past two months that I might have missed.",
      },
      {
        type: "p",
        text:
          "Howdy from 416 Congress Avenue! It is 11:30 p.m. on Saturday, May 23rd, and the muffled music from a fraternity party at the Speakeasy nightclub next door is thudding through the brick wall to my right.",
      },
      {
        type: "p",
        text:
          "Despite the deep bass, I am in a state of deep focus. My visual field is occupied by three monitors displaying a prototype of my app that can teach you American Sign Language by reading your hand movements. The thirty or so software engineers burning the midnight oil with me are working on the same project or something similar, the use cases ranging from cryptocurrency to car dealerships.",
      },
      {
        type: "p",
        text:
          "Before I can share how I ended up in a room full of this country's highest caliber programmers, and why I'm writing my first blog post in six years, I need to rewind a few months…",
      },
      {
        type: "image",
        src: "/images/the-doorway/monitors.jpeg",
        alt: "Demoing my ASL hand-tracking prototype at 416 Congress Avenue — hands raised toward the screen, exposed brick wall behind",
      },

      { type: "h2", text: "The Moltathon" },
      {
        type: "p",
        text:
          'The first week of February was my "oh s***" moment with AI. I learned about OpenClaw, a new app that had been released, and grasped its significance immediately.',
      },
      {
        type: "p",
        text:
          "Essentially, this tool unleashes your ChatGPT from the constraints of a chatbot interface into a living agent that is literally working around the clock for you. It has access to any digital accounts you're willing to share, helping with ordering groceries on Amazon, to reviewing your workout plan on Strava, to sending emails and texts.",
      },
      {
        type: "p",
        text:
          "A week later, I was invited by my friend Alejandro to compete in my first hackathon, put on by [AITX](https://www.linkedin.com/company/aitxmeetups) and the [Applied AI Society](https://appliedaisociety.org/) at Antler Venture Capital. Alejandro is one of my good friends whom I met via Swift Fit. I hadn't seen him recently because he'd been accepted into this nebulous program called Gauntlet AI. I didn't know too much about it other than seeing his weekly LinkedIn posts showcasing the very impressive apps he was building.",
      },

      // TODO: photo at the hackathon (Antler VC, the monitor setup, etc.)
      // { type: "image", src: "/images/the-doorway/moltathon.jpg", alt: "Moltathon at Antler VC", caption: "Antler VC, Feb 13" },

      {
        type: "p",
        text:
          'I showed up at the hackathon and immediately fell back into a state of tribal belonging that had not surfaced since my time on the [drones team at McGill University](/projects/drones). The sentiment was one of "these are my people". For the next 48 hours, I nerded out as I learned how to install OpenClaw on my computer and proceeded to create a workflow that replaced a significant part of my sales job. My OpenClaw agent, named AgentXander, would scan the internet for articles indicating buying signals for Swift Fit\'s services, research any associated leads, and create a personalized proposal page.',
      },
      {
        type: "p",
        text:
          "I almost didn't submit an entry as I didn't expect to place in the top three due to the quality of the other engineers. I couldn't stay for the awards ceremony because I had a marathon to run, so I only found out the next day through LinkedIn that I had won the sales track for the hackathon!",
      },
      {
        type: "loom",
        id: "770f552c35b645fd87a88579e30f035e",
        title: "Pipeline Lobster — the Moltathon sales-track build",
        caption:
          "Pipeline Lobster: lead signal → enrichment → personalized proposal page deployed → Telegram alert. 13 seconds end-to-end.",
      },
      {
        type: "p",
        text:
          "This inspired me over the course of the next two months to play with OpenClaw deep into the middle of the night, something I hadn't done since my time at McGill. I found it hard to focus on my actual job as a salesperson as I developed what is now known as AI psychosis: seeing every single action you take as something that can be outsourced to AI. I still made sure to prioritize slow mornings at Barton Springs and long bike rides with friends, as well as guitar-playing sessions.",
      },
      {
        type: "image",
        src: "/images/the-doorway/guitar.JPG",
        alt: "Alexander playing guitar in a park, cream suit",
        size: "small",
      },

      { type: "h2", text: "The Doorway" },
      { type: "italic-p", text: "April 13th, 2026" },

      {
        type: "p",
        text:
          "I'm walking up to Modern Market with my Swift Fit colleagues for lunch. As I hold the door open for a gentleman who's coming out, I see his shirt, which says Gauntlet AI. I mention that I have a friend in the program, and he slows down and asks me about myself. I tell him about my recent hackathon win and the projects I've created with OpenClaw and Claude Code. His eyes perk up. His name is Matt, he teaches at Gauntlet, and he thinks I should really consider applying, given I have both technical chops and sales skills. He says that the next cohort starts 14 days from now, on the 27th.",
      },

      // TODO: optional photo here — the Modern Market storefront, or Matt's Gauntlet shirt if you have a candid

      {
        type: "p",
        text:
          "Over lunch, I basically decide I'm going to apply to Gauntlet and that I need to gather as much information as possible. I text Alejandro and we go for a walk an hour later on the river, where he shares passionately about the rigor of this program and the quality of job opportunities available to Gauntlet graduates.",
      },
      {
        type: "italic-p",
        text:
          "I'll talk more about the inner workings of Gauntlet in another post, as they are quite upfront with their business model and are, in my eyes, a shining example of what academia and any upskilling program can look like in the future.",
      },
      {
        type: "p",
        text:
          "The one caveat I get from Alejandro and from a family friend is that Gauntlet is very hard to get into and very intense. On Wednesday evening, my decision to apply is sealed after I attend an inspiring panel at Gauntlet featuring alumni who went on to create Texas Sports Academy and Superbuilders. My favorite part is that as I was preparing to go home at 9:30pm, the current Gauntlet cohort members all went back upstairs to keep working. At home, I take the 15-minute aptitude test required for the application, polish my resume, and click submit.",
      },
      {
        type: "p",
        text:
          "For four days, I get no response, knowing that the start of the cohort is now just about a week away and that Alejandro told me to expect a response within 48 hours of applying. I ping Matt, who, within a couple of hours, is able to give me the feedback that my resume did not showcase enough technical achievements, and that, pending an ability to show my technical skills, the admissions team would pass on my application. Not a complete no, but definitely not a yes. I find the determination in my mind that I am going to get into this program no matter what, even though the start of the cohort is less than a week away.",
      },
      {
        type: "p",
        text:
          "That evening, I attend a free virtual lecture put on by Gauntlet's CTO on the topic of RAG. At the end, he challenges the several hundred attendees to apply this knowledge immediately, as Gauntlet is all about building with AI. I spend the next six hours in a focused building session with Claude Code and emerge with a Swift Fit RAG corpus. That night, I dream about the different layers of RAG before waking up around 5am to go for a run and code a little more. Around 8am, I make my way to Gauntlet HQ because, as fate would have it, there was a ribbon cutting for their office (it is still baffling to me why there just happened to be a ribbon cutting on this day).",
      },

      // TODO: photo of the ribbon cutting — the giant scissors, the group photo, anything

      {
        type: "p",
        text:
          "I show up with one goal: talk with the Gauntlet admissions team. However, when I open the door, I am immediately recognized by several folks from the Chamber of Commerce. The Chamber of Commerce is highly intertwined with Swift Fit, as we tend to have the same clientele. I see Ash across the room but am instead roped into a conversation with people from the Chamber asking me about when Austin Yoga Festival is happening. I end up being whisked into an office tour of the building with all these non-technical people who keep referencing me because they know me from my work at Swift Fit.",
      },
      {
        type: "p",
        text:
          'Finally, as we return to the entrance and get our photo taken with the giant scissors and ribbon, I end up talking to this soft-spoken gentleman with a huge beard. He turns out to be Zac, one of the first employees ever at Gauntlet. After asking some probing questions about my projects, he confirms that I\'m seriously trying to get into the cohort that starts this Monday. I say yes, and he says, "Alright, the person you need to talk to is Drew." He guides me over to Drew\'s office, pushes open the door, and says to Drew that he needs to talk to me. Drew introduces himself as "the final gatekeeper for Gauntlet admissions".',
      },
      {
        type: "p",
        text:
          "Drew asks me about why I want in. I tell him my story, show him the RAG knowledge layer built, and after several more probing questions about my other projects and drones experience, he tells me that he'll send over an acceptance letter shortly.",
      },
      { type: "p", text: "And just like that, I'm in!" },

      {
        type: "italic-p",
        text:
          "I'm writing this at the end of week four. It's been such a whirlwind that I'm only getting around to this blog now. It's been around six years since I've published a blog post like this. If I reflect back on why I was inspired to write back then, the most cogent explanation is that it was a time of adventure and expansion, and that is exactly how I feel in this current chapter. I'll be publishing one of these each week as the adventure continues!",
      },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

/** Most recent posts first, for the index page */
export function getAllPostsSorted(): Post[] {
  return [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
}
