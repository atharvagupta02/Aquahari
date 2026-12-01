import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowRight, FaSearch, FaCamera } from "react-icons/fa";
import { API } from "../api";
import { CASE_CATEGORIES, CategoryIcon } from "./caseMeta.jsx";

export default function CaseStudies() {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");

  const loadCases = async () => {
    try {
      setLoading(true);
      setError(false);
      const { data } = await API.get("/case-files");
      setCases(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Unable to load case files", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCases();
  }, []);

  const counts = useMemo(() => {
    const map = { All: cases.length };
    CASE_CATEGORIES.forEach((c) => {
      map[c.name] = cases.filter((item) => item.category === c.name).length;
    });
    return map;
  }, [cases]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cases.filter((item) => {
      const matchCategory = active === "All" || item.category === active;
      const matchQuery =
        !q ||
        item.species?.toLowerCase().includes(q) ||
        item.caseId?.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [cases, active, query]);

  const activeCategory = CASE_CATEGORIES.find((c) => c.name === active);

  return (
    <div className="w-full bg-white">
      {/* Hero */}
      <section className="w-full border-b border-[#edf4f2] bg-white px-4 py-12 md:px-6 md:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex rounded-full bg-[#8ed1b2] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#063d3a]"
          >
            Case Studies
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-5 text-3xl font-semibold tracking-wide text-[#063d3a] sm:text-4xl md:text-6xl"
          >
            AQUAHARI CASE FILES
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-base font-medium text-[#0d6b61] md:text-xl"
          >
            Beyond Routine Care. Real Cases. Real Challenges.
          </motion.p>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-600 md:text-base">
            Rare, complicated and critical cases involving native wildlife,
            exotic animals and aquatic patients, documented from first
            presentation to final outcome.
          </p>

          {!loading && !error && (
            <div className="mt-7 inline-flex divide-x divide-[#b9dfda] overflow-hidden rounded-xl border border-[#b9dfda] bg-white/80 text-[#063d3a]">
              <div className="px-5 py-3">
                <p className="text-xl font-bold leading-none">{cases.length}</p>
                <p className="mt-1 text-[11px] text-gray-500">Case Files</p>
              </div>
              <div className="px-5 py-3">
                <p className="text-xl font-bold leading-none">
                  {CASE_CATEGORIES.length}
                </p>
                <p className="mt-1 text-[11px] text-gray-500">Categories</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-[80px] z-30 border-b border-[#d9ece8] bg-white/95 backdrop-blur-md md:top-[136px]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 md:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:pb-0">
            {["All", ...CASE_CATEGORIES.map((c) => c.name)].map((name) => {
              const isActive = active === name;
              const label =
                name === "All"
                  ? "All Cases"
                  : CASE_CATEGORIES.find((c) => c.name === name).short;

              return (
                <button
                  key={name}
                  onClick={() => setActive(name)}
                  className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? "border-[#0d6b61] bg-[#0d6b61] text-white"
                      : "border-[#d9ece8] bg-white text-[#063d3a] hover:bg-[#e6f7f5]"
                  }`}
                >
                  {label}
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-[#e6f7f5] text-[#0d6b61]"
                    }`}
                  >
                    {counts[name] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <FaSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-xs text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search species or case ID"
              className="w-full rounded-full border border-[#d9ece8] bg-white py-2.5 pl-10 pr-4 text-sm text-[#063d3a] outline-none transition placeholder:text-gray-400 focus:border-[#0d6b61]"
            />
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-14">
        {activeCategory && (
          <div className="mb-8 flex items-start gap-3 rounded-xl border border-[#d9ece8] bg-white p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#e6f7f5] text-[#0d6b61]">
              <CategoryIcon category={activeCategory.name} />
            </span>
            <div>
              <h2 className="font-semibold text-[#063d3a]">
                {activeCategory.name}
              </h2>
              <p className="mt-1 text-sm text-gray-600">
                {activeCategory.description}
              </p>
            </div>
          </div>
        )}

        {loading && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="animate-pulse overflow-hidden rounded-2xl border border-[#d9ece8]"
              >
                <div className="h-56 bg-[#e6f7f5]" />
                <div className="space-y-3 p-5">
                  <div className="h-3 w-1/3 rounded bg-gray-200" />
                  <div className="h-5 w-2/3 rounded bg-gray-200" />
                  <div className="h-3 w-full rounded bg-gray-100" />
                  <div className="h-3 w-5/6 rounded bg-gray-100" />
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="py-20 text-center">
            <p className="text-lg font-medium text-[#063d3a]">
              Unable to load case files right now.
            </p>
            <button
              onClick={loadCases}
              className="mt-5 rounded-full bg-[#0d6b61] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#084f49]"
            >
              Try again
            </button>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-lg font-medium text-[#063d3a]">
              {cases.length === 0
                ? "No case files published yet."
                : "No case files match your search."}
            </p>
            <p className="mt-1 text-sm text-gray-500">
              {cases.length === 0
                ? "Please check back soon."
                : "Try another category or a different search."}
            </p>
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <>
            <p className="mb-6 text-sm text-gray-500">
              Showing {filtered.length} of {cases.length} case files
            </p>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item, index) => (
                <CaseCard key={item._id} item={item} index={index} />
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}

function CaseCard({ item, index }) {
  const photo = item.photographicDocumentation?.[0];
  const photoCount = item.photographicDocumentation?.length || 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: Math.min(index, 5) * 0.08 }}
    >
      <Link
        to={`/case-studies/${encodeURIComponent(item.caseId)}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#d9ece8] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
      >
        <div className="relative h-56 overflow-hidden bg-gray-50">
          {photo ? (
            <img
              src={photo}
              alt={item.species}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-5xl text-[#0d6b61]/40">
              <CategoryIcon category={item.category} />
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-[#063d3a]/60 via-transparent to-transparent" />

          <span className="absolute left-4 top-4 rounded-full bg-[#8ed1b2] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#063d3a] shadow">
            {item.caseId}
          </span>

          {photoCount > 1 && (
            <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-black/50 px-2.5 py-1 text-xs text-white">
              <FaCamera className="text-[10px]" />
              {photoCount}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0d6b61]">
            <CategoryIcon category={item.category} />
            {item.category}
          </p>

          <h3 className="mt-3 text-xl font-semibold text-[#063d3a]">
            {item.species}
          </h3>

          <p className="mt-2 line-clamp-3 text-sm leading-6 text-gray-600">
            {item.initialClinicalPresentation}
          </p>

          <div className="mt-5 flex items-center justify-between border-t border-[#edf4f2] pt-4">
            <span className="text-sm font-semibold text-[#063d3a]">
              Read case file
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#8ed1b2] text-[#063d3a] transition duration-300 group-hover:rotate-45">
              <FaArrowRight className="text-xs" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
