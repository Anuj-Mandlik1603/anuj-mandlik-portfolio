import { ImageResponse } from "next/og";
import { PERSONAL_INFO } from "@/data/portfolio";

export const alt = "Anuj Mandlik | AI/ML Engineer & Software Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#111113",
          color: "#F5F2EE",
          padding: "64px",
          border: "2px solid #35353B",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "10px",
                backgroundColor: "#790B13",
                color: "#FFF0DC",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "22px",
                fontWeight: 700,
              }}
            >
              {PERSONAL_INFO.initials}
            </div>
            <span style={{ fontSize: "24px", color: "#FFF0DC", fontWeight: 600 }}>
              {PERSONAL_INFO.name}
            </span>
          </div>
          <span
            style={{
              fontSize: "16px",
              color: "#B5B5BD",
              border: "1px solid #35353B",
              padding: "8px 16px",
              borderRadius: "999px",
            }}
          >
            {PERSONAL_INFO.title}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "52px",
              fontWeight: 700,
              lineHeight: 1.12,
              color: "#FFF0DC",
              maxWidth: "980px",
            }}
          >
            {PERSONAL_INFO.heroHeadline}
          </div>
          <div
            style={{
              fontSize: "22px",
              color: "#B5B5BD",
              maxWidth: "920px",
              lineHeight: 1.45,
            }}
          >
            AI/ML Systems • LLM Post-Training & Evaluation • Automated BI • Anomaly Detection
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #35353B",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#B5B5BD",
          }}
        >
          <span>{PERSONAL_INFO.institution} — B.Tech AI & Data Science</span>
          <span style={{ color: "#FFF0DC" }}>{PERSONAL_INFO.location}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
