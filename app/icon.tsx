import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 128, height: 128 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default async function Icon() {
  const mark = await readFile(join(process.cwd(), "app", "johar-icon.png"));
  return new ImageResponse(
    <img
      alt=""
      src={`data:image/png;base64,${mark.toString("base64")}`}
      width={size.width}
      height={size.height}
      style={{ borderRadius: "50%" }}
    />,
    size,
  );
}

