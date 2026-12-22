# Videos, event photos and achievements
## Creator videos
Edit creatorReels in src/lib/content.ts. Set src to an approved local file, e.g. /videos/lifestyle.mp4 (store it under public/videos), or an HTTPS direct MP4/WebM URL. Instagram share-page URLs are not direct video sources.
Each reel has a poster, title, category, optional WebVTT captions path, and optional transcript. Use 9:16 portrait clips, H.264 MP4 for broad browser compatibility, and compressed posters.
The video element is mounted only when requested; preload is none. It uses native controls, no autoplay, pauses on close, and displays retry UI on failure. Empty slots are explicitly labelled Reel coming soon.
## Event photos
Edit galleryMoments in src/lib/content.ts. Supply local photo paths, descriptive alt text, title and category. Set sample:false only for approved real event photos. Categories: Events / Behind the scenes.
Gallery filters are accessible buttons; images open in a keyboard-accessible native dialog. Left/right keys navigate and Escape closes. Stock sample disclosure remains until real media is supplied.
## Achievements
The milestone band uses only the owner-confirmed 300+ creator network and 3 exclusive creators. Add verified awards, campaign outcomes or press clippings only when supplied. Never invent results.
