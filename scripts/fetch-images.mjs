import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import https from 'https';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

// Load env variables manually from .env.local
const envPath = path.join(rootDir, '.env.local');
let PEXELS_API_KEY = process.env.PEXELS_API_KEY;
let PIXABAY_API_KEY = process.env.PIXABAY_API_KEY;

if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  envContent.split('\n').forEach(line => {
    const parts = line.split('=');
    if (parts.length >= 2) {
      const key = parts[0].trim();
      const val = parts.slice(1).join('=').trim();
      if (key === 'PEXELS_API_KEY') PEXELS_API_KEY = val;
      if (key === 'PIXABAY_API_KEY') PIXABAY_API_KEY = val;
    }
  });
}

console.log('API Keys Loaded:');
console.log('PEXELS_API_KEY:', PEXELS_API_KEY ? 'Present (length: ' + PEXELS_API_KEY.length + ')' : 'Missing');
console.log('PIXABAY_API_KEY:', PIXABAY_API_KEY ? 'Present (length: ' + PIXABAY_API_KEY.length + ')' : 'Missing');

const slots = [
  { slug: "hero-restaurant",      query: "moody upscale restaurant interior blue ambient light", orientation: "landscape", fallbackQuery: "upscale restaurant dining room" },
  { slug: "old-way-chaos",        query: "busy crowded restaurant paper menus chaos",             orientation: "portrait",  fallbackQuery: "busy restaurant waiters" },
  { slug: "new-way-calm",         query: "calm modern restaurant table phone ordering",            orientation: "portrait",  fallbackQuery: "restaurant table smartphone ordering" },
  { slug: "about-dubai-skyline",  query: "Dubai skyline night skyscrapers",                        orientation: "landscape", fallbackQuery: "dubai skyscrapers" },
  { slug: "feature-qr-scan",      query: "hand scanning QR code phone restaurant table",           orientation: "portrait",  fallbackQuery: "scan qr code restaurant" },
  { slug: "testimonial-owner-1",  query: "restaurant owner portrait middle eastern man smiling",   orientation: "portrait",  fallbackQuery: "smiling man portrait professional" },
  { slug: "testimonial-owner-2",  query: "cafe owner portrait woman professional",                 orientation: "portrait",  fallbackQuery: "smiling woman portrait professional" },
  { slug: "testimonial-owner-3",  query: "restaurant manager portrait turkish",                    orientation: "portrait",  fallbackQuery: "smiling manager portrait" },
  { slug: "dish-burrata",         query: "burrata appetizer plated dark background",                orientation: "square",    fallbackQuery: "burrata salad plate" },
  { slug: "dish-lamb-kofta",      query: "lamb kofta plated restaurant dish overhead",              orientation: "square",    fallbackQuery: "lamb kofta plate" },
  { slug: "team-headshot-1",      query: "professional headshot south asian man office",            orientation: "portrait",  fallbackQuery: "man business portrait" },
  { slug: "team-headshot-2",      query: "professional headshot woman office natural light",        orientation: "portrait",  fallbackQuery: "woman business portrait" },
];

const imagesDir = path.join(rootDir, 'public', 'images');
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

const libDir = path.join(rootDir, 'lib');
if (!fs.existsSync(libDir)) {
  fs.mkdirSync(libDir, { recursive: true });
}

