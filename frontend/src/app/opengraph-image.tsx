import { ImageResponse } from "next/og";

// 社群分享預覽圖（1200×630）。只用拉丁字，避免在建置時另外載入中文字型
export const alt = "EduInsight — Daily arXiv paper close reading";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f5ebdc",
          color: "#422701",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 64, height: 64, borderRadius: 16, background: "#d6b588" }} />
          <div style={{ fontSize: 44, fontWeight: 800 }}>EduInsight</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05 }}>Daily arXiv papers,</div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05 }}>read closely.</div>
          <div style={{ fontSize: 30, marginTop: 28, color: "#3d220f" }}>
            5 tech + 5 education technology papers a day · three-pass close reading
          </div>
        </div>
        <div style={{ display: "flex", height: 14, background: "#d6b588", borderRadius: 7 }} />
      </div>
    ),
    size
  );
}
