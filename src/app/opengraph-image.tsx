import { ImageResponse } from "next/og";
import { OgCard, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og-card";

export const alt = "CerpaMedia — More booked jobs. Fewer hours at your desk.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <OgCard
        title="More booked jobs. Fewer hours at your desk."
        detail="Online setup, follow-up and admin, done for you."
      />
    ),
    { ...size }
  );
}
