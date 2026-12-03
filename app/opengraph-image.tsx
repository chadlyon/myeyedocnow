import { ImageResponse } from "next/og";

export const alt =
  "Personalized dry eye care with Dr. Dianna Cho, OD, serving Wayne and the Philadelphia Main Line.";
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
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "space-between",
          padding: 56,
          backgroundColor: "#FCFBF8",
          color: "#1B3B3A",
          fontFamily: "Arial",
        }}
      >
        <div
          style={{
            display: "flex",
            width: "62%",
            height: "100%",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                display: "flex",
                width: 60,
                height: 60,
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 30,
                backgroundColor: "#EBF4F3",
              }}
            >
              <div
                style={{
                  display: "flex",
                  width: 38,
                  height: 24,
                  alignItems: "center",
                  justifyContent: "center",
                  border: "2px solid #1B3B3A",
                  borderRadius: "50%",
                  backgroundColor: "#FCFBF8",
                }}
              >
                <div
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: 6,
                    backgroundColor: "#3D8B85",
                  }}
                />
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span
                style={{
                  color: "#3D8B85",
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                }}
              >
                THE
              </span>
              <span style={{ fontFamily: "Georgia", fontSize: 27, fontWeight: 700 }}>
                Dry Eye Doctor
              </span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div
              style={{
                color: "#2F706B",
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: "0.14em",
              }}
            >
              PERSONALIZED DRY EYE CARE
            </div>
            <div
              style={{
                maxWidth: 650,
                fontFamily: "Georgia",
                fontSize: 58,
                lineHeight: 1.08,
              }}
            >
              Comfort starts with understanding.
            </div>
            <div style={{ color: "#3E5956", fontSize: 24 }}>
              Dr. Dianna Cho, OD · Wayne, PA
            </div>
          </div>

          <div style={{ color: "#3E5956", fontSize: 18 }}>
            Serving Wayne, Radnor, and the Philadelphia Main Line
          </div>
        </div>

        <div
          style={{
            display: "flex",
            width: 390,
            height: 390,
            flexShrink: 0,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 195,
            backgroundColor: "#EBF4F3",
          }}
        >
          <div
            style={{
              display: "flex",
              width: 290,
              height: 160,
              alignItems: "center",
              justifyContent: "center",
              border: "8px solid #1B3B3A",
              borderRadius: "50%",
              backgroundColor: "#FCFBF8",
            }}
          >
            <div
              style={{
                display: "flex",
                width: 100,
                height: 100,
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 50,
                backgroundColor: "#3D8B85",
              }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 21,
                  backgroundColor: "#1B3B3A",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
