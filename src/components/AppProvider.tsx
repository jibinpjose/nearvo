"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { Language, SellerProfile, UserLocation } from "@/lib/types";
import { TranslationDict, translations } from "@/lib/i18n";
import { findDistrict, findNearestPlace } from "@/lib/locations";
import { nearvoStore } from "@/lib/store";

interface AppContextValue {
  lang: Language;
  setLang: (l: Language) => void;
  t: TranslationDict;
  userLocation: UserLocation | null;
  setDistrictLocation: (districtSlug: string) => void;
  clearLocation: () => void;
  detectLocation: () => void;
  locating: boolean;
  locationError: string | null;
  currentUser: SellerProfile | null;
  refreshUser: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const LANG_KEY = "nearvo_lang_v1";
const LOC_KEY = "nearvo_loc_v1";

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("en");
  const [userLocation, setUserLocationState] = useState<UserLocation | null>(null);
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<SellerProfile | null>(null);

  useEffect(() => {
    try {
      const savedLang = window.localStorage.getItem(LANG_KEY) as Language | null;
      if (savedLang === "en" || savedLang === "ml") {
        setLangState(savedLang);
        document.documentElement.lang = savedLang;
      }
      const savedLoc = window.localStorage.getItem(LOC_KEY);
      if (savedLoc) {
        setUserLocationState(JSON.parse(savedLoc));
      } else {
        // Default reference point: Kozhikode center so distances always show immediately
        const def = findDistrict("kozhikode");
        if (def) {
          setUserLocationState({
            lat: def.lat,
            lng: def.lng,
            label: def.name,
            districtSlug: def.slug,
            isGps: false,
          });
        }
      }
    } catch {
      // Ignore storage errors
    }
    setCurrentUser(nearvoStore.getCurrentUser());
  }, []);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    if (typeof window !== "undefined") {
      document.documentElement.lang = next;
      try {
        window.localStorage.setItem(LANG_KEY, next);
      } catch {
        // ignore
      }
    }
  }, []);

  const saveLocation = useCallback((loc: UserLocation | null) => {
    setUserLocationState(loc);
    setLocationError(null);
    if (typeof window !== "undefined") {
      try {
        if (loc) window.localStorage.setItem(LOC_KEY, JSON.stringify(loc));
        else window.localStorage.removeItem(LOC_KEY);
      } catch {
        // ignore
      }
    }
  }, []);

  const setDistrictLocation = useCallback(
    (districtSlug: string) => {
      if (districtSlug === "all") {
        saveLocation(null);
        return;
      }
      const d = findDistrict(districtSlug);
      if (!d) return;
      saveLocation({
        lat: d.lat,
        lng: d.lng,
        label: d.name,
        districtSlug: d.slug,
        isGps: false,
      });
    },
    [saveLocation]
  );

  const clearLocation = useCallback(() => {
    saveLocation(null);
  }, [saveLocation]);

  const detectLocation = useCallback(() => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setLocationError(translations[lang].locationUnsupported);
      return;
    }
    setLocating(true);
    setLocationError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const nearest = findNearestPlace(latitude, longitude);
        saveLocation({
          lat: latitude,
          lng: longitude,
          label: nearest.label,
          districtSlug: nearest.district.slug,
          isGps: true,
        });
        setLocating(false);
      },
      () => {
        setLocationError(translations[lang].locationDenied);
        setLocating(false);
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  }, [lang, saveLocation]);

  const refreshUser = useCallback(() => {
    setCurrentUser(nearvoStore.getCurrentUser());
  }, []);

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        t: translations[lang],
        userLocation,
        setDistrictLocation,
        clearLocation,
        detectLocation,
        locating,
        locationError,
        currentUser,
        refreshUser,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return ctx;
}
