import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaArrowRight,
  FaClipboardList,
  FaEye,
  FaRoute,
  FaExclamationTriangle,
  FaImages,
  FaFlagCheckered,
  FaTimes,
} from "react-icons/fa";
import { API } from "../api";
import { CategoryIcon } from "./caseMeta.jsx";

export default function CaseFile() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [related, setRelated] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ok | notfound | error
  const [photoIndex, setPhotoIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setStatus("loading");
    setPhotoIndex(0);
    setLightbox(false);

    let cancelled = false;

    (async () => {
      try {
        const { data } = await API.get(`/case-files/${encodeURIComponent(id)}`);
        if (cancelled) return;
        setItem(data);
        setStatus("ok");

        try {
          const all = await API.get("/case-files");
          if (cancelled) return;
          setRelated(
            (Array.isArray(all.data) ? all.data : [])
              .filter((c) => c._id !== data._id && c.category === data.category)
              .slice(0, 3),
          );
        } catch {
          /* related cases are optional */
        }
      } catch (err) {
        if (cancelled) return;
        setStatus(err.response?.status === 404 ? "notfound" : "error");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [id]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e) => e.key === "Escape" && setLightbox(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  if (status === "loading") {
    return (
      <div className="mx-auto max-w-7xl animate-pulse px-4 py-16 md:px-8">
        <div className="h-4 w-32 rounded bg-gray-200" />
        <div className="mt-6 h-10 w-2/3 rounded bg-gray-200" />
        <div className="mt-10 grid gap-8 lg:grid-cols-[320px_1fr]">
          <div className="h-80 rounded-2xl bg-[#e6f7f5]" />
          <div className="space-y-4">
            <div className="h-40 rounded-2xl bg-gray-100" />
            <div className="h-40 rounded-2xl bg-gray-100" />
          </div>
        </div>
      </div>
    );
  }

  if (status !== "ok") {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-2xl font-semibold text-[#063d3a]">
          {status === "notfound"
            ? "Case file not found"
            : "Unable to load this case file"}
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          {status === "notfound"
            ? "This case file may have been removed or the link is incorrect."
            : "Please check your connection and try again."}
        </p>
        <Link
          to="/case-studies"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0d6b61] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#084f49]"
        >
          <FaArrowLeft className="text-xs" />
          All Case Files
        </Link>
      </div>
    );
  }

  const photos = item.photographicDocumentation || [];
  const published = item.createdAt
    ? new Date(item.createdAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

  const sections = [
    {
      title: "Initial Clinical Presentation",
      icon: FaClipboardList,
      text: item.initialClinicalPresentation,
    },
    {
      title: "Documented Clinical Observations",
      icon: FaEye,
      text: item.clinicalObservations,
    },
    {
      title: "Case Management Journey",
      icon: FaRoute,
      text: item.managementJourney,
    },
    {
      title: "Challenges Encountered",
      icon: FaExclamationTriangle,
      text: item.challenges,
    },
    photos.length > 0 && { title: "Photographic Documentation", photos: true },
    {
      title: "Final Outcome",
      icon: FaFlagCheckered,
      text: item.finalOutcome,
      highlight: true,
    },
  ].filter(Boolean);

  return (
    <div className="w-full bg-white">
      {/* Header */}
      <section className="w-full border-b border-[#edf4f2] bg-white px-4 py-10 md:px-6 md:py-14">
        <div className="mx-auto max-w-7xl md:px-2">
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0d6b61] transition hover:gap-3"
          >
            <FaArrowLeft className="text-xs" />
            All Case Files
          </Link>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#0d6b61]">
            AquaHari Case Files
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#063d3a] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
              Case ID: {item.caseId}
            </span>
            <span className="flex items-center gap-2 rounded-full border border-[#b9dfda] bg-white px-4 py-1.5 text-xs font-semibold text-[#0d6b61]">
              <CategoryIcon category={item.category} />
              {item.category}
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-semibold tracking-wide text-[#063d3a] md:text-5xl">
            {item.species}
          </h1>
        </div>
      </section>

      {/* Body */}
      <main className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:px-8 md:py-14 lg:grid-cols-[320px_1fr]">
        {/* Sidebar */}
        <aside className="lg:sticky lg:top-40 lg:self-start">
          <div className="overflow-hidden rounded-2xl border border-[#d9ece8] bg-white shadow-sm">
            {photos[0] && (
              <img
                src={photos[0]}
                alt={item.species}
                className="h-52 w-full object-cover"
              />
            )}

            <div className="p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0d6b61]">
                Case at a glance
              </p>

              <dl className="mt-4 space-y-4 text-sm">
                <Fact label="Case ID" value={item.caseId} />
                <Fact label="Species" value={item.species} />
                <Fact label="Category" value={item.category} />
                {published && <Fact label="Published" value={published} />}
              </dl>

              <div className="mt-5 border-t border-[#edf4f2] pt-4">
                <p className="mb-2 text-xs font-semibold text-gray-400">
                  In this case file
                </p>
                <ol className="space-y-1.5 text-sm text-[#063d3a]">
                  {sections.map((s, i) => (
                    <li key={s.title}>
                      <a
                        href={`#section-${i + 1}`}
                        className="transition hover:text-[#0d6b61]"
                      >
                        {String(i + 1).padStart(2, "0")} · {s.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </aside>

        {/* Content */}
        <div className="space-y-6">
          {sections.map((s, i) => (
            <section
              key={s.title}
              id={`section-${i + 1}`}
              className={`scroll-mt-40 rounded-2xl border p-6 md:p-8 ${
                s.highlight
                  ? "border-[#b9dfda] bg-white shadow-sm"
                  : "border-[#d9ece8] bg-white shadow-sm"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e6f7f5] text-[#0d6b61]">
                  {s.photos ? <FaImages /> : <s.icon />}
                </span>
                <div>
                  <p className="text-[11px] font-bold tracking-widest text-[#0d6b61]">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h2 className="text-lg font-semibold text-[#063d3a] md:text-xl">
                    {s.title}
                  </h2>
                </div>
              </div>

              {s.photos ? (
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => setLightbox(true)}
                    className="block w-full overflow-hidden rounded-xl bg-[#f4faf9]"
                  >
                    <img
                      src={photos[photoIndex]}
                      alt={`${item.species} photo ${photoIndex + 1}`}
                      className="max-h-[520px] w-full object-contain"
                    />
                  </button>

                  {photos.length > 1 && (
                    <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
                      {photos.map((src, n) => (
                        <button
                          key={src}
                          onClick={() => setPhotoIndex(n)}
                          className={`h-16 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                            n === photoIndex
                              ? "border-[#0d6b61]"
                              : "border-transparent opacity-70 hover:opacity-100"
                          }`}
                        >
                          <img
                            src={src}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <p className="mt-5 whitespace-pre-line text-[15px] leading-8 text-gray-700">
                  {s.text}
                </p>
              )}
            </section>
          ))}
        </div>
      </main>

      {/* Related */}
      {related.length > 0 && (
        <section className="border-t border-[#d9ece8] bg-white px-4 py-12 md:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-2xl font-semibold text-[#063d3a]">
              More in {item.category}
            </h2>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r._id}
                  to={`/case-studies/${encodeURIComponent(r.caseId)}`}
                  className="group flex items-center gap-4 rounded-xl border border-[#d9ece8] bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  {r.photographicDocumentation?.[0] ? (
                    <img
                      src={r.photographicDocumentation[0]}
                      alt=""
                      className="h-16 w-16 shrink-0 rounded-lg object-cover"
                    />
                  ) : (
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-[#e6f7f5] text-xl text-[#0d6b61]">
                      <CategoryIcon category={r.category} />
                    </span>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-[#0d6b61]">
                      {r.caseId}
                    </p>
                    <p className="truncate font-semibold text-[#063d3a]">
                      {r.species}
                    </p>
                  </div>
                  <FaArrowRight className="text-xs text-[#0d6b61] transition group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
          onClick={() => setLightbox(false)}
        >
          <button
            aria-label="Close"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <FaTimes />
          </button>
          <img
            src={photos[photoIndex]}
            alt=""
            className="max-h-full max-w-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}

function Fact({ label, value }) {
  return (
    <div>
      <dt className="text-xs text-gray-400">{label}</dt>
      <dd className="mt-0.5 font-medium text-[#063d3a]">{value}</dd>
    </div>
  );
}
