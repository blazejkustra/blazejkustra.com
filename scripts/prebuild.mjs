import { mkdir, readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

async function writeKnownSlugs() {
  const files = await readdir("content/posts");
  const posts = files
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""));
  await writeFile("worker/slugs.json", JSON.stringify(["home", ...posts]));
}

async function writeVideoSizes() {
  const files = await readdir("public", { recursive: true });
  const videos = files.filter((file) => file.endsWith(".mp4"));
  const sizes = await Promise.all(
    videos.map(async (file) => {
      const { size } = await stat(path.join("public", file));
      return [`/${file}`, size];
    }),
  );
  await writeFile(
    "worker/video-sizes.json",
    JSON.stringify(Object.fromEntries(sizes)),
  );
}

async function resizeImage(src, width) {
  const output = path.join("public/optimized", `${src}-${width}.webp`);
  await mkdir(path.dirname(output), { recursive: true });
  await sharp(path.join("public", src))
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 75 })
    .toFile(output);
}

async function resizeImages() {
  const { deviceSizes, imageSizes } = JSON.parse(
    await readFile("lib/image-widths.json", "utf-8"),
  );
  const projectFiles = await readdir("public/projects");
  const projectImages = projectFiles
    .filter((file) => /\.(png|jpe?g|webp)$/.test(file))
    .map((file) => `projects/${file}`);

  await Promise.all([
    ...imageSizes.map((width) => resizeImage("images/avatar.jpg", width)),
    ...projectImages.flatMap((src) =>
      deviceSizes.map((width) => resizeImage(src, width)),
    ),
  ]);
}

await Promise.all([writeKnownSlugs(), writeVideoSizes(), resizeImages()]);