function fetchJson(url, headers = {}) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers }, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(new Error(`Failed to parse JSON response: ${e.message}. Response: ${data.slice(0, 100)}`));
        }
      });
    }).on('error', (err) => reject(err));
  });
}

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (res) => {
      if (res.statusCode !== 200) {
        reject(new Error(`Failed to download file, status code: ${res.statusCode}`));
        return;
      }
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

async function getPhotoUrl(slot) {
  let photoUrl = null;
  let altText = `PayOn - ${slot.slug}`;
  let credit = 'Pexels / Pixabay';

  // 1. Try Pexels first
  if (PEXELS_API_KEY) {
    try {
      console.log(`[Pexels] Searching for: "${slot.query}"`);
      const pexelsUrl = `https://api.pexels.com/v1/search?query=${encodeURIComponent(slot.query)}&orientation=${slot.orientation}&per_page=3`;
      const data = await fetchJson(pexelsUrl, { 'Authorization': PEXELS_API_KEY });
      if (data.photos && data.photos.length > 0) {
        const photo = data.photos[0];
        photoUrl = photo.src.large || photo.src.medium || photo.src.original;
        altText = photo.alt || `PayOn visual for ${slot.slug}`;
        credit = `Pexels / ${photo.photographer}`;
        console.log(`[Pexels] Found match for "${slot.slug}"!`);
      } else {
        console.log(`[Pexels] No results for "${slot.query}". Trying fallback query...`);
        const fallbackUrl = `https://api.pexels.com/v1/search?query=${encodeURIComponent(slot.fallbackQuery)}&orientation=${slot.orientation}&per_page=3`;
        const fallbackData = await fetchJson(fallbackUrl, { 'Authorization': PEXELS_API_KEY });
        if (fallbackData.photos && fallbackData.photos.length > 0) {
          const photo = fallbackData.photos[0];
          photoUrl = photo.src.large || photo.src.medium || photo.src.original;
          altText = photo.alt || `PayOn visual for ${slot.slug}`;
          credit = `Pexels / ${photo.photographer}`;
          console.log(`[Pexels] Found match using fallback for "${slot.slug}"!`);
        }
      }
    } catch (error) {
      console.error(`[Pexels] Error searching for "${slot.slug}": ${error.message}`);
    }
  }

  // 2. Try Pixabay if Pexels failed or key missing
  if (!photoUrl && PIXABAY_API_KEY) {
    try {
      console.log(`[Pixabay] Searching for: "${slot.query}"`);
      const pixabayUrl = `https://pixabay.com/api/?key=${PIXABAY_API_KEY}&q=${encodeURIComponent(slot.query)}&image_type=photo&per_page=3`;
      const data = await fetchJson(pixabayUrl);
      if (data.hits && data.hits.length > 0) {
        const hit = data.hits[0];
        photoUrl = hit.webformatURL || hit.largeImageURL;
        altText = hit.tags || `PayOn visual for ${slot.slug}`;
        credit = `Pixabay / ${hit.user}`;
        console.log(`[Pixabay] Found match for "${slot.slug}"!`);
      } else {
        console.log(`[Pixabay] No results for "${slot.query}". Trying fallback query...`);
        const fallbackUrl = `https://pixabay.com/api/?key=${PIXABAY_API_KEY}&q=${encodeURIComponent(slot.fallbackQuery)}&image_type=photo&per_page=3`;
        const fallbackData = await fetchJson(fallbackUrl);
        if (fallbackData.hits && fallbackData.hits.length > 0) {
          const hit = fallbackData.hits[0];
          photoUrl = hit.webformatURL || hit.largeImageURL;
          altText = hit.tags || `PayOn visual for ${slot.slug}`;
          credit = `Pixabay / ${hit.user}`;
          console.log(`[Pixabay] Found match using fallback for "${slot.slug}"!`);
        }
      }
    } catch (error) {
      console.error(`[Pixabay] Error searching for "${slot.slug}": ${error.message}`);
    }
  }

  return { photoUrl, altText, credit };
}

async function run() {
  const manifest = {};
  console.log(`Starting image downloads for ${slots.length} slots...`);

  for (const slot of slots) {
    const destPath = path.join(imagesDir, `${slot.slug}.jpg`);
    console.log(`\nProcessing slot: "${slot.slug}"`);

    const { photoUrl, altText, credit } = await getPhotoUrl(slot);

    if (photoUrl) {
      try {
        console.log(`Downloading: ${photoUrl} to ${destPath}`);
        await downloadFile(photoUrl, destPath);
        manifest[slot.slug] = {
          path: `/images/${slot.slug}.jpg`,
          alt: altText,
          credit: credit
        };
        console.log(`Successfully downloaded "${slot.slug}"!`);
      } catch (err) {
        console.error(`Failed to download "${slot.slug}": ${err.message}`);
        // Fallback to placeholder if download fails
        manifest[slot.slug] = {
          path: `https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80`,
          alt: `Fallback photo for ${slot.slug}`,
          credit: 'Unsplash'
        };
      }
    } else {
      console.warn(`No image found for slot "${slot.slug}"! Using static Unsplash placeholders.`);
      // Set static fallbacks in manifest
      let unsplashUrl = `https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80`;
      if (slot.slug.includes('headshot') || slot.slug.includes('owner')) {
        unsplashUrl = `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80`;
      } else if (slot.slug.includes('dish')) {
        unsplashUrl = `https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80`;
      }
      manifest[slot.slug] = {
        path: unsplashUrl,
        alt: `Static placeholder for ${slot.slug}`,
        credit: 'Unsplash'
      };
    }
  }

  const manifestPath = path.join(libDir, 'image-manifest.json');
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), 'utf8');
  console.log(`\nManifest written to: ${manifestPath}`);
  console.log('All set!');
}

run().catch(err => {
  console.error('Fatal error in fetch script:', err);
});
