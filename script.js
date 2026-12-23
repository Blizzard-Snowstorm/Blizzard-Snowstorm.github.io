(() => {
  const config = window.BLIZZARD_CONFIG || {};
  const setLink = (id, url) => {
    const el = document.getElementById(id);
    if (el && url && !url.includes("YOUR_")) el.href = url;
    else if (el) el.addEventListener("click", event => event.preventDefault());
  };

  setLink("twitch-link", config.twitchUrl);
  setLink("youtube-link", config.youtubeUrl);
  setLink("discord-link", config.discordUrl);
  setLink("more-videos-link", config.youtubeUrl);
  document.getElementById("year").textContent = new Date().getFullYear();

  // Load the newest public uploads through YouTube's RSS feed when a channel ID is set.
  async function loadVideos() {
    if (!config.youtubeChannelId) return;
    const area = document.getElementById("video-area");
    if (!area) return;
    const channelId = String(config.youtubeChannelId).trim().match(/(?:youtube\.com\/channel\/)?(UC[\w-]+)/)?.[1];
    if (!channelId) return;
    const feed = `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`;
    try {
      // RSS is fetched through a public CORS proxy for static GitHub Pages hosting.
      const response = await fetch(`https://api.allorigins.win/raw?url=${encodeURIComponent(feed)}`);
      if (!response.ok) throw new Error("Feed unavailable");
      const xml = new DOMParser().parseFromString(await response.text(), "text/xml");
      const entries = [...xml.querySelectorAll("entry")].slice(0, 3);
      if (!entries.length) throw new Error("No uploads found");
      const list = document.createElement("div");
      list.className = "video-list";
      entries.forEach(entry => {
        const title = entry.querySelector("title")?.textContent || "YouTube video";
        const id = entry.querySelector("videoId")?.textContent;
        const link = entry.querySelector("link[rel='alternate']")?.getAttribute("href") || (id ? `https://youtu.be/${id}` : config.youtubeUrl);
        const thumb = id ? `https://i.ytimg.com/vi/${id}/mqdefault.jpg` : "";
        const a = document.createElement("a");
        a.className = "video-item"; a.href = link; a.target = "_blank"; a.rel = "noopener noreferrer";
        if (thumb) { const img = document.createElement("img"); img.src = thumb; img.alt = ""; a.appendChild(img); }
        const strong = document.createElement("strong"); strong.textContent = title; a.appendChild(strong);
        list.appendChild(a);
      });
      area.replaceWith(list);
    } catch {
      area.querySelector("strong").textContent = "Videos couldn't be loaded";
      area.querySelector("p").textContent = "You can still visit the channel using the link below.";
    }
  }

  loadVideos();
})();
