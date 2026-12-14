import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const marca = `data:image/svg+xml;base64,${Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M8 10h11l13 34 3.2-8.4" fill="none" stroke="#c3a065" stroke-width="5.5"/><path d="M26 10h3.5L42 42.5 54 10h3L42 52 26 10Z" fill="#c3a065"/><path d="M5 10h17M38 10h22" stroke="#c3a065" stroke-width="1.6"/></svg>`,
).toString("base64")}`;

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#10302b" }}>
        <img src={marca} width={120} height={120} alt="" />
      </div>
    ),
    size,
  );
}
