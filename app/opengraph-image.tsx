import { ImageResponse } from "next/og";
import { CLINICA } from "@/lib/viver";

export const alt = `${CLINICA.completo}, clínica fictícia de demonstração. ${CLINICA.lema}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const curvas = Array.from({ length: 8 }, (_, k) => {
  const borda = 260 + k * 30;
  const fundo = 470 + k * 18;
  return `<path d="M0 ${borda} C 300 ${borda + 10}, 420 ${fundo}, 600 ${fundo} S 900 ${borda + 10}, 1200 ${borda}" fill="none" stroke="#c3a065" stroke-opacity="${0.25 + k * 0.09}" stroke-width="1.6"/>`;
}).join("");
const fundo = `data:image/svg+xml;base64,${Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630"><circle cx="600" cy="500" r="90" fill="#c3a065" fill-opacity=".15" stroke="#e2c992" stroke-width="2"/>${curvas}</svg>`,
).toString("base64")}`;
const marca = `data:image/svg+xml;base64,${Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M8 10h11l13 34 3.2-8.4" fill="none" stroke="#c3a065" stroke-width="5.5"/><path d="M26 10h3.5L42 42.5 54 10h3L42 52 26 10Z" fill="#c3a065"/><path d="M5 10h17M38 10h22" stroke="#c3a065" stroke-width="1.6"/></svg>`,
).toString("base64")}`;

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#10302b", color: "#f5f0e6" }}>
        <img src={fundo} width={1200} height={630} alt="" style={{ position: "absolute", inset: 0 }} />
        <div style={{ display: "flex", flexDirection: "column", padding: 72 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <img src={marca} width={72} height={72} alt="" />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 44, letterSpacing: 8 }}>VALE VIVER</div>
              <div style={{ fontSize: 18, letterSpacing: 5, color: "#e2c992" }}>SAÚDE INTEGRATIVA E FISIOTERAPIA</div>
            </div>
          </div>
          <div style={{ fontSize: 70, marginTop: 56, lineHeight: 1.05, maxWidth: 820 }}>Saúde que olha para você por inteiro.</div>
          <div style={{ fontSize: 24, marginTop: 24, color: "#c3a065", letterSpacing: 4 }}>CLÍNICA FICTÍCIA · DEMONSTRAÇÃO</div>
        </div>
      </div>
    ),
    size,
  );
}
