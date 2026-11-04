import Image from "next/image";
import { photos } from "@/data/photos";
import { layout } from "@/styles/theme";

export default function Photography() {
  return (
    <section id="photography" className={layout.sectionAlt}>
      <div className={layout.containerWide}>
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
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

          <p className="font-mono text-xs font-bold uppercase tracking-[0.35em] text-muted-light">
            Hover intensity level // 1.05x
          </p>
        </div>

        <div className="columns-1 gap-8 space-y-8 md:columns-2 lg:columns-3">
          {photos.map((photo, index) => (
            <article
              key={photo.id}
              className="group mb-8 break-inside-avoid border border-border bg-card p-4 transition duration-500 hover:-translate-y-1 hover:bg-surface"
            >
              <div
                className={`relative overflow-hidden bg-surface ${
                  photo.tall ? "aspect-9/16" : "aspect-square"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                  style={{ objectPosition: photo.position ?? "center" }}
                />

                <div className="absolute left-4 top-4 bg-background px-3 py-2 font-mono text-[10px] font-extrabold uppercase tracking-widest text-foreground">
                  Shot {String(index + 1).padStart(2, "0")}
                </div>
              </div>

              <div className="mt-6 flex items-start justify-between gap-4">
                <h3 className="text-xl font-bold text-foreground">
                  {photo.title}
                </h3>

                <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-muted-light">
                  {photo.number}
                </p>
              </div>

              <p className="mt-4 leading-7 text-muted">{photo.description}</p>

              <div className="mt-6 flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-muted-light">
                <span>Calendar // {photo.date}</span>
                <span>{photo.category}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
