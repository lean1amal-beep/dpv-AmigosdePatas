import { PawField } from "../brand/PawField.jsx";
import { PhotoFrame } from "../brand/PhotoFrame.jsx";
import { SectionHeading } from "../sections/SectionHeading.jsx";

export function StoryBlock({
  id,
  tone,
  kicker,
  title,
  paragraphs,
  punch,
  photoLabel,
  photoSrc,
  photoAlt = "",
  photoRatio = "4 / 3",
  flip = false,
  paws,
  long = false,
}) {
  const grounds = {
    white: { background: "var(--surface-page)" },
    tint: { background: "var(--surface-tint)" },
    sky: { background: "var(--surface-sky)" },
    navy: { background: "var(--gradient-deep)" },
  }[tone];
  const onDark = tone === "navy";
  const onDarkPhoto = onDark ? { background: "rgba(255,255,255,.08)", borderColor: "rgba(255,255,255,.24)" } : null;

  const media = (
    <PhotoFrame
      ratio={long ? "3 / 4" : photoRatio}
      src={photoSrc}
      alt={photoAlt}
      label={photoLabel}
      tone={onDark ? "onDark" : "light"}
      style={{ ...onDarkPhoto, ...(long ? { alignSelf: "start" } : null) }}
    />
  );

  if (long) {
    return (
      <section id={id} data-reveal style={{ position: "relative", overflow: "hidden", padding: "var(--section-y) var(--gutter)", ...grounds }}>
        {paws ? <PawField tone={onDark ? "light" : "blue"} density={5} opacity={onDark ? 1.3 : 1} /> : null}
        <div style={{ position: "relative", maxWidth: "var(--container)", margin: "0 auto", display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1.05fr)", gap: "var(--space-12)", alignItems: "start" }}>
          <div style={{ display: "grid", gap: "var(--space-5)", alignContent: "start" }}>
            <SectionHeading align="left" size="sm" tone={onDark ? "onDark" : "light"} kicker={kicker} title={title} />
            {paragraphs.map((p, i) => {
              const text = typeof p === "string" ? p : p.text;
              const strong = typeof p === "object" && p.strong;
              return (
                <p
                  key={i}
                  style={
                    strong
                      ? { margin: 0, font: "var(--type-subheading)", fontSize: "var(--text-lg)", color: onDark ? "var(--white)" : "var(--navy-800)", maxWidth: "46ch" }
                      : { margin: 0, font: "var(--type-body)", fontSize: "var(--text-base)", color: onDark ? "var(--sky-200)" : "var(--text-body)", maxWidth: "52ch" }
                  }
                >
                  {text}
                </p>
              );
            })}
          </div>
          {media}
        </div>
      </section>
    );
  }

  const heading = <SectionHeading align="left" tone={onDark ? "onDark" : "light"} kicker={kicker} title={title} />;
  const body = (
    <>
      {paragraphs.map((p, i) => {
        const text = typeof p === "string" ? p : p.text;
        const strong = typeof p === "object" && p.strong;
        return (
          <p
            key={i}
            style={
              strong
                ? { margin: 0, font: "var(--type-subheading)", fontSize: "var(--text-xl)", color: onDark ? "var(--white)" : "var(--navy-800)", maxWidth: "44ch" }
                : { margin: 0, font: "var(--type-body)", color: onDark ? "var(--sky-200)" : "var(--text-body)", maxWidth: "52ch" }
            }
          >
            {text}
          </p>
        );
      })}
      {punch ? (
        <p style={{ margin: 0, font: "var(--type-subheading)", fontSize: "var(--text-xl)", color: onDark ? "var(--white)" : "var(--navy-800)", maxWidth: "40ch" }}>
          {punch}
        </p>
      ) : null}
    </>
  );

  const textBlock = (
    <div style={{ display: "grid", gap: "var(--space-5)", justifyItems: "start" }}>
      {heading}
      {body}
    </div>
  );

  return (
    <section id={id} data-reveal style={{ position: "relative", overflow: "hidden", padding: "var(--section-y) var(--gutter)", ...grounds }}>
      {paws ? <PawField tone={onDark ? "light" : "blue"} density={5} opacity={onDark ? 1.3 : 1} /> : null}
      <div style={{ position: "relative", maxWidth: "var(--container)", margin: "0 auto", display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: "var(--space-16)", alignItems: "center" }}>
        {flip ? <>{media}{textBlock}</> : <>{textBlock}{media}</>}
      </div>
    </section>
  );
}
