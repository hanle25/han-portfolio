import Image from "next/image";
import { photos } from "@/data/photos";
import { layout } from "@/styles/theme";

export default function Photography() {
  return (
    <section id="photography" className={layout.sectionAlt}>
      <div className={layout.containerWide}>
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.35em] text-muted-light">
              Camera snapshots
            </p>

            <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
              Shots of my experience.
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
              Outside of building software, I enjoy shooting photos and
              capturing clean, quiet, and meaningful moments.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          {photos.map((photo) => (
            <article
              key={photo.id}
              className="group border border-border bg-card p-3 transition hover:bg-surface"
            >
              <div className="relative aspect-square overflow-hidden bg-surface">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                  style={{ objectPosition: photo.position ?? "center" }}
                />
              </div>

              <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <h3 className="text-sm font-bold text-foreground">
                  {photo.title}
                </h3>

                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-muted-light">
                  {photo.date}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
