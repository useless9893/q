import React from "react";

export interface OGCardProps {
  title: string;
  category: string;
  badge1?: string;
  badge2?: string;
  description?: string;
  features?: string[];
}

export function OGCard({
  title,
  category,
  badge1,
  badge2,
  description = "Previous Years' Exam Papers, Verified Questions & Step-by-Step Solutions.",
  features = ["Verified Papers", "Model Solutions", "Free Access"],
}: OGCardProps) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#070E1F",
        backgroundImage:
          "radial-gradient(circle at 85% 15%, rgba(232, 168, 23, 0.22), transparent 45%), radial-gradient(circle at 15% 85%, rgba(20, 41, 82, 0.65), transparent 55%)",
        padding: "55px 75px",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        color: "#FFFFFF",
        border: "8px solid #0C1836",
        boxSizing: "border-box",
      }}
    >
      {/* Top Header: Brand & Badges */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              width: "46px",
              height: "46px",
              borderRadius: "12px",
              backgroundColor: "#E8A817",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 900,
              fontSize: "24px",
              color: "#070E1F",
            }}
          >
            QB
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontSize: "26px",
                fontWeight: 800,
                letterSpacing: "-0.5px",
                color: "#FFFFFF",
              }}
            >
              Question<span style={{ color: "#E8A817" }}>Bodh</span>
            </div>
            <div style={{ display: "flex", fontSize: "13px", color: "#94A3B8" }}>
              Your Question Paper Hub
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: "12px" }}>
          {badge1 ? (
            <div
              style={{
                display: "flex",
                padding: "8px 18px",
                borderRadius: "9999px",
                backgroundColor: "rgba(232, 168, 23, 0.15)",
                border: "1px solid rgba(232, 168, 23, 0.4)",
                color: "#E8A817",
                fontSize: "14px",
                fontWeight: 700,
                letterSpacing: "0.5px",
                textTransform: "uppercase",
              }}
            >
              {badge1}
            </div>
          ) : null}
          {badge2 ? (
            <div
              style={{
                display: "flex",
                padding: "8px 18px",
                borderRadius: "9999px",
                backgroundColor: "rgba(30, 58, 110, 0.5)",
                border: "1px solid rgba(148, 163, 184, 0.25)",
                color: "#CBD5E1",
                fontSize: "14px",
                fontWeight: 600,
              }}
            >
              {badge2}
            </div>
          ) : null}
        </div>
      </div>

      {/* Center: Main Title & Meta Description */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div
          style={{
            display: "flex",
            fontSize: "18px",
            fontWeight: 700,
            color: "#E8A817",
            letterSpacing: "1px",
            textTransform: "uppercase",
          }}
        >
          {category}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: "46px",
            fontWeight: 900,
            lineHeight: 1.2,
            letterSpacing: "-1px",
            color: "#FFFFFF",
            maxWidth: "1040px",
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: "20px",
            lineHeight: 1.4,
            color: "#94A3B8",
            maxWidth: "960px",
          }}
        >
          {description}
        </div>
      </div>

      {/* Bottom Bar: Key Highlights & Domain */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          borderTop: "1px solid rgba(148, 163, 184, 0.2)",
          paddingTop: "22px",
        }}
      >
        <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
          {features.map((feature, idx) => (
            <div key={idx} style={{ display: "flex", alignItems: "center", gap: "20px" }}>
              <span style={{ fontSize: "14px", color: "#E8A817", fontWeight: 600 }}>
                {feature}
              </span>
              {idx < features.length - 1 ? (
                <span style={{ fontSize: "14px", color: "#94A3B8" }}>•</span>
              ) : null}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", fontSize: "16px", color: "#94A3B8", fontWeight: 600 }}>
          www.questionbodh.com
        </div>
      </div>
    </div>
  );
}
