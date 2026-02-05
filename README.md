# 🚒 System Zarządzania Gotowością Bojową "Morawa" (Grafik OSP)

![Status](https://img.shields.io/badge/Status-Production%20(U%C5%BCytkowana)-success)
![Role](https://img.shields.io/badge/Role-Naczelnik_OSP-blue)
![Stack](https://img.shields.io/badge/Tech-React_19_%7C_Firebase_%7C_Tailwind-orange)

## 📌 O Projekcie
Dedykowana aplikacja webowa typu PWA (Progressive Web App) stworzona dla **Ochotniczej Straży Pożarnej w Szopienicach**. System służy do planowania dyżurów stacjonarnych i zarządzania zasobami ludzkimi w jednostce miejskiej.

### 🛑 Problem (Przed wdrożeniem)
Jednostka korzystała z **Arkuszy Google (Google Sheets)**. Rozwiązanie to było:
* **Uciążliwe:** Naczelnik musiał ręcznie analizować wiersze i kolumny, by sprawdzić obsadę.
* **Niewygodne (Bad UX):** Edycja małych komórek na ekranie smartfona była frustrująca dla strażaków.
* **Staromodne:** Brak automatyzacji i powiadomień nie przystawał do standardów XXI wieku.

### ✅ Rozwiązanie
Zaprojektowałem i wdrożyłem system, który:
1.  **Automatyzuje walidację:** Algorytm sam sprawdza, czy na zmianie jest **Dowódca (D)** i **Kierowca (K)**.
2.  **Jest Mobile-First:** Interfejs zaprojektowany pod obsługę kciukiem (duże przyciski, czytelne statusy).
3.  **Działa w czasie rzeczywistym:** Wykorzystanie **Firebase Firestore** zapewnia natychmiastową synchronizację bez konieczności odświeżania strony.

## 🛠 Technologie
* **Frontend:** React 19 (SPA), Tailwind CSS (Dark Mode).
* **Backend:** Firebase (Firestore, Auth).
* **Hosting:** cal.pl (Frontend) + Google Cloud (Data).
* **Integracje:** Open-Meteo API (Ostrzeżenia pogodowe dla Katowic).

## 🚀 Funkcjonalności
* **Inteligentny Dashboard:** Widok "Dziś" z podziałem na 3 zmiany (Poranek, Popołudnie, Noc).
* **Meteo Alert:** Ostrzeganie przed warunkami atmosferycznymi wpływającymi na liczbę interwencji.
* **Zarządzanie Kadrami:** Baza strażaków z przypisanymi uprawnieniami.
* **Statystyki:** Automatyczne rankingi aktywności (Gamifikacja służby).

## 👨‍🚒 Wdrożenie
Aplikacja jest **aktywnie użytkowana** przez członków OSP Szopienice, zastępując całkowicie poprzedni system oparty na Excelu.

---
**Autor:** [Twoje Imię i Nazwisko] – Naczelnik OSP Szopienice
1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
