import "server-only";

const DAILY_API_BASE = "https://api.daily.co/v1";

function dailyHeaders() {
  const key = process.env.DAILY_API_KEY;
  if (!key) throw new Error("Daily calling is not configured.");
  return {
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
  };
}

export async function createPrivateDailyRoom(expiresAt: number, callType: "voice" | "video") {
  const response = await fetch(`${DAILY_API_BASE}/rooms`, {
    method: "POST",
    headers: dailyHeaders(),
    body: JSON.stringify({
      privacy: "private",
      properties: {
        exp: expiresAt,
        eject_at_room_exp: true,
        max_participants: 2,
        permissions: {
          canSend: callType === "voice" ? ["audio"] : ["audio", "video"],
        },
        start_video_off: true,
        start_audio_off: false,
        enable_recording: false,
        enable_recording_ui: false,
      },
    }),
    cache: "no-store",
  });
  const data = await response.json();
  if (!response.ok || !data.url || !data.name) {
    console.error("Daily room creation failed:", response.status, data);
    throw new Error("Daily could not create a private call room.");
  }
  return { name: data.name as string, url: data.url as string };
}

export async function createDailyMeetingToken(args: {
  roomName: string;
  userName: string;
  expiresAt: number;
  callType: "voice" | "video";
  isOwner?: boolean;
}) {
  const response = await fetch(`${DAILY_API_BASE}/meeting-tokens`, {
    method: "POST",
    headers: dailyHeaders(),
    body: JSON.stringify({
      properties: {
        room_name: args.roomName,
        user_name: args.userName,
        exp: args.expiresAt,
        is_owner: Boolean(args.isOwner),
        start_video_off: true,
        start_audio_off: false,
        enable_recording: false,
        enable_recording_ui: false,
        permissions: {
          canSend: args.callType === "voice" ? ["audio"] : ["audio", "video"],
        },
      },
    }),
    cache: "no-store",
  });
  const data = await response.json();
  if (!response.ok || !data.token) {
    console.error("Daily meeting token creation failed:", response.status, data);
    throw new Error("Daily could not issue a private call token.");
  }
  return data.token as string;
}

export async function deleteDailyRoom(roomName: string) {
  const response = await fetch(`${DAILY_API_BASE}/rooms/${encodeURIComponent(roomName)}`, {
    method: "DELETE",
    headers: dailyHeaders(),
    cache: "no-store",
  });
  if (!response.ok && response.status !== 404) {
    const details = await response.text().catch(() => "");
    console.error("Daily room deletion failed:", response.status, details);
  }
}
