import { lineById, type LineId, type Photo } from "@/data/site";
import photoEclipse from "@/assets/photo-eclipse.jpg";
import photoCase from "@/assets/photo-case-competition.jpg";
import photoFlip from "@/assets/photo-flip.jpg";
import photoDuolingo from "@/assets/photo-duolingo.jpg";

/* A short bar in the line's colour, used as the key for each line. */
export const LineKey = ({ line, width = 28 }: { line: LineId; width?: number }) => (
  <span aria-hidden className="inline-block h-[5px] shrink-0 rounded-full" style={{ width, background: lineById(line).color }} />
);

const photos: Record<Photo, { src: string; alt: string; w: number; h: number; card?: boolean; position?: string }> = {
  eclipse: { src: photoEclipse, alt: "First Place Award certificate from the ECLIPSE case competition", w: 1200, h: 856 },
  case: { src: photoCase, alt: "Participants of the Data Analytics Case Competition", w: 1200, h: 757 },
  flip: { src: photoFlip, alt: "Donat and another student at a Department of Management welcome table", w: 900, h: 1152, position: "50% 30%" },
  duolingo: { src: photoDuolingo, alt: "Donat's Duolingo profile card", w: 600, h: 799, card: true },
};

export const StopPhoto = ({ photo }: { photo: Photo }) => {
  const p = photos[photo];
  if (p.card) {
    return (
      <img
        src={p.src}
        alt={p.alt}
        width={p.w}
        height={p.h}
        loading="lazy"
        className="h-auto w-[132px] rounded-[8px] border border-rule"
      />
    );
  }
  return (
    <img
      src={p.src}
      alt={p.alt}
      width={p.w}
      height={p.h}
      loading="lazy"
      className="aspect-[4/3] w-full rounded-[2px] object-cover"
      style={{ objectPosition: p.position ?? "50% 50%" }}
    />
  );
};
