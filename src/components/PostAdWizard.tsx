"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Trash2,
  CheckCircle2,
  Share2,
  LocateFixed,
  Loader2,
  AlertCircle,
  Eye,
  PlusCircle,
} from "lucide-react";
import { CATEGORIES, getCategory } from "@/lib/categories";
import { KERALA_DISTRICTS, findCoords, findDistrict, findNearestPlace } from "@/lib/locations";
import { compressImageFile } from "@/lib/imageUtils";
import { formatInrPrice, nearvoStore } from "@/lib/store";
import { fmt } from "@/lib/i18n";
import { ItemCondition, Listing, ListingAttributes } from "@/lib/types";
import { useApp } from "./AppProvider";

const TOTAL_STEPS = 4;

export function PostAdWizard() {
  const { lang, t, currentUser, userLocation } = useApp();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState(1);
  const [categorySlug, setCategorySlug] = useState("used-electronics");
  const [images, setImages] = useState<string[]>([]);
  const [compressing, setCompressing] = useState(false);

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [priceUnit, setPriceUnit] = useState("");
  const [description, setDescription] = useState("");
  const [condition, setCondition] = useState<ItemCondition>("used");
  const [attrs, setAttrs] = useState<ListingAttributes>({});

  const [districtSlug, setDistrictSlug] = useState(userLocation?.districtSlug || "kozhikode");
  const [area, setArea] = useState("");
  const [pinCoords, setPinCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [pinning, setPinning] = useState(false);

  const [sellerName, setSellerName] = useState(currentUser?.name || "");
  const [phone, setPhone] = useState(currentUser?.phone || "");

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [created, setCreated] = useState<{ listing: Listing; note?: string } | null>(null);

  const activeCategory = getCategory(categorySlug) || CATEGORIES[0];
  const activeDistrict = findDistrict(districtSlug) || KERALA_DISTRICTS[0];

  const updateAttr = (key: keyof ListingAttributes, val: string) => {
    setAttrs((prev) => ({ ...prev, [key]: val }));
  };

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setError(null);
    const remaining = 10 - images.length;
    if (remaining <= 0) {
      setError("You can upload a maximum of 10 photos.");
      return;
    }

    setCompressing(true);
    try {
      const slice = Array.from(files).slice(0, remaining);
      const compressed = await Promise.all(slice.map((f) => compressImageFile(f)));
      setImages((prev) => [...prev, ...compressed].slice(0, 10));
    } catch {
      setError("Could not process one of the selected images. Please try another photo.");
    } finally {
      setCompressing(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  function movePhoto(index: number, delta: number) {
    const nextIdx = index + delta;
    if (nextIdx < 0 || nextIdx >= images.length) return;
    const copy = [...images];
    [copy[index], copy[nextIdx]] = [copy[nextIdx], copy[index]];
    setImages(copy);
  }

  function removePhoto(index: number) {
    setImages((prev) => prev.filter((_, i) => i !== index));
  }

  function pinGpsLocation() {
    if (!navigator.geolocation) {
      setError(t.locationUnsupported);
      return;
    }
    setPinning(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const nearest = findNearestPlace(pos.coords.latitude, pos.coords.longitude);
        setDistrictSlug(nearest.district.slug);
        setArea(nearest.label.split(",")[0]);
        setPinCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setPinning(false);
      },
      () => {
        setError(t.locationDenied);
        setPinning(false);
      },
      { timeout: 8000 }
    );
  }

  function validateStep(currentStep: number): string | null {
    if (currentStep === 1) {
      if (!categorySlug) return "Please pick a category.";
    }
    if (currentStep === 3) {
      if (title.trim().length < 5) return "Please enter a clear title (at least 5 characters).";
      if (!price || Number(price) <= 0) return "Please enter a valid price greater than 0.";
      if (description.trim().length < 15) {
        return "Please add a short description (at least 15 characters).";
      }
      if (activeCategory.formType === "vehicles" && !attrs.year) {
        return "Please enter the model year.";
      }
      if (activeCategory.formType === "plots" && !attrs.areaSize) {
        return "Please enter the plot/property size (cent or sqft).";
      }
      if (activeCategory.formType === "tuition" && !attrs.subject) {
        return "Please enter the subject or class type.";
      }
    }
    if (currentStep === 4) {
      if (area.trim().length < 2) return "Please enter your area or town name.";
      if (sellerName.trim().length < 2) return "Please enter your name.";
      const digits = phone.replace(/\D/g, "");
      if (digits.length < 10) return "Please enter a valid 10-digit WhatsApp/phone number.";
    }
    return null;
  }

  function goNext() {
    const err = validateStep(step);
    if (err) {
      setError(err);
      return;
    }
    setError(null);
    setStep((s) => Math.min(TOTAL_STEPS, s + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goBack() {
    setError(null);
    setStep((s) => Math.max(1, s - 1));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const err = validateStep(4);
    if (err) {
      setError(err);
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const coords = pinCoords || findCoords(activeDistrict.name, area);
      const digits = phone.replace(/\D/g, "");
      const waNumber = digits.length === 10 ? `91${digits}` : digits;
      const defaultUnit =
        activeCategory.formType === "tuition"
          ? "/ month"
          : activeCategory.formType === "services" && attrs.chargeType
          ? attrs.chargeType === "per_visit"
            ? "/ visit"
            : attrs.chargeType === "per_day"
            ? "/ day"
            : attrs.chargeType === "per_shift"
            ? "/ shift"
            : "/ month"
          : "";
      const unitLabel = priceUnit.trim() || defaultUnit;

      const fallbackImg =
        activeCategory.formType === "vehicles"
          ? categorySlug === "cars"
            ? "/samples/car.svg"
            : "/samples/bike.svg"
          : activeCategory.formType === "electronics"
          ? "/samples/electronics.svg"
          : activeCategory.formType === "plots"
          ? "/samples/plot.svg"
          : activeCategory.formType === "tuition"
          ? "/samples/tuition.svg"
          : categorySlug === "furniture"
          ? "/samples/furniture.svg"
          : "/samples/service.svg";

      const sellerId = currentUser?.id || `seller-${waNumber.slice(-10)}`;

      const { listing, moderationNote } = nearvoStore.createListing({
        title: title.trim(),
        description: description.trim(),
        category: activeCategory.slug,
        categoryLabel: activeCategory.name,
        district: activeDistrict.name,
        city: activeDistrict.name,
        area: area.trim(),
        lat: coords.lat,
        lng: coords.lng,
        price: Number(price),
        priceLabel: formatInrPrice(Number(price), unitLabel),
        condition: activeCategory.group === "product" ? condition : undefined,
        images: images.length > 0 ? images : [fallbackImg],
        phone: phone.trim(),
        whatsapp: waNumber,
        sellerId,
        sellerName: sellerName.trim(),
        sellerType: activeCategory.group === "service" ? "Service Provider" : "Individual",
        verified: false,
        attributes: attrs,
      });

      setCreated({ listing, note: moderationNote });
    } catch {
      setError("Could not publish your ad. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function resetWizard() {
    setCreated(null);
    setStep(1);
    setImages([]);
    setTitle("");
    setPrice("");
    setPriceUnit("");
    setDescription("");
    setAttrs({});
    setArea("");
    setPinCoords(null);
    setError(null);
  }

  // Success Screen with Share on WhatsApp
  if (created) {
    const shareUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/listing/${created.listing.slug}`
        : `https://nearvo.in/listing/${created.listing.slug}`;
    const waShareText = encodeURIComponent(
      `${created.listing.title} — ${created.listing.priceLabel} (${created.listing.area}, ${created.listing.district})\n${shareUrl}`
    );

    return (
      <div className="max-w-xl mx-auto px-4 py-14 text-center">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
          <CheckCircle2 className="w-16 h-16 text-limeGreen mx-auto mb-4" />
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy">
            {t.successTitle}
          </h1>
          <p className="text-slate-600 mt-2 text-sm">
            {created.listing.status === "pending" ? t.successPending : t.successLive}
          </p>
          {created.note && (
            <p className="mt-2 text-xs text-sunsetOrange bg-amberGold/15 rounded-xl px-3 py-2 inline-block">
              Note: {created.note}
            </p>
          )}

          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={`https://wa.me/?text=${waShareText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5a] text-white font-bold px-5 py-3 rounded-xl text-sm shadow transition"
            >
              <Share2 className="w-4 h-4" />
              {t.shareOnWhatsapp}
            </a>
            <Link
              href={`/listing/${created.listing.slug}`}
              className="inline-flex items-center justify-center gap-2 bg-navy hover:bg-electricPurple text-white font-bold px-5 py-3 rounded-xl text-sm transition"
            >
              <Eye className="w-4 h-4" />
              {t.viewMyAd}
            </Link>
          </div>

          <button
            type="button"
            onClick={resetWizard}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-magenta hover:underline"
          >
            <PlusCircle className="w-4 h-4" />
            {t.postAnother}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-8 shadow-sm">
        {/* Heading + Progress */}
        <div className="mb-6">
          <div className="flex items-center justify-between gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-navy">{t.postTitle}</h1>
            <span className="text-xs font-bold text-electricPurple bg-electricPurple/10 px-2.5 py-1 rounded-full shrink-0">
              {fmt(t.stepOf, { step, total: TOTAL_STEPS })}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">{t.postSubtitle}</p>
          <div className="mt-4 h-2 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-brand-gradient transition-all duration-300"
              style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
            />
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-5 flex items-start gap-2 rounded-xl bg-magenta/10 border border-magenta/30 px-4 py-3 text-xs font-semibold text-[#a50050]"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-magenta" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* STEP 1: Category */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="font-bold text-navy text-base">{t.category}</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {CATEGORIES.map((cat) => {
                  const selected = categorySlug === cat.slug;
                  return (
                    <button
                      key={cat.slug}
                      type="button"
                      onClick={() => {
                        setCategorySlug(cat.slug);
                        setError(null);
                      }}
                      className={`p-3.5 rounded-2xl border text-left transition ${
                        selected
                          ? "bg-navy text-white border-navy shadow-md"
                          : "bg-slate-50 hover:bg-white border-slate-200 hover:border-magenta text-navy"
                      }`}
                    >
                      <p className="font-bold text-xs sm:text-sm">
                        {lang === "ml" ? cat.nameMl : cat.name}
                      </p>
                      <p
                        className={`text-[10px] mt-0.5 ${
                          selected ? "text-amberGold" : "text-slate-400"
                        }`}
                      >
                        {lang === "ml" ? cat.groupLabelMl : cat.groupLabel}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: Photos (up to 10, preview, reorder, delete) */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-navy text-base">{t.photosLabel}</h2>
                <span className="text-xs font-bold text-slate-400">{images.length}/10</span>
              </div>
              <p className="text-xs text-slate-500">{t.photosHint}</p>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => handleFiles(e.target.files)}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={compressing || images.length >= 10}
                className="w-full py-8 rounded-2xl border-2 border-dashed border-slate-300 hover:border-magenta bg-slate-50 flex flex-col items-center justify-center gap-2 text-navy transition disabled:opacity-50"
              >
                {compressing ? (
                  <Loader2 className="w-7 h-7 text-magenta animate-spin" />
                ) : (
                  <Camera className="w-7 h-7 text-magenta" />
                )}
                <span className="text-sm font-bold">
                  {compressing ? "Compressing photos..." : t.addPhotos}
                </span>
                <span className="text-[11px] text-slate-400">
                  Optional — JPG, PNG or WebP
                </span>
              </button>

              {images.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {images.map((src, idx) => (
                    <div
                      key={`${idx}-${src.slice(-12)}`}
                      className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-100 aspect-square"
                    >
                      <img src={src} alt={`Upload ${idx + 1}`} className="w-full h-full object-cover" />
                      {idx === 0 && (
                        <span className="absolute top-1.5 left-1.5 bg-navy text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                          Cover
                        </span>
                      )}
                      <div className="absolute bottom-1.5 inset-x-1.5 flex items-center justify-between gap-1">
                        <div className="flex gap-1">
                          <button
                            type="button"
                            onClick={() => movePhoto(idx, -1)}
                            disabled={idx === 0}
                            aria-label={t.moveLeft}
                            className="p-1.5 rounded-lg bg-white/95 text-navy disabled:opacity-30 shadow"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => movePhoto(idx, 1)}
                            disabled={idx === images.length - 1}
                            aria-label={t.moveRight}
                            className="p-1.5 rounded-lg bg-white/95 text-navy disabled:opacity-30 shadow"
                          >
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removePhoto(idx)}
                          aria-label={t.removePhoto}
                          className="p-1.5 rounded-lg bg-red-600 text-white shadow"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* STEP 3: Title, Price, Description & Category-Specific Fields */}
          {step === 3 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-navy mb-1">{t.adTitleLabel} *</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., LG Washing Machine 6.5kg or Maths Tuition"
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-magenta"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-navy mb-1">{t.adPriceLabel} *</label>
                  <input
                    type="number"
                    min={0}
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="e.g., 14500"
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-magenta"
                  />
                </div>
                {activeCategory.group === "product" ? (
                  <div>
                    <label className="block text-xs font-bold text-navy mb-1">{t.condition}</label>
                    <div className="grid grid-cols-2 gap-2">
                      {(["used", "new"] as ItemCondition[]).map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setCondition(c)}
                          className={`py-2.5 rounded-xl text-xs font-bold border transition ${
                            condition === c
                              ? "bg-navy text-white border-navy"
                              : "bg-slate-50 text-navy border-slate-200"
                          }`}
                        >
                          {c === "new" ? t.conditionNew : t.conditionUsed}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-bold text-navy mb-1">Rate Unit (optional)</label>
                    <input
                      type="text"
                      value={priceUnit}
                      onChange={(e) => setPriceUnit(e.target.value)}
                      placeholder="/ visit, / day, / month"
                      className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-magenta"
                    />
                  </div>
                )}
              </div>

              {/* Category-Specific Fields */}
              {activeCategory.formType === "vehicles" && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <p className="sm:col-span-2 text-xs font-extrabold text-navy uppercase tracking-wider">
                    Vehicle Details
                  </p>
                  <input
                    type="number"
                    placeholder="Year (e.g., 2021) *"
                    value={attrs.year || ""}
                    onChange={(e) => updateAttr("year", e.target.value)}
                    className="rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:border-magenta"
                  />
                  <input
                    type="text"
                    placeholder="KM driven (e.g., 28,000 km)"
                    value={attrs.kmDriven || ""}
                    onChange={(e) => updateAttr("kmDriven", e.target.value)}
                    className="rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:border-magenta"
                  />
                  <select
                    value={attrs.fuel || ""}
                    onChange={(e) => updateAttr("fuel", e.target.value)}
                    className="rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:border-magenta"
                  >
                    <option value="">Fuel Type</option>
                    <option value="Petrol">Petrol</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Electric">Electric</option>
                    <option value="CNG">CNG / Hybrid</option>
                  </select>
                  <select
                    value={attrs.transmission || ""}
                    onChange={(e) => updateAttr("transmission", e.target.value)}
                    className="rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:border-magenta"
                  >
                    <option value="">Transmission</option>
                    <option value="Manual">Manual</option>
                    <option value="Automatic">Automatic</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Owner count (e.g., 1st Owner)"
                    value={attrs.ownerCount || ""}
                    onChange={(e) => updateAttr("ownerCount", e.target.value)}
                    className="sm:col-span-2 rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:border-magenta"
                  />
                </div>
              )}

              {activeCategory.formType === "electronics" && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <p className="sm:col-span-2 text-xs font-extrabold text-navy uppercase tracking-wider">
                    Device / Appliance Details
                  </p>
                  <input
                    type="text"
                    placeholder="Brand (e.g., Apple, LG, Samsung)"
                    value={attrs.brand || ""}
                    onChange={(e) => updateAttr("brand", e.target.value)}
                    className="rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:border-magenta"
                  />
                  <input
                    type="text"
                    placeholder="Model (e.g., iPhone 14 / 6.5kg)"
                    value={attrs.model || ""}
                    onChange={(e) => updateAttr("model", e.target.value)}
                    className="rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:border-magenta"
                  />
                  <input
                    type="text"
                    placeholder="Storage / RAM (if relevant)"
                    value={attrs.storageRam || ""}
                    onChange={(e) => updateAttr("storageRam", e.target.value)}
                    className="rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:border-magenta"
                  />
                  <select
                    value={attrs.billBox || ""}
                    onChange={(e) => updateAttr("billBox", e.target.value)}
                    className="rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:border-magenta"
                  >
                    <option value="">Bill / Box available?</option>
                    <option value="yes">Yes — Bill / Box available</option>
                    <option value="no">No</option>
                  </select>
                </div>
              )}

              {activeCategory.formType === "plots" && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <p className="sm:col-span-2 text-xs font-extrabold text-navy uppercase tracking-wider">
                    Plot / Property Details
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      placeholder="Size *"
                      value={attrs.areaSize || ""}
                      onChange={(e) => updateAttr("areaSize", e.target.value)}
                      className="w-2/3 rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:border-magenta"
                    />
                    <select
                      value={attrs.areaUnit || "cent"}
                      onChange={(e) => updateAttr("areaUnit", e.target.value)}
                      className="w-1/3 rounded-xl border border-slate-300 px-2 py-2 text-sm bg-white"
                    >
                      <option value="cent">Cent</option>
                      <option value="sqft">Sq.ft</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    placeholder="Property type (Residential / Commercial)"
                    value={attrs.propertyType || ""}
                    onChange={(e) => updateAttr("propertyType", e.target.value)}
                    className="rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:border-magenta"
                  />
                  <input
                    type="text"
                    placeholder="Road access (e.g., Tarred 12 ft road)"
                    value={attrs.roadAccess || ""}
                    onChange={(e) => updateAttr("roadAccess", e.target.value)}
                    className="sm:col-span-2 rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:border-magenta"
                  />
                </div>
              )}

              {activeCategory.formType === "tuition" && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <p className="sm:col-span-2 text-xs font-extrabold text-navy uppercase tracking-wider">
                    Tuition / Class Details
                  </p>
                  <input
                    type="text"
                    placeholder="Subject / Skill (e.g., Maths, Dance) *"
                    value={attrs.subject || ""}
                    onChange={(e) => updateAttr("subject", e.target.value)}
                    className="rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:border-magenta"
                  />
                  <input
                    type="text"
                    placeholder="Class level (e.g., Classes 8–12)"
                    value={attrs.classLevel || ""}
                    onChange={(e) => updateAttr("classLevel", e.target.value)}
                    className="rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:border-magenta"
                  />
                  <select
                    value={attrs.mode || ""}
                    onChange={(e) => updateAttr("mode", e.target.value)}
                    className="rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:border-magenta"
                  >
                    <option value="">Mode (Online / Offline)</option>
                    <option value="offline">Offline / In-person</option>
                    <option value="online">Online</option>
                    <option value="both">Both Online &amp; Offline</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Fee per month (e.g., ₹1,500)"
                    value={attrs.feePerMonth || ""}
                    onChange={(e) => updateAttr("feePerMonth", e.target.value)}
                    className="rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:border-magenta"
                  />
                </div>
              )}

              {activeCategory.formType === "services" && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <p className="sm:col-span-2 text-xs font-extrabold text-navy uppercase tracking-wider">
                    Service Details
                  </p>
                  <input
                    type="text"
                    placeholder="Experience (e.g., 5 years)"
                    value={attrs.experienceYears || ""}
                    onChange={(e) => updateAttr("experienceYears", e.target.value)}
                    className="rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:border-magenta"
                  />
                  <select
                    value={attrs.chargeType || ""}
                    onChange={(e) => updateAttr("chargeType", e.target.value)}
                    className="rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:border-magenta"
                  >
                    <option value="">Charge type</option>
                    <option value="per_visit">Per visit</option>
                    <option value="per_day">Per day</option>
                    <option value="per_shift">Per shift</option>
                    <option value="per_month">Per month</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Service areas (e.g., Manjeri, Malappuram)"
                    value={attrs.serviceAreas || ""}
                    onChange={(e) => updateAttr("serviceAreas", e.target.value)}
                    className="sm:col-span-2 rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:border-magenta"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-navy mb-1">{t.adDescLabel} *</label>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Share condition, usage, warranty, availability, or key details..."
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-magenta"
                />
              </div>
            </div>
          )}

          {/* STEP 4: Area/Location pin, Name, WhatsApp */}
          {step === 4 && (
            <div className="space-y-4">
              <button
                type="button"
                onClick={pinGpsLocation}
                disabled={pinning}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-navy/5 hover:bg-navy/10 border border-navy/15 text-xs font-bold text-navy transition"
              >
                {pinning ? (
                  <Loader2 className="w-4 h-4 animate-spin text-magenta" />
                ) : (
                  <LocateFixed className="w-4 h-4 text-magenta" />
                )}
                {pinCoords ? "GPS Location Pinned ✓ (Tap to update)" : t.useMyLocation}
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-navy mb-1">{t.districtLabel} *</label>
                  <select
                    value={districtSlug}
                    onChange={(e) => {
                      setDistrictSlug(e.target.value);
                      setPinCoords(null);
                    }}
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-magenta"
                  >
                    {KERALA_DISTRICTS.map((d) => (
                      <option key={d.slug} value={d.slug}>
                        {lang === "ml" ? d.nameMl : d.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-navy mb-1">{t.areaLabel} *</label>
                  <input
                    type="text"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder={`e.g., ${activeDistrict.towns[0]?.name || "Town name"}`}
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-magenta"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-navy mb-1">{t.yourNameLabel} *</label>
                  <input
                    type="text"
                    value={sellerName}
                    onChange={(e) => setSellerName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-magenta"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-navy mb-1">{t.whatsappLabel} *</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 9XXXXXXXXX"
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-magenta"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step Navigation */}
          <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
            {step > 1 ? (
              <button
                type="button"
                onClick={goBack}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-navy hover:bg-slate-50 transition"
              >
                <ChevronLeft className="w-4 h-4" />
                {t.prevStep}
              </button>
            ) : (
              <div />
            )}

            {step < TOTAL_STEPS ? (
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-magenta hover:bg-electricPurple text-white text-sm font-bold shadow-md transition"
              >
                {t.nextStep}
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-magenta hover:bg-electricPurple text-white text-sm font-bold shadow-md transition disabled:opacity-60"
              >
                <PlusCircle className="w-4 h-4" />
                {submitting ? t.submittingAd : t.submitAd}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
