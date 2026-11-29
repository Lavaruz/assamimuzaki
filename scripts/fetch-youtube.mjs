// Refreshes data/youtube.json for the creator section.
// Runs in GitHub Actions (see .github/workflows/youtube-data.yml); Node 20+.
//
// Env:
//   YT_API_KEY              YouTube Data API v3 key            (required)
//   YT_CHANNEL_ID           channel id, defaults to @assamimuzaki
//   YT_CLIENT_ID            OAuth client for YouTube Analytics (optional)
//   YT_CLIENT_SECRET
//   YT_REFRESH_TOKEN
//
// Without the three OAuth values only public numbers (subscribers, all-time
// most watched) are refreshed; the 28-day figures keep their snapshot.

import { readFile, writeFile, mkdir } from "node:fs/promises";

const OUT = new URL("../data/youtube.json", import.meta.url);
const KEY = process.env.YT_API_KEY;
const CHANNEL = process.env.YT_CHANNEL_ID || "UCmG5rOJOB-wdf7WBeoEMyLg";
if (!KEY) throw new Error("YT_API_KEY is not set");

const api = async (path, params) => {
  const url = new URL(`https://www.googleapis.com/youtube/v3/${path}`);
  for (const [k, v] of Object.entries({ ...params, key: KEY })) url.searchParams.set(k, v);
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${path}: ${r.status} ${await r.text()}`);
  return r.json();
};

// PT1H56M47S → 1:56:47
const duration = (iso) => {
  const [, h = 0, m = 0, s = 0] = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/) || [];
  const pad = (n) => String(n).padStart(2, "0");
  return Number(h) ? `${h}:${pad(m)}:${pad(s)}` : `${Number(m)}:${pad(s)}`;
};

async function publicData() {
  const ch = await api("channels", { part: "statistics", id: CHANNEL });
  const stats = ch.items?.[0]?.statistics ?? {};
  const search = await api("search", { part: "id", channelId: CHANNEL, order: "viewCount", type: "video", maxResults: "5" });
  const ids = search.items.map((i) => i.id.videoId).join(",");
  const vids = await api("videos", { part: "snippet,statistics,contentDetails", id: ids });
  return {
    subscribers: Number(stats.subscriberCount) || undefined,
    totalViews: Number(stats.viewCount) || undefined,
    videoCount: Number(stats.videoCount) || undefined,
    popular: vids.items
      .map((v) => ({
        id: v.id,
        title: v.snippet.title,
        views: Number(v.statistics.viewCount) || 0,
        likes: Number(v.statistics.likeCount) || 0,
        comments: Number(v.statistics.commentCount) || 0,
        duration: duration(v.contentDetails.duration),
        thumb: (v.snippet.thumbnails.maxres || v.snippet.thumbnails.high || v.snippet.thumbnails.medium).url,
      }))
      .sort((a, b) => b.views - a.views),
  };
}

async function analytics() {
  const { YT_CLIENT_ID: id, YT_CLIENT_SECRET: secret, YT_REFRESH_TOKEN: refresh } = process.env;
  if (!id || !secret || !refresh) return {};
  const tok = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: id, client_secret: secret, refresh_token: refresh, grant_type: "refresh_token" }),
  }).then((r) => r.json());
  if (!tok.access_token) throw new Error(`token refresh failed: ${tok.error}`);
  const day = (d) => d.toISOString().slice(0, 10);
  const end = new Date(Date.now() - 2 * 864e5); // Analytics lags ~2 days
  const start = new Date(end.getTime() - 27 * 864e5);
  const url = new URL("https://youtubeanalytics.googleapis.com/v2/reports");
  url.search = new URLSearchParams({
    ids: "channel==MINE",
    startDate: day(start),
    endDate: day(end),
    metrics: "views,estimatedMinutesWatched,subscribersGained,subscribersLost",
  });
  const r = await fetch(url, { headers: { authorization: `Bearer ${tok.access_token}` } });
  if (!r.ok) throw new Error(`analytics: ${r.status} ${await r.text()}`);
  const [views, minutes, gained, lost] = (await r.json()).rows?.[0] ?? [];
  return {
    views28d: views,
    watchHours28d: Math.round((minutes ?? 0) / 60) || undefined,
    subscribersGained28d: gained != null ? gained - (lost ?? 0) : undefined,
  };
}

let previous = {};
try {
  previous = JSON.parse(await readFile(OUT, "utf8"));
} catch {}

const next = { ...previous, ...(await publicData()), ...(await analytics()) };
for (const k of Object.keys(next)) if (next[k] === undefined) delete next[k];

const comparable = (o) => JSON.stringify({ ...o, updatedAt: undefined });
if (comparable(next) === comparable(previous)) {
  console.log("youtube.json: no change");
} else {
  next.updatedAt = new Date().toISOString();
  await mkdir(new URL("../data/", import.meta.url), { recursive: true });
  await writeFile(OUT, `${JSON.stringify(next, null, 2)}\n`);
  console.log(`youtube.json: ${next.subscribers} subscribers, ${next.popular?.length ?? 0} videos`);
}
