import multer from "multer";
import cloudinary from "../config/cloudinary.js";
import Song from "../models/songModel.js";
import axios from "axios";

// Multer setup (temporary local storage)
const storage = multer.diskStorage({});
export const upload = multer({ storage });

export const uploadSong = async (req, res) => {
  try {
    const { title, artist } = req.body;
    const file = req.file.path;

    if (!title || !artist || !file) {
      return res.status(400).json({ error: "Please provide title, artist, and song file." });
    }

    // ✅ Step 1: Upload song to Cloudinary
    const uploadRes = await cloudinary.uploader.upload(file, {
      resource_type: "auto",
      folder: "songs",
    });

    // ✅ Step 2: Try fetching metadata from TheAudioDB (safe version)
    let trackData = {};
    try {
      const metaRes = await axios.get(
        `https://www.theaudiodb.com/api/v1/json/123/searchtrack.php?t=${encodeURIComponent(title)}`
      );

      // If valid data is returned
      if (metaRes.data && metaRes.data.track) {
        trackData = metaRes.data.track[0];
      } else {
        console.log(`⚠️ No metadata found for: ${title}`);
      }
    } catch (metaErr) {
      console.log(`⚠️ Metadata fetch failed for ${title}:`, metaErr.message);
    }

    // ✅ Step 3: Save song data in MongoDB
    const song = await Song.create({
      title,
      artist,
      genre: trackData.strGenre || "Unknown",
      year: trackData.intYearReleased || "Unknown",
      coverUrl: trackData.strAlbumThumb || null,
      songUrl: uploadRes.secure_url,
      uploadedBy: req.userId || null,
    });

    res.json({ message: "🎶 Song uploaded successfully", song });
  } catch (err) {
    console.error("❌ Upload failed:", err.message);
    res.status(500).json({ error: "Internal server error while uploading song." });
  }
};

// ✅ Fetch all songs route
export const getAllSongs = async (req, res) => {
  try {
    const songs = await Song.find().sort({ uploadedAt: -1 });
    res.json(songs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
