# PSU MediQueue Design System

A concise design specification for the **PSU MediQueue** student clinic appointment system (React + Tailwind CSS).

---

## 1. Color Palette

| Role | Token / Hex | Usage |
| :--- | :--- | :--- |
| **Primary (Brand)** | `#1240AB` | Primary actions (e.g., *Book Queue*, *Confirm Booking*), active service/date/time pills, key data highlights |
| **Success / Status** | `#50C878` | Secondary positive actions (e.g., *View Queue Status*, *Update / Book Another*), active/confirmed states |
| **Highlight / Accent** | `#FFD700` | Section labels on dark surfaces (e.g., *Clinic Reminder*, *Quick Actions*), attention cues |
| **Soft Surface / Tint** | `#E6E6FA` | Subtle hover backgrounds on bordered secondary buttons |
| **App Background** | `#F6F7FA` | Main light page canvas |
| **Card Surface** | `#FFFFFF` | Primary light content cards, form containers, secondary buttons |
| **Dark Surface** | `#14161B` | High-contrast feature cards (e.g., *Quick Actions*, *Clinic Reminder*), primary text on light backgrounds |
| **Secondary Text** | `#333333` | Supporting copy, uppercase micro-labels, form hints |
| **Muted / Border** | `#C0C0C0` | Dividers, card borders (`border-[#C0C0C0]/60`), secondary text on dark surfaces |

---

## 2. Typography & Fonts

### Font Families
* **Primary UI Font (Sans-serif):** `Inter`, `system-ui`, `-apple-system`, `sans-serif` (Tailwind default `font-sans`)
  * Used for headings, body copy, button labels, and form controls.
* **Metadata / Data Font (Monospace):** `JetBrains Mono`, `ui-monospace`, `SFMono-Regular`, `monospace` (Tailwind `font-mono`)
  * Used for uppercase section eyebrows, role indicators, dates, time slots, and clinic metadata.

### Type Scale & Hierarchy

| Element | Tailwind Classes | Weight | Tracking / Case |
| :--- | :--- | :--- | :--- |
| **Page Title (`<h1>`)** | `text-3xl` (30px) | `font-bold` (700) | `tracking-tight` |
| **Card Heading (`<h2>`)** | `text-2xl` (24px) | `font-bold` (700) | `tracking-tight` |
| **Key Value / Service** | `text-lg` (18px) | `font-bold` (700) | Normal |
| **Body Copy (`<p>`)** | `text-sm` – `text-base` (14–16px) | `font-normal` (400) | `leading-relaxed` |
| **Button Label** | `text-sm` (14px) | `font-semibold` (600) / `font-medium` (500) | Normal |
| **Eyebrow / Label** | `text-xs` (12px) | `font-normal` (400) | `font-mono uppercase tracking-widest` |

---

## 3. Spacing & Layout

### Page & Container Grid
* **Viewport Padding:** `px-6 py-10` on `<section>` wrappers with `min-h-[100dvh]`.
* **Max Content Width:**
  * Portal / Home: `max-w-5xl mx-auto`
  * Active Queue / Two-Column Detail: `max-w-4xl mx-auto`
  * Empty State / Single Card: `max-w-3xl mx-auto`
* **Asymmetric Split Layouts:**
  * Home Screen: `grid gap-6 md:grid-cols-[1.2fr_0.8fr]`
  * Queue Status: `grid gap-6 md:grid-cols-[1.15fr_0.85fr]`

### Component Spacing
* **Section Gap:** `mt-8` (32px) between header/back navigation and main content grid.
* **Header Bottom Separation:** `pb-6 border-b border-[#C0C0C0]/60`.
* **Card Padding:** `p-8` (32px) on primary cards; `p-4` (16px) on nested detail tiles (`<dl>` items).
* **Grid & Element Gaps:**
  * Between cards: `gap-6` (24px)
  * Between nested tiles / form fields: `gap-4` (16px)
  * Between action buttons: `gap-3` (12px)

### Button Padding
* **Primary / CTA Buttons:** `px-5 py-3` (20px horizontal, 12px vertical)
* **Secondary / Back Buttons:** `px-4 py-2` (16px horizontal, 8px vertical)

---

## 4. Borders, Radius & Elevation

* **Card Border Radius:** `rounded-[30px]`
* **Button & Inner Tile Radius:** `rounded-[15px]`
* **Standard Card Shadow:** `shadow-[0_2px_12px_rgba(0,0,0,0.06)]`
* **Interaction States:**
  * Primary / Success buttons: `transition hover:brightness-95 active:translate-y-[-1px]`
  * Secondary light buttons: `transition hover:bg-[#E6E6FA]/50`
  * Secondary dark buttons: `transition hover:bg-white/10`