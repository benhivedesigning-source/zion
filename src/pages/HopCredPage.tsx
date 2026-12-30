import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FileText,
  GraduationCap,
  Info,
  Layers,
  ShieldCheck,
  Upload,
  Users,
} from 'lucide-react';
import { HOPCRED_PROJECT } from '../data/hopcredData';
import advisingImg from '../assets/images/hopcred_advising_vibrant_1798624386906.jpg';
import studentValueImg from '../assets/images/hopcred_students_advising_1798624020408.jpg';
import campusOfficeImg from '../assets/images/company_hq_architecture_1798624017662.jpg';

interface HopCredPageProps {
  onOpenQuote: () => void;
}

export const HopCredPage: React.FC<HopCredPageProps> = ({ onOpenQuote }) => {
  const [activeReviewTab, setActiveReviewTab] = useState<'overview' | 'evidence' | 'decision'>('overview');
  const [reviewState, setReviewState] = useState<'Needs review' | 'Needs more detail' | 'Reviewed'>('Needs review');
  const [activeWidgetStep, setActiveWidgetStep] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const currentReviewTab =
    HOPCRED_PROJECT.reviewTabs.find((t) => t.key === activeReviewTab) ?? HOPCRED_PROJECT.reviewTabs[0];
  const currentWidget = HOPCRED_PROJECT.widgetSteps[activeWidgetStep];

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#F4F7FB] dark:bg-[#0B1D36] text-slate-900 dark:text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Breadcrumb & Back */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <Link to="/" className="hover:text-[#1D54A6] dark:hover:text-sky-300">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/products" className="hover:text-[#1D54A6] dark:hover:text-sky-300">Products</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#1D54A6] dark:text-sky-300 font-bold">{HOPCRED_PROJECT.name}</span>
          </nav>

          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#1D54A6] dark:text-sky-300 hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Products Hub</span>
          </Link>
        </div>

        {/* Hero Stage */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="bg-gradient-to-br from-[#0B1D36] via-[#122C4F] to-[#1B3D68] rounded-[2rem] overflow-hidden text-white shadow-2xl grid grid-cols-1 lg:grid-cols-12"
        >
          <div className="lg:col-span-7 p-8 sm:p-12 space-y-6 flex flex-col justify-between">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center p-1.5">
                  <img
                    src={HOPCRED_PROJECT.symbolWhite}
                    alt="HopCred symbol"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <span className="block text-[11px] font-mono uppercase tracking-[0.18em] text-sky-300 font-bold">
                    {HOPCRED_PROJECT.industry}
                  </span>
                  <span className="block text-xs text-slate-300 font-medium">
                    {HOPCRED_PROJECT.projectType}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
                  {HOPCRED_PROJECT.name}
                </h1>
                <p className="text-xl sm:text-2xl font-semibold text-sky-300">
                  {HOPCRED_PROJECT.tagline}
                </p>
              </div>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl">
                {HOPCRED_PROJECT.overviewTitle} {HOPCRED_PROJECT.shortDesc}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                onClick={onOpenQuote}
                className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm inline-flex items-center gap-2 transition-all"
              >
                <span>Request Product Walkthrough</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-full">
            <img
              src={HOPCRED_PROJECT.heroImage}
              alt="HopCred university campus archway"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D36]/80 via-[#0B1D36]/15 to-transparent lg:bg-gradient-to-r lg:from-[#0B1D36]/60 lg:via-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs text-white/90 font-mono">
              <span>Academic Mobility · 01 — 04</span>
              <span className="px-2.5 py-1 rounded-md bg-[#0B1D36]/75 border border-white/15 backdrop-blur-sm">
                Product
              </span>
            </div>
          </div>
        </motion.div>

        {/* Project Facts & Illustrative Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOPCRED_PROJECT.highlights.map((item) => (
            <div
              key={item.label}
              className="bg-white dark:bg-[#112847] rounded-3xl p-6 border border-slate-200/80 dark:border-slate-700/60 shadow-sm space-y-1.5"
            >
              <div className="text-2xl sm:text-3xl font-extrabold font-mono text-[#1D54A6] dark:text-sky-300 tabular-nums">
                {item.value}
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">{item.label}</div>
              <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{item.note}</div>
            </div>
          ))}
        </div>

        {/* Overview, Problem Statement & Objectives */}
        <div id="overview" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white dark:bg-[#112847] rounded-3xl p-8 sm:p-10 border border-slate-200/80 dark:border-slate-700/60 shadow-lg space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#1D54A6] dark:text-sky-300 font-bold">
                Product Overview & Problem Statement
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Clarity for the team. Confidence for the student.
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {HOPCRED_PROJECT.overviewBody}
            </p>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider font-mono">
                Problem Addressed
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {HOPCRED_PROJECT.problemStatement}
              </p>
            </div>

            <blockquote className="p-6 rounded-2xl bg-[#F4F7FB] dark:bg-[#0B1D36] border border-slate-200 dark:border-slate-700/80 space-y-3">
              <p className="text-sm sm:text-base font-semibold text-[#0B1D36] dark:text-sky-100 leading-relaxed">
                “{HOPCRED_PROJECT.principleQuote}”
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-[#1D54A6] dark:text-sky-300 font-bold">
                {HOPCRED_PROJECT.principlePillars.map((pillar) => (
                  <span key={pillar}>{pillar}</span>
                ))}
              </div>
            </blockquote>
          </div>

          <div className="lg:col-span-5 bg-white dark:bg-[#112847] rounded-3xl p-8 sm:p-10 border border-slate-200/80 dark:border-slate-700/60 shadow-lg space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#1D54A6] dark:text-sky-300 font-bold">
                Product Objectives
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Key Goals & Requirements
              </h2>
            </div>

            <ul className="space-y-3.5">
              {HOPCRED_PROJECT.objectives.map((obj) => (
                <li key={obj} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-[#1D54A6] dark:text-sky-300 shrink-0 mt-1" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>

            <div className="pt-5 border-t border-slate-200 dark:border-slate-800 space-y-2 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center justify-between">
                <span className="font-mono uppercase">Product Type</span>
                <span className="font-semibold text-slate-700 dark:text-slate-200">{HOPCRED_PROJECT.projectType}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-mono uppercase">Industry</span>
                <span className="font-semibold text-slate-700 dark:text-slate-200">{HOPCRED_PROJECT.industry}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-mono uppercase">Reference App</span>
                <a
                  href={HOPCRED_PROJECT.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#1D54A6] dark:text-sky-300 hover:underline inline-flex items-center gap-1"
                >
                  Open HopCred <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Target Audience with Authentic Advising Photo */}
        <div className="space-y-8">
          <div className="bg-white dark:bg-[#112847] rounded-[2rem] overflow-hidden border border-slate-200/80 dark:border-slate-700/60 shadow-lg grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 relative min-h-[260px] bg-[#0B1D36]">
              <img
                src={advisingImg}
                alt="University academic advisor reviewing transfer credit plan with a student"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="lg:col-span-7 p-8 sm:p-10 space-y-4 flex flex-col justify-center">
              <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#1D54A6] dark:text-sky-300 font-bold">
                Who Uses HopCred
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight text-balance">
                Built for students and the academic teams supporting them.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                From prospective transfer students checking completed credits to registrars, advisors, and enrollment leaders coordinating review workflows, HopCred organizes course evidence into one clear shared view.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[GraduationCap, BookOpen, FileText, Users].map((Icon, idx) => {
              const audience = HOPCRED_PROJECT.targetAudience[idx];
              return (
                <div
                  key={audience.title}
                  className="bg-white dark:bg-[#112847] rounded-3xl p-6 border border-slate-200/80 dark:border-slate-700/60 shadow-sm space-y-3"
                >
                  <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-[#17365E] text-[#1D54A6] dark:text-sky-300 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{audience.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{audience.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* End-to-End Transfer Process */}
        <div id="how-it-works" className="scroll-mt-24 rounded-[2rem] bg-[#0B111E] dark:bg-[#0B1930] text-white p-8 sm:p-12 border border-white/[0.08] space-y-10 shadow-xl">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-[0.18em] text-sky-400 font-bold">
              How It Works
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              A more considered transfer process, end to end.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOPCRED_PROJECT.processSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-3xl bg-[#151D2C] dark:bg-[#112442] border border-white/[0.08] p-7 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <span className="text-xs font-mono text-sky-300 font-bold">{step.step}</span>
                  <h3 className="text-xl font-bold text-white">{step.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{step.description}</p>
                </div>
                <div className="pt-4 border-t border-white/[0.08] text-xs font-mono text-slate-400">
                  {step.detail}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actual Verified Modules & Scope Transparency */}
        <div id="modules" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-5">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#1D54A6] dark:text-sky-300 font-bold">
                Verified Application Functionalities
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Modules documented from the live HopCred platform
              </h2>
            </div>

            <div className="space-y-4">
              {HOPCRED_PROJECT.verifiedModules.map((mod) => (
                <div
                  key={mod.title}
                  className="bg-white dark:bg-[#112847] rounded-2xl p-6 border border-slate-200/80 dark:border-slate-700/60 shadow-sm space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <Layers className="w-4 h-4 text-[#1D54A6] dark:text-sky-300 shrink-0" />
                      <span>{mod.title}</span>
                    </h3>
                    <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-300 font-semibold">
                      {mod.status}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {mod.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-5">
            <div className="bg-white dark:bg-[#112847] rounded-3xl p-7 border border-slate-200/80 dark:border-slate-700/60 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-[#1D54A6] dark:text-sky-300 text-xs font-mono uppercase tracking-wider font-bold">
                <Info className="w-4 h-4" />
                <span>Scope & Verification Notes</span>
              </div>
              <ul className="space-y-3">
                {HOPCRED_PROJECT.scopeNotes.map((note) => (
                  <li key={note} className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {note}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white dark:bg-[#112847] rounded-3xl p-7 border border-slate-200/80 dark:border-slate-700/60 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-[#1D54A6] dark:text-sky-300 text-xs font-mono uppercase tracking-wider font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>Why HopCred?</span>
              </div>
              {HOPCRED_PROJECT.whyBenefits.map((b) => (
                <div key={b.num} className="pt-2 border-t border-slate-100 dark:border-slate-800 first:border-t-0 first:pt-0">
                  <div className="text-xs font-mono text-[#1D54A6] dark:text-sky-300 font-bold">{b.num}</div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">{b.title}</div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">{b.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Illustrative Workflows from HopCred */}
        <div id="walkthrough" className="scroll-mt-24 space-y-8">
          <div className="space-y-2 max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#1D54A6] dark:text-sky-300 font-bold">
              Interactive Illustrative Walkthrough
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Course comparison, advisor review, and guided student intake
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Examples below reproduce the illustrative workflows shown on the live HopCred application. They do not represent official credit awards or final institutional decisions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Transcript Parsing + Course Comparison */}
            <div className="lg:col-span-6 bg-white dark:bg-[#112847] rounded-3xl p-7 sm:p-8 border border-slate-200/80 dark:border-slate-700/60 shadow-lg space-y-6">
              <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800 pb-3">
                <span>STRUCTURED RECORD · {HOPCRED_PROJECT.illustrativeTranscript.recordId}</span>
                <span className="text-[#1D54A6] dark:text-sky-300 font-bold">ILLUSTRATIVE</span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {HOPCRED_PROJECT.illustrativeTranscript.institution}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {HOPCRED_PROJECT.illustrativeTranscript.studentLabel} · {HOPCRED_PROJECT.illustrativeTranscript.totalCredits} total credits
                </p>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800 rounded-2xl bg-[#F4F7FB] dark:bg-[#0B1D36] border border-slate-200/80 dark:border-slate-700/60 px-4">
                {HOPCRED_PROJECT.illustrativeTranscript.courses.map((course) => (
                  <div key={course.code} className="py-3 flex items-center justify-between gap-3 text-sm">
                    <div>
                      <span className="font-mono text-xs font-bold text-[#1D54A6] dark:text-sky-300 mr-2">
                        {course.code}
                      </span>
                      <span className="font-medium text-slate-800 dark:text-slate-200">{course.title}</span>
                    </div>
                    <div className="text-xs font-mono text-slate-600 dark:text-slate-300 whitespace-nowrap">
                      {course.credits} cr · {course.grade}
                    </div>
                  </div>
                ))}
              </div>

              {/* Side-by-side comparison */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-[#F4F7FB] dark:bg-[#0B1D36] border border-slate-200/80 dark:border-slate-700/60 space-y-1.5">
                  <span className="text-[11px] font-mono uppercase text-slate-500 dark:text-slate-400">
                    Previously completed
                  </span>
                  <div className="font-mono text-xs font-bold text-[#1D54A6] dark:text-sky-300">
                    {HOPCRED_PROJECT.illustrativeComparison.source.code}
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {HOPCRED_PROJECT.illustrativeComparison.source.title}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300">
                    {HOPCRED_PROJECT.illustrativeComparison.source.meta}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#F4F7FB] dark:bg-[#0B1D36] border border-[#1D54A6]/30 dark:border-sky-400/30 space-y-1.5">
                  <span className="text-[11px] font-mono uppercase text-[#1D54A6] dark:text-sky-300">
                    Destination program
                  </span>
                  <div className="font-mono text-xs font-bold text-[#1D54A6] dark:text-sky-300">
                    {HOPCRED_PROJECT.illustrativeComparison.destination.code}
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {HOPCRED_PROJECT.illustrativeComparison.destination.title}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300">
                    {HOPCRED_PROJECT.illustrativeComparison.destination.meta}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-300">
                {HOPCRED_PROJECT.illustrativeComparison.evidence.map((ev) => (
                  <span key={ev} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1D54A6] dark:text-sky-300" />
                    {ev}
                  </span>
                ))}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {HOPCRED_PROJECT.illustrativeComparison.suggestionNote}
              </p>
            </div>

            {/* Interactive Advisor Review Workspace */}
            <div className="lg:col-span-6 bg-white dark:bg-[#112847] rounded-3xl p-7 sm:p-8 border border-slate-200/80 dark:border-slate-700/60 shadow-lg flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                  <div>
                    <span className="text-[11px] font-mono uppercase text-slate-500 dark:text-slate-400 block">
                      Advisor workspace · Transfer case 0842
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      CS 210 → CS 120
                    </h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-[#0B1D36] border border-slate-200 dark:border-slate-700 text-xs font-mono font-bold text-[#1D54A6] dark:text-sky-300">
                    {reviewState}
                  </span>
                </div>

                {/* Review Tabs */}
                <div className="flex flex-wrap gap-2" role="tablist" aria-label="Review details">
                  {HOPCRED_PROJECT.reviewTabs.map((tab) => (
                    <button
                      key={tab.key}
                      role="tab"
                      aria-selected={activeReviewTab === tab.key}
                      onClick={() => setActiveReviewTab(tab.key as 'overview' | 'evidence' | 'decision')}
                      className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                        activeReviewTab === tab.key
                          ? 'bg-[#1D54A6] text-white'
                          : 'bg-[#F4F7FB] dark:bg-[#0B1D36] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="p-5 rounded-2xl bg-[#F4F7FB] dark:bg-[#0B1D36] border border-slate-200/80 dark:border-slate-700/60 space-y-2">
                  <div className="text-xs font-mono uppercase text-[#1D54A6] dark:text-sky-300 font-bold">
                    {currentReviewTab.label}
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    {currentReviewTab.text}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => setReviewState('Needs more detail')}
                    className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    Needs more detail
                  </button>
                  <button
                    onClick={() => setReviewState('Reviewed')}
                    className="px-4 py-2.5 rounded-xl bg-[#0B1D36] dark:bg-[#38BDF8] text-white dark:text-[#061326] text-xs font-bold hover:opacity-90 transition-opacity"
                  >
                    Mark reviewed
                  </button>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  This action records a review state only; it does not award credit.
                </p>
              </div>

              {/* Embedded University Transfer Guide Stepper Preview */}
              <div className="pt-5 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-500 dark:text-slate-400">EMBEDDED TRANSFER GUIDE</span>
                  <span className="text-[#1D54A6] dark:text-sky-300 font-bold">STEP {currentWidget.num} / 04</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {HOPCRED_PROJECT.widgetSteps.map((ws, idx) => (
                    <button
                      key={ws.num}
                      onClick={() => setActiveWidgetStep(idx)}
                      className={`py-2 rounded-lg text-xs font-mono font-bold transition-colors ${
                        activeWidgetStep === idx
                          ? 'bg-[#1D54A6] text-white'
                          : 'bg-[#F4F7FB] dark:bg-[#0B1D36] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {ws.num}
                    </button>
                  ))}
                </div>
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#F4F7FB] dark:bg-[#0B1D36] border border-slate-200/80 dark:border-slate-700/60">
                  <Upload className="w-4 h-4 text-[#1D54A6] dark:text-sky-300 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">{currentWidget.title}</div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                      {currentWidget.desc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Business Value & Outcomes with Visual Headers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-[#112847] rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-700/60 shadow-lg flex flex-col">
            <div className="h-44 overflow-hidden relative bg-[#0B1D36]">
              <img
                src={studentValueImg}
                alt="Transfer student planning academic pathway with advisor"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D36]/80 via-[#0B1D36]/20 to-transparent" />
              <h3 className="absolute bottom-4 left-7 text-xl font-extrabold text-white">Value for Students</h3>
            </div>
            <div className="p-8 space-y-4">
              <ul className="space-y-3">
                {HOPCRED_PROJECT.outcomesForStakeholders.students.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                    <ArrowRight className="w-4 h-4 text-[#1D54A6] dark:text-sky-300 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="bg-white dark:bg-[#112847] rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-700/60 shadow-lg flex flex-col">
            <div className="h-44 overflow-hidden relative bg-[#0B1D36]">
              <img
                src={campusOfficeImg}
                alt="Modern university and institutional administration building"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D36]/80 via-[#0B1D36]/20 to-transparent" />
              <h3 className="absolute bottom-4 left-7 text-xl font-extrabold text-white">Value for Educational Institutions</h3>
            </div>
            <div className="p-8 space-y-4">
              <ul className="space-y-3">
                {HOPCRED_PROJECT.outcomesForStakeholders.institutions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                    <ArrowRight className="w-4 h-4 text-[#1D54A6] dark:text-sky-300 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* HopCred FAQs */}
        <div id="faqs" className="scroll-mt-24 bg-white dark:bg-[#112847] rounded-3xl p-8 sm:p-10 border border-slate-200/80 dark:border-slate-700/60 shadow-sm space-y-6">
          <div className="space-y-1.5">
            <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#1D54A6] dark:text-sky-300 font-bold">
              Frequently Asked Questions
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Clear answers for your next step.
            </h2>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {HOPCRED_PROJECT.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-4">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left font-bold text-sm sm:text-base text-slate-900 dark:text-white"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#1D54A6] dark:text-sky-300 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
