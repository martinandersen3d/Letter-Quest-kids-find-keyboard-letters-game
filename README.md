# Letter Quest 🎯

An interactive educational game designed to help children learn letters and numbers through keyboard practice. Features audio feedback, progress tracking, and a reward system to keep learners engaged and motivated.

![Letter Quest Screenshot](./Documentation/screenshot.png)

## Features

✨ **Comprehensive Character Set**
- All English alphabet letters (A-Z)
- Norwegian special characters (Æ, Ø, Å)
- Numbers (0-9)

🎨 **Visual Feedback**
- Color-coded characters (vowels, consonants, numbers)
- Success and error animations
- Progress bar with visual indicators
- Sticker rewards for every 5 correct answers in a row

🔊 **Audio Support**
- Individual audio files for each character
- Error sound effects using Web Audio API
- Positive reinforcement sounds

📊 **Progress Tracking**
- Success count vs. total attempts
- Streak counter for consecutive correct answers
- Visual progress bar
- Collectible sticker rewards (⭐ 🎉 🏆 🎨 🌈 🦄 🎪 🎯)

⚙️ **Flexible Learning**
- Toggle between uppercase and lowercase modes
- Random character selection
- Adaptive difficulty through variety

## How to Use

1. **Open the Game**
   - Simply open `index.html` in a web browser

2. **Play the Game**
   - A letter or number will be displayed on screen
   - Press the corresponding key on your keyboard
   - Get instant feedback with visual and audio cues

3. **Toggle Case**
   - Click the "Switch to Lowercase/Uppercase" button to change between modes

4. **Earn Rewards**
   - Complete 5 correct answers in a row to earn a sticker
   - Watch your progress bar fill up with each success

## Ordmagneter

Open [word-magnets.html](word-magnets.html) directly in a browser, or choose
**ordmagneter** on the home page. No server or installation is needed.

- Each round randomly selects six different predefined sentences from a collection
  of 60 short, funny animal sentences. Their words are shuffled into 30 separate
  lowercase Danish word tiles on a light-gray board.
- Repeated words are kept as separate tiles, so all six source sentences can be
  rebuilt. You can also mix the words into your own stories; there is no answer checking.
- Drag white word tiles with a mouse or finger to compose sentences freely.
- Drop a word within 40 pixels of the horizontal sentence line in the middle of
  the board to snap it into the sentence. Words sit side by side without overlap;
  drop between words to insert, or drag a word away to remove it from the line.
  Long sentences scroll horizontally along the line.
- Each predefined sentence has five words, mostly at most six letters long.
  The word collection supplies word classes and matching emojis, not extra random words.
- Matching emojis appear before animals, foods, objects, and some actions.
  They are decorative; the Danish word and its word classes remain the accessible label.
- Press a word to hear its Danish recording from `audio-ordmagnet/<word>.mp3`.
  Mouse, touch, and keyboard Space are supported, including words on the sentence line.
  Playback errors are displayed below the board. New rounds stop the current recording.
- The play button to the right of the sentence line plays every word on the line
  in left-to-right order, including repeats. It is disabled when the line is empty.
  The word being spoken is highlighted and scrolled into view along the line.
  Highlighting follows each individual tile, including repeated words, and clears
  when playback finishes, stops, or fails.
  During playback it becomes a stop button. Editing the sentence, pressing a single
  word, or starting a new round cancels the sequence.
- Use **30 nye ord** for a fresh round (replaces the current arrangement).
- Keyboard: Tab to a word, then move it with arrow keys; Shift moves it further.
  Enter adds a word to the line or removes it. Left/Right reorder words on the line.

Validate the vocabulary and round selection with `node --test word-magnets.test.js`.

### Generate word recordings

From the repository root, run:

```powershell
python .\Python\create-ordmagnet-audio-files.py
```

The script reads the unique words directly from the predefined sentences using Node.js,
then uses `gTTS` with Danish, slow speech, as in the existing Python examples.
Install `gTTS` with `python -m pip install gTTS` if it is missing.
Generation requires internet access and sends the words to Google's speech service.
Output goes to `audio-ordmagnet` regardless of the working directory; existing nonempty
files are skipped, and interrupted runs can be restarted. gTTS produces MP3 audio,
so these files use `.mp3`, not the `.ogg` extension used in the older examples.
Playback uses the saved files and needs no speech service at runtime.

## Technologies Used

- **HTML5** - Structure and layout
- **CSS3** - Styling and animations
- **JavaScript (ES6+)** - Game logic and interactivity
- **Web Audio API** - Error sound generation
- **HTML5 Audio** - Character pronunciation playback

## File Structure

```
Letter-Quest/
├── index.html      # Main HTML file
├── style.css       # Styling and animations
├── game.js         # Game logic and functionality
├── screenshot.png  # Game screenshot
└── README.md       # This file
```

## Browser Compatibility

Works best in modern browsers with support for:
- ES6 JavaScript
- Web Audio API
- HTML5 Audio elements
- CSS3 animations

## Future Enhancements

- [ ] Add difficulty levels
- [ ] Include word formation challenges
- [ ] Save progress locally
- [ ] Add more language support
- [ ] Mobile-friendly touch interface

## License

This project is open source and available for educational purposes.

---

Made with ❤️ for young learners
