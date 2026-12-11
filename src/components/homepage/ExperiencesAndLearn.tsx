"use client";

import { SKYDIVING_PACKAGES, type SkydivingPackage } from "@/data/packages";

interface ExperiencesAndLearnProps {
  onSelectPackage: (pkg: SkydivingPackage) => void;
}

function PackageRailCard({
  pkg,
  onSelect,
}: {
  pkg: SkydivingPackage;
  onSelect: (pkg: SkydivingPackage) => void;
}) {
  const isCourse = pkg.category === "course";
  const firstMeta = isCourse ? pkg.difficulty.split("—")[1]?.trim() ?? "Training" : pkg.dropzone;
  const secondMeta = pkg.freefallDuration ?? pkg.altitude;

  return (
    <button
      type="button"
      className="course"
      onClick={() => onSelect(pkg)}
      aria-label={`Ask about or book ${pkg.title}`}
    >
      <div className="course-img">
        <img src={pkg.photoUrl} alt={pkg.photoAlt} loading="lazy" />
        <span className="course-tag">{pkg.duration}</span>
      </div>
      <div className="course-body">
        <h3 title={pkg.title}>{pkg.title}</h3>
        <div className="course-meta">
          <span title={firstMeta}>
            <span className="fit">{firstMeta}</span>
          </span>
          <span title={secondMeta}>
            <span className="fit">{secondMeta}</span>
          </span>
        </div>
        <div className="course-foot">
          <p className="course-price">
            From <strong>{pkg.startingPriceDisplay}</strong>
          </p>
          <span className="course-loc" title={pkg.destination}>
            <img
              className="flag"
              src={pkg.countryFlagUrl}
              alt=""
              width={18}
              height={13}
              loading="lazy"
            />
            <span className="fit">{pkg.destination}</span>
          </span>
        </div>
      </div>
    </button>
  );
}

export function ExperiencesAndLearn({ onSelectPackage }: ExperiencesAndLearnProps) {
  const tandemPackages = SKYDIVING_PACKAGES.filter((p) => p.category === "tandem");
  const courses = SKYDIVING_PACKAGES.filter((p) => p.category === "course");

  return (
    <>
      <section className="wrap block" id="experiences">
        <div className="block-head">
          <div>
            <p className="label">Experiences</p>
            <h2 className="h2">Pick your first jump</h2>
          </div>
          <button
            type="button"
            className="see-more"
            onClick={() => onSelectPackage(tandemPackages[0])}
          >
            Compare in chat
          </button>
        </div>

        <div className="courses" role="region" aria-label="Skydiving experiences">
          {tandemPackages.map((pkg) => (
            <PackageRailCard key={pkg.id} pkg={pkg} onSelect={onSelectPackage} />
          ))}
        </div>
      </section>

      <section className="wrap block" id="learn">
        <div className="block-head">
          <div>
            <p className="label">Learn</p>
            <h2 className="h2">Ready to jump on your own?</h2>
          </div>
          <button
            type="button"
            className="see-more"
            onClick={() => onSelectPackage(courses[0])}
          >
            Compare courses
          </button>
        </div>

        <div className="courses" role="region" aria-label="Skydiving courses">
          {courses.map((pkg) => (
            <PackageRailCard key={pkg.id} pkg={pkg} onSelect={onSelectPackage} />
          ))}
        </div>
      </section>
    </>
  );
}
