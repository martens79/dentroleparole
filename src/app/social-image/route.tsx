import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", padding: 46, background: "linear-gradient(135deg, #070A12, #1A1333 70%, #0B1020)", color: "#E9E6DF" }}>
        <div style={{ display: "flex", flex: 1, flexDirection: "column", justifyContent: "center", alignItems: "center", border: "2px solid #D6B36A", borderRadius: 28, padding: 42, textAlign: "center" }}>
          <div style={{ display: "flex", color: "#D6B36A", fontSize: 24, letterSpacing: 7, marginBottom: 28 }}>DONATELLA TAMBURINI</div>
          <div style={{ display: "flex", fontSize: 82, fontWeight: 700, letterSpacing: -2 }}>Dentro le Parole</div>
          <div style={{ display: "flex", width: 180, height: 2, background: "#D6B36A", margin: "27px 0" }} />
          <div style={{ display: "flex", color: "#D6B36A", fontSize: 37 }}>Editing e servizi editoriali</div>
          <div style={{ display: "flex", marginTop: 25, fontSize: 24 }}>Scrittura · Revisione · Ghostwriting</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
