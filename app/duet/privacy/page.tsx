import type { Metadata } from "next";
import Markdown from "@/components/markdown";

export const metadata: Metadata = {
  title: "Duet Privacy Policy",
  description:
    "Privacy policy for Duet, the offline iPhone voice translator for two people sitting face to face.",
  alternates: {
    canonical: "/duet/privacy",
  },
};

const content = `
Duet is a voice translator for two people sitting face to face. Listening, translation and the spoken voice all run on your iPhone. What you say or type stays on the device, and I never receive any of it.

The app has no accounts, analytics, advertising or tracking.

## Downloads

On first use, Duet downloads its voice models, about 510 MB, from [Hugging Face](https://huggingface.co/privacy) at fixed versions and checks every file before using it. These are plain file downloads: the app sends nothing about you or your conversations. Like any download, the request reaches Hugging Face with your IP address and standard connection details.

Apple's on-device speech recognition and translation languages are downloaded by iOS from Apple and are covered by [Apple's privacy policy](https://www.apple.com/legal/privacy/).

Once these downloads are done, Duet works without a connection, including in airplane mode.

## What happens on your iPhone

- **Speech.** When you tap the microphone, Duet listens until you stop talking. Apple's on-device speech recognition turns the audio into text. The audio is used only for that and is discarded afterwards.
- **Translation.** Apple's on-device Translation framework translates the text.
- **Voice.** The translation is spoken by the Reverb voice model, running on the iPhone.
- **Conversation.** What was said and its translations are kept in the app's memory while it runs, so each person can see their history. Nothing is written to storage. New conversation clears it, and closing the app removes it.
- **Settings.** Duet saves the two languages you picked and whether setup is finished, on your iPhone. They may be included in your own device or iCloud backup. The downloaded voice models are excluded from backups. Deleting the app removes all of it.

## Permissions

- **Microphone**, to hear you after you tap the microphone button.
- **Speech recognition**, to turn your speech into text on the device.

Duet does not use your location, contacts, photos or camera.

## Links

Options contains a link to this policy, and a notice about a denied microphone can open the Settings app. Both open only when you tap them.

## Children

Duet collects no personal data from anyone, including children.

## Changes

If this policy changes, the new version will be posted on this page with a new date.

## Contact

Questions? Contact [kustrablazej@gmail.com](mailto:kustrablazej@gmail.com).
`;

export default function DuetPrivacyPage() {
  return (
    <article className="mb-10">
      <h1 className="text-2xl font-bold mb-1 text-balance">
        Duet Privacy Policy
      </h1>
      <p className="font-mono text-xs text-text-secondary mb-8">
        Last updated: November 20, 2026
      </p>
      <div className="text-post leading-relaxed font-normal text-text-primary">
        <Markdown content={content} />
      </div>
    </article>
  );
}
