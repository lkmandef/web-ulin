import { ImageResponse } from "next/og";

export const alt = "ULIN | Digital Solutions Studio, Banjarmasin";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#f5f5f5",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          color: "#111111",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              backgroundColor: "#111111",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 700,
            }}
          >
            U
          </div>
          <span style={{ fontSize: "30px", fontWeight: 700, letterSpacing: "-0.03em" }}>
            ulin.
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "880px" }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              backgroundColor: "#e0e2e7",
              color: "#3a3a3a",
              borderRadius: "8px",
              padding: "8px 16px",
              fontSize: "20px",
              fontWeight: 600,
            }}
          >
            Digital Solutions Studio · Banjarmasin
          </div>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#0f0f0f",
            }}
          >
            Bangun kehadiran digital yang bekerja untuk bisnismu.
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.45,
              color: "#595959",
            }}
          >
            Website, aplikasi web, dan undangan online yang rapi, mudah digunakan, serta sesuai kebutuhan.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(0, 0, 0, 0.1)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#595959",
          }}
        >
          <span>ulin.web.id</span>
          <span>Banjarmasin, Kalimantan Selatan</span>
        </div>
      </div>
    ),
    size
  );
}
