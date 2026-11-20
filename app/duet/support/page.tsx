import type { Metadata } from "next";
import Markdown from "@/components/markdown";

export const metadata: Metadata = {
  title: "Duet Support",
  description:
    "Help and contact for Duet, the offline iPhone voice translator for two people sitting face to face.",
  alternates: {
    canonical: "/duet/support",
  },
};

const content = `
Duet turns your iPhone into an interpreter for two people sitting face to face. Lay the phone flat on the table between you: the bottom half faces you, the top half is turned around for the other person, and each of you speaks into your own microphone. It works with English, German, French, Spanish, Italian, Polish and Portuguese, in any pair.

## Getting started

- The first launch downloads about 372 MB of voice models. Use Wi-Fi.
- iOS then asks to download each translation language. Allow them so every pair works offline.
- Allow the microphone when asked. When Duet says it is ready, it works offline, including in airplane mode.
- Each person taps their own language the first time. Duet remembers the pair.

## Talking

- Tap the big microphone and speak. Duet stops listening after a short pause, or tap again to stop.
- The other half glows while the translation is on its way, then the phone says it out loud and shows it in large text.
- Under it, a small line shows what you said, so you can check you were heard correctly.
- One person talks at a time. The other microphone is off while someone speaks or the phone is talking.
- The keyboard button opens a keyboard inside your own half, so the person at the top can type the right way up.
- The clock button shows your history in your language. Options has New conversation, which clears it.

## If something goes wrong

- **"Sorry, I didn't catch that."** Speak a little closer to the phone, in a quieter spot, and start talking soon after tapping.
- **A language needs a download.** Tap Download while you have a connection. iOS keeps speech models for up to five languages per app, so a sixth language needs a connection the first time.
- **The microphone is off.** Turn it on in Settings, Duet, Microphone.
- **The first sentence is slow.** The first translation of a new language pair loads Apple's model and can take a few seconds. Older iPhones also take longer to start speaking.

## Credits

Voices by [Reverb-TTS](https://github.com/software-mansion-labs/Reverb-TTS) from Software Mansion, with weights under CC BY-NC 4.0. Built with Higgs Materials licensed from Boson AI USA, Inc. Built with Meta Llama 3. Speech recognition and translation by Apple, on device.

## Contact

Questions, bugs or ideas? Email [kustrablazej@gmail.com](mailto:kustrablazej@gmail.com). Mention your iPhone model, iOS version and the two languages if you can.

See also the [privacy policy](/duet/privacy).
`;

export default function DuetSupportPage() {
  return (
    <article className="mb-10">
      <h1 className="text-2xl font-bold mb-8 text-balance">Duet Support</h1>
      <div className="text-post leading-relaxed font-normal text-text-primary">
        <Markdown content={content} />
      </div>
    </article>
  );
}
