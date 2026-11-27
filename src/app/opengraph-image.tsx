import { ImageResponse } from "next/og";
import fs from "fs";
import path from "path";

export const alt = "Hetu Patel — Software Engineer";
export const size = { width: 1584, height: 396 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const bannerPath = path.join(process.cwd(), "public", "assets", "linkedin-banner.png");
  const bannerB64 = `data:image/png;base64,${fs.readFileSync(bannerPath).toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          margin: 0,
          padding: 0,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={bannerB64}
          alt="Hetu Patel — Software Engineer"
          style={{
            width: "100%",
            height: "100%",
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}

