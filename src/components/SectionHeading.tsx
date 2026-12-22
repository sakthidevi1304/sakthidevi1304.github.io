import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({ title, description, align = "left" }: Props) {
  return (
    <Reveal className={align === "center" ? "text-center" : ""}>
      <div
        className={
          align === "center"
            ? "mx-auto flex max-w-2xl flex-col items-center gap-4"
            : "flex max-w-2xl flex-col gap-4"
        }
      >
        <h2 className="text-3xl font-semibold text-balance sm:text-4xl md:text-5xl">{title}</h2>
        {description ? (
          <p className="text-base leading-relaxed text-muted-foreground">{description}</p>
        ) : null}
      </div>
    </Reveal>
  );
}
