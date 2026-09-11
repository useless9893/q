"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Sparkles,
  Trophy,
  Share2,
  ArrowRight,
  BookOpen,
  Award,
  Zap,
  HelpCircle,
  Clock,
  Layers,
  Check,
} from "lucide-react";
import {
  GKQuestion,
  GKCategory,
  GKLanguage,
  getGKQuestions,
} from "@/data/gk-questions";
import { cn } from "@/lib/utils";
import { SITE_CONFIG } from "@/lib/constants";

interface GKQuizEngineProps {
  initialLanguage: GKLanguage;
}

type SelectedCategory = GKCategory | "Mixed";

interface UserAnswer {
  questionId: string;
  selectedIndex: number;
  isCorrect: boolean;
}

const QUIZ_SIZE = 10;

export function GKQuizEngine({ initialLanguage }: GKQuizEngineProps) {
  const [selectedCategory, setSelectedCategory] = useState<SelectedCategory>("Mixed");
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState<boolean>(false);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [isQuizComplete, setIsQuizComplete] = useState<boolean>(false);
  const [showReview, setShowReview] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  const isHindi = initialLanguage === "hindi";

  // Categories list
  const categories: { id: SelectedCategory; label: string; icon: string }[] = [
    { id: "Mixed", label: isHindi ? "मिश्रित प्रश्न (Mixed)" : "All / Mixed", icon: "⚡" },
    { id: "History", label: isHindi ? "इतिहास (History)" : "History", icon: "🏛️" },
    { id: "Geography", label: isHindi ? "भूगोल (Geography)" : "Geography", icon: "🌍" },
    { id: "Science", label: isHindi ? "सामान्य विज्ञान (Science)" : "Science", icon: "🔬" },
  ];

  // Questions pool for active category & language (sliced to 10 questions)
  const activeQuestions = useMemo(() => {
    const pool = getGKQuestions(initialLanguage, selectedCategory);
    return pool.slice(0, QUIZ_SIZE);
  }, [initialLanguage, selectedCategory]);

  const currentQuestion: GKQuestion | undefined = activeQuestions[currentIndex];

  const totalQuestions = activeQuestions.length;
  const score = userAnswers.filter((a) => a.isCorrect).length;
  const progressPercent =
    totalQuestions > 0 ? ((currentIndex + 1) / totalQuestions) * 100 : 0;
  const accuracyPercent =
    totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;

  // Handle category switch
  const handleCategoryChange = (category: SelectedCategory) => {
    setSelectedCategory(category);
    setCurrentIndex(0);
    setSelectedOption(null);
    setHasAnswered(false);
    setUserAnswers([]);
    setIsQuizComplete(false);
    setShowReview(false);
  };

  // Handle option click
  const handleOptionSelect = (index: number) => {
    if (hasAnswered || !currentQuestion) return;

    const isCorrect = index === currentQuestion.correctAnswer;
    setSelectedOption(index);
    setHasAnswered(true);

    setUserAnswers((prev) => [
      ...prev,
      {
        questionId: currentQuestion.id,
        selectedIndex: index,
        isCorrect,
      },
    ]);
  };

  // Handle next question or finish
  const handleNext = () => {
    if (currentIndex + 1 < totalQuestions) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setHasAnswered(false);
    } else {
      setIsQuizComplete(true);
    }
  };

  // Restart quiz
  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setHasAnswered(false);
    setUserAnswers([]);
    setIsQuizComplete(false);
    setShowReview(false);
  };

  // Share score on WhatsApp
  const handleWhatsAppShare = () => {
    const pageUrl = `${SITE_CONFIG.url}/gk/${initialLanguage}`;
    const message = isHindi
      ? `🧠 मैंने क्वेश्चनबोध (QuestionBodh) GK क्विज में ${score}/${totalQuestions} (${accuracyPercent}%) अंक प्राप्त किए! क्या आप मुझसे बेहतर स्कोर कर सकते हैं? खेलें: ${pageUrl}`
      : `🧠 I scored ${score}/${totalQuestions} (${accuracyPercent}%) on the QuestionBodh GK Quiz! Can you beat my score? Test your knowledge here: ${pageUrl}`;

    const waUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  // Copy link
  const handleCopyLink = () => {
    const pageUrl = `${SITE_CONFIG.url}/gk/${initialLanguage}`;
    navigator.clipboard.writeText(pageUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // Performance Badge evaluation
  const getPerformanceMessage = () => {
    if (accuracyPercent >= 90) {
      return {
        badge: isHindi ? "अद्भुत प्रतिभा! GK चैंपियन 🏆" : "Outstanding! GK Champion 🏆",
        description: isHindi
          ? "आपकी सामान्य ज्ञान की तैयारी शीर्ष स्तर की है। सभी प्रतियोगी परीक्षाओं के लिए शानदार प्रदर्शन!"
          : "Exceptional mastery! Your general awareness and conceptual clarity are competitive exam ready.",
        color: "text-brand-gold",
      };
    }
    if (accuracyPercent >= 70) {
      return {
        badge: isHindi ? "शानदार प्रदर्शन! 🌟" : "Great Knowledge! 🌟",
        description: isHindi
          ? "बहुत अच्छा प्रयास! आप अधिकांश मूल सिद्धांतों से भली-भांति परिचित हैं।"
          : "Very strong performance! You possess sound fundamentals across core GK topics.",
        color: "text-success",
      };
    }
    if (accuracyPercent >= 50) {
      return {
        badge: isHindi ? "अच्छा प्रयास! अभ्यास जारी रखें 📚" : "Good Effort! Keep Practicing 📚",
        description: isHindi
          ? "सराहनीय प्रयास। व्याख्याओं को ध्यानपूर्वक पढ़ें और निरंतर पुनरावलोकन करें।"
          : "Solid attempt. Review the detailed explanations below to cement recurring facts.",
        color: "text-warning",
      };
    }
    return {
      badge: isHindi ? "सीखते रहिए! निरंतर अभ्यास सफलता की कुंजी है 💪" : "Keep Learning! Practice Makes Perfect 💪",
      description: isHindi
        ? "चिंता न करें! सामान्य ज्ञान अभ्यास से ही सशक्त होता है। पुनः प्रयास करें।"
        : "Don't worry! Consistent practice is the secret to building high-speed GK retention.",
      color: "text-info",
    };
  };

  const performance = getPerformanceMessage();
  const optionLetters = ["A", "B", "C", "D"];

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      {/* Top Controls: Language Switcher + Category Filters */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-bg-card/80 border border-border-subtle shadow-md">
        {/* Language Selection Pill Toggle */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            {isHindi ? "भाषा / Language:" : "Language:"}
          </span>
          <div className="inline-flex p-1 rounded-xl bg-bg-body border border-border-subtle">
            <Link
              href="/gk/english"
              className={cn(
                "px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-fast flex items-center gap-1.5",
                !isHindi
                  ? "bg-brand-gold text-brand-navy shadow-sm"
                  : "text-text-secondary hover:text-text-primary"
              )}
            >
              <span>🇬🇧 English</span>
            </Link>
            <Link
              href="/gk/hindi"
              className={cn(
                "px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-fast flex items-center gap-1.5",
                isHindi
                  ? "bg-brand-gold text-brand-navy shadow-sm"
                  : "text-text-secondary hover:text-text-primary"
              )}
            >
              <span>🇮🇳 हिन्दी</span>
            </Link>
          </div>
        </div>

        {/* Live Score Counter in Header */}
        <div className="flex items-center gap-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-brand-navy-light/80 text-brand-gold border border-brand-gold/30">
            <Zap className="w-3.5 h-3.5 text-brand-gold" aria-hidden="true" />
            <span>
              {isHindi ? "वर्तमान अंक" : "Current Score"}: <strong>{score}</strong> /{" "}
              {userAnswers.length}
            </span>
          </div>
        </div>
      </div>

      {/* Category Filter Buttons */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3" role="tablist" aria-label="GK Categories">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleCategoryChange(cat.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-fast cursor-pointer select-none",
                isActive
                  ? "bg-brand-gold text-brand-navy shadow-glow scale-[1.02]"
                  : "bg-bg-card border border-border-subtle text-text-secondary hover:text-text-primary hover:border-brand-gold/40 hover:bg-brand-navy-light/30"
              )}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Quiz Body: Either Interactive Card OR Results Screen */}
      {!isQuizComplete && currentQuestion ? (
        <div className="p-1 rounded-[2rem] bg-gradient-to-b from-brand-navy-light/60 to-bg-card border border-border-default shadow-2xl">
          <div className="p-6 sm:p-8 lg:p-10 rounded-[calc(2rem-0.25rem)] bg-bg-card shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)] space-y-6 sm:space-y-8">
            {/* Header: Progress Bar & Question Tracker */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <span className="font-semibold text-brand-gold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  {isHindi ? "प्रश्न" : "Question"} {currentIndex + 1} {isHindi ? "का" : "of"}{" "}
                  {totalQuestions}
                </span>
                <span className="text-text-muted">
                  {currentQuestion.category} • {isHindi ? "10 प्रश्न सत्र" : "10-Question Session"}
                </span>
              </div>

              {/* Smooth Progress Bar */}
              <div
                className="w-full h-2 rounded-full bg-bg-body overflow-hidden border border-border-subtle"
                role="progressbar"
                aria-valuenow={progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full bg-gradient-to-r from-brand-gold to-brand-gold-light transition-all duration-500 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Question Text (Large & High Contrast) */}
            <div className="py-2">
              <h2 className="font-outfit text-xl sm:text-2xl lg:text-3xl font-bold text-brand-white leading-snug tracking-tight">
                {currentQuestion.question}
              </h2>
            </div>

            {/* 4 Multiple-Choice Options Grid */}
            <div
              className="grid grid-cols-1 gap-3.5"
              role="radiogroup"
              aria-label="Answer options"
            >
              {currentQuestion.options.map((option, index) => {
                const isSelected = selectedOption === index;
                const isCorrect = index === currentQuestion.correctAnswer;

                let optionStyle =
                  "border-border-subtle bg-bg-body/70 text-text-primary hover:border-brand-gold/50 hover:bg-brand-navy-light/40";
                let badgeStyle = "bg-brand-navy-light border-border-subtle text-text-secondary";

                if (hasAnswered) {
                  if (isCorrect) {
                    optionStyle =
                      "border-success bg-success/15 text-success font-semibold shadow-[0_0_15px_rgba(34,197,94,0.2)]";
                    badgeStyle = "bg-success text-brand-navy border-success";
                  } else if (isSelected && !isCorrect) {
                    optionStyle =
                      "border-error bg-error/15 text-error font-semibold shadow-[0_0_15px_rgba(239,68,68,0.2)]";
                    badgeStyle = "bg-error text-brand-white border-error";
                  } else {
                    optionStyle = "border-border-subtle/50 bg-bg-body/30 text-text-muted opacity-60";
                  }
                }

                return (
                  <button
                    key={index}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    disabled={hasAnswered}
                    onClick={() => handleOptionSelect(index)}
                    className={cn(
                      "w-full flex items-center justify-between p-4 sm:p-5 rounded-xl border text-left text-sm sm:text-base transition-all duration-fast cursor-pointer select-none active:scale-[0.99]",
                      optionStyle
                    )}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={cn(
                          "w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 border transition-colors",
                          badgeStyle
                        )}
                      >
                        {optionLetters[index]}
                      </span>
                      <span className="leading-relaxed">{option}</span>
                    </div>

                    {/* Status Icon Indicator */}
                    {hasAnswered && (
                      <div className="shrink-0 ml-3">
                        {isCorrect && (
                          <CheckCircle2 className="w-5 h-5 text-success animate-in zoom-in-50 duration-fast" />
                        )}
                        {isSelected && !isCorrect && (
                          <XCircle className="w-5 h-5 text-error animate-in zoom-in-50 duration-fast" />
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Answer Explanation Box (Reveals smoothly once answered) */}
            {hasAnswered && (
              <div className="p-5 rounded-2xl bg-brand-navy-light/50 border border-brand-gold/30 text-sm space-y-2 animate-in fade-in slide-in-from-bottom-2 duration-normal">
                <div className="flex items-center gap-2 text-brand-gold font-bold text-xs uppercase tracking-wider">
                  <BookOpen className="w-4 h-4" />
                  <span>{isHindi ? "विस्तृत व्याख्या (Explanation)" : "Detailed Explanation"}</span>
                </div>
                <p className="text-text-secondary leading-relaxed text-sm">
                  {currentQuestion.explanation}
                </p>
              </div>
            )}

            {/* Bottom Actions Bar */}
            <div className="pt-4 border-t border-border-subtle flex items-center justify-between">
              <div className="text-xs text-text-muted">
                {isHindi ? "सटीक उत्तर:" : "Correct so far:"}{" "}
                <strong className="text-brand-gold">{score}</strong> / {totalQuestions}
              </div>

              {hasAnswered && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-gold text-brand-navy font-bold text-sm hover:bg-brand-gold-light active:scale-95 transition-all duration-fast shadow-glow cursor-pointer animate-in fade-in duration-fast"
                >
                  <span>
                    {currentIndex + 1 === totalQuestions
                      ? isHindi
                        ? "परिणाम देखें"
                        : "Finish & See Results"
                      : isHindi
                      ? "अगला प्रश्न"
                      : "Next Question"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Results Screen */
        <div className="p-1 rounded-[2rem] bg-gradient-to-b from-brand-navy-light/60 to-bg-card border border-border-default shadow-2xl animate-in zoom-in-95 duration-normal">
          <div className="p-6 sm:p-10 rounded-[calc(2rem-0.25rem)] bg-bg-card text-center space-y-8">
            {/* Trophy Icon */}
            <div className="w-20 h-20 mx-auto rounded-3xl bg-brand-gold/15 border border-brand-gold/40 flex items-center justify-center shadow-glow">
              <Trophy className="w-10 h-10 text-brand-gold animate-bounce" />
            </div>

            {/* Score & Badge Headline */}
            <div className="space-y-3">
              <span className={cn("text-lg sm:text-xl font-extrabold", performance.color)}>
                {performance.badge}
              </span>
              <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-brand-white">
                {score} / {totalQuestions}{" "}
                <span className="text-text-muted text-xl sm:text-3xl font-normal">
                  ({accuracyPercent}%)
                </span>
              </h2>
              <p className="text-sm sm:text-base text-text-secondary max-w-lg mx-auto leading-relaxed">
                {performance.description}
              </p>
            </div>

            {/* Performance Stats Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 max-w-xl mx-auto text-center">
              <div className="p-3.5 rounded-xl bg-bg-body/70 border border-border-subtle">
                <span className="text-xs text-text-muted block">
                  {isHindi ? "कुल प्रश्न" : "Attempted"}
                </span>
                <span className="text-lg font-bold text-text-primary">{totalQuestions}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-success/10 border border-success/30">
                <span className="text-xs text-success block">
                  {isHindi ? "सही उत्तर" : "Correct"}
                </span>
                <span className="text-lg font-bold text-success">{score}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-error/10 border border-error/30">
                <span className="text-xs text-error block">
                  {isHindi ? "गलत उत्तर" : "Wrong"}
                </span>
                <span className="text-lg font-bold text-error">{totalQuestions - score}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-brand-navy-light border border-border-subtle">
                <span className="text-xs text-brand-gold block">
                  {isHindi ? "सटीकता" : "Accuracy"}
                </span>
                <span className="text-lg font-bold text-brand-gold">{accuracyPercent}%</span>
              </div>
            </div>

            {/* CTAs: WhatsApp Share + Restart Quiz + Copy Link */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-4">
              <button
                type="button"
                onClick={handleWhatsAppShare}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm shadow-md active:scale-95 transition-all cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>{isHindi ? "व्हाट्सएप पर स्कोर शेयर करें" : "Share Score on WhatsApp"}</span>
              </button>

              <button
                type="button"
                onClick={handleRestart}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-navy-light hover:bg-brand-navy-light/80 border border-border-subtle text-brand-white font-semibold text-sm active:scale-95 transition-all cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 text-brand-gold" />
                <span>{isHindi ? "दोबारा खेलें" : "Play Again"}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyLink}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-bg-body hover:bg-bg-card border border-border-subtle text-text-secondary hover:text-text-primary text-sm active:scale-95 transition-all cursor-pointer"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-4 h-4 text-success" />
                    <span className="text-success">{isHindi ? "कॉपी हो गया!" : "Copied!"}</span>
                  </>
                ) : (
                  <span>{isHindi ? "लिंक कॉपी करें" : "Copy Link"}</span>
                )}
              </button>
            </div>

            {/* Answer Review Accordion Toggle */}
            <div className="pt-6 border-t border-border-subtle text-left">
              <button
                type="button"
                onClick={() => setShowReview((prev) => !prev)}
                className="w-full flex items-center justify-between p-4 rounded-xl bg-bg-body/60 hover:bg-bg-body border border-border-subtle text-sm font-semibold text-text-primary transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-brand-gold" />
                  {isHindi ? "सभी प्रश्नों और उत्तरों की समीक्षा करें" : "Review All Questions & Explanations"}
                </span>
                <span className="text-brand-gold text-xs">{showReview ? "▲ Hide" : "▼ Show"}</span>
              </button>

              {showReview && (
                <div className="mt-4 space-y-4 animate-in fade-in duration-normal">
                  {activeQuestions.map((q, qIndex) => {
                    const ans = userAnswers.find((a) => a.questionId === q.id);
                    const isUserCorrect = ans?.isCorrect ?? false;

                    return (
                      <div
                        key={q.id}
                        className={cn(
                          "p-4 sm:p-5 rounded-xl border text-sm space-y-2.5",
                          isUserCorrect
                            ? "border-success/30 bg-success/5"
                            : "border-error/30 bg-error/5"
                        )}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-semibold text-text-primary">
                            {qIndex + 1}. {q.question}
                          </p>
                          <span
                            className={cn(
                              "text-xs px-2 py-0.5 rounded-full font-bold shrink-0",
                              isUserCorrect
                                ? "bg-success/20 text-success"
                                : "bg-error/20 text-error"
                            )}
                          >
                            {isUserCorrect
                              ? isHindi
                                ? "सही"
                                : "Correct"
                              : isHindi
                              ? "गलत"
                              : "Wrong"}
                          </span>
                        </div>

                        <div className="text-xs space-y-1 text-text-secondary">
                          <p>
                            <span className="font-semibold text-text-muted">
                              {isHindi ? "आपका उत्तर:" : "Your Answer:"}
                            </span>{" "}
                            {ans !== undefined
                              ? q.options[ans.selectedIndex]
                              : isHindi
                              ? "अनुत्तरित"
                              : "Not answered"}
                          </p>
                          {!isUserCorrect && (
                            <p className="text-success font-medium">
                              <span className="font-semibold">
                                {isHindi ? "सही उत्तर:" : "Correct Answer:"}
                              </span>{" "}
                              {q.options[q.correctAnswer]}
                            </p>
                          )}
                        </div>

                        <p className="text-xs text-text-muted pt-1 border-t border-border-subtle/60 leading-relaxed">
                          <strong className="text-text-secondary">
                            {isHindi ? "व्याख्या:" : "Explanation:"}
                          </strong>{" "}
                          {q.explanation}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
