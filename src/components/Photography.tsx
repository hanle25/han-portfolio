import Image from "next/image";
import { photos } from "@/data/photos";
import { layout } from "@/styles/theme";

// Desktop shows 3 columns filled row by row (photo 1, 2, 3 across the top),
// so column c holds photos c, c + 3, ...
const columns = [0, 1, 2].map((c) =>
  photos.filter((_, index) => index % 3 === c),
);

export default function Photography() {
  return (
    <section id="photography" className={layout.sectionAlt}>
      <div className={layout.containerWide}>
        <div
          data-reveal
          className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.35em] text-muted-light">
              <span aria-hidden={true} className="label-star">✦</span>Camera snapshots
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

        {/* Below lg the column wrappers use display: contents, so the photos
            form one list sorted back into 01-06 order with CSS order. */}
        <div className="flex flex-col gap-8 lg:grid lg:grid-cols-3 lg:items-start">
          {columns.map((column, c) => (
            <div key={c} className="contents lg:flex lg:flex-col lg:gap-8">
              {column.map((photo) => (
                <article
                  key={photo.id}
                  className="group border border-border bg-card p-4 transition duration-500 hover:-translate-y-1 hover:bg-surface"
                  data-reveal
                  style={
                    {
                      order: photos.indexOf(photo),
                      "--reveal-delay": `${c * 80}ms`,
                    } as React.CSSProperties
                  }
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
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="photo-develop object-cover transition duration-700 group-hover:scale-105"
                      style={{ objectPosition: photo.position ?? "center" }}
                    />
                  </div>

                  <div className="mt-6 flex items-start justify-between gap-4">
                    <h3 className="text-xl font-bold text-foreground">
                      {photo.title}
                    </h3>

                    <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-muted-light">
                      {photo.number}
                    </p>
                  </div>

                  <p className="mt-4 leading-7 text-muted">
                    {photo.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-muted-light">
                    <span>{photo.date}</span>
                    <span>{photo.location}</span>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
