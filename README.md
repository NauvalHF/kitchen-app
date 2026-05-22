# Recepies App - Premium Midtrans Integration

A mobile-responsive web platform built with Next.js and Supabase, featuring an end-to-end payment system integrated with the Midtrans Snap API. This project demonstrates secure server-side transaction generation, custom React state tracking hooks, and cross-platform mobile checkout behaviors.

---

## 📸 Interface Preview

### 1. Main Application Landing Page
This is the initial presentation screen where users can view gym facilities, browse available schedules, and check their current tier status before starting a checkout sequence.

![Landing Page](./screencapture-localhost-3000-2026-05-22-21_37_57.png)

### 2. Premium Checkout & Midtrans Snap Modal
When clicking "Beli Premium," the application secures a payment token server-side and mounts the responsive Midtrans overlay. On mobile devices, this seamlessly handles deep-linking redirects to local payment options like GoPay.

![Premium Payment Page](./image.png)

---

> ℹ️ **Deployment Note:** This repository is kept as a local case study and portfolio piece rather than a live production app. Because it integrates Midtrans **Sandbox Mode** (a dummy testing environment using simulated currencies for training), the checkout system is built entirely for local evaluation and security testing rather than actual public billing.

---

## 🛠️ System Architecture & Data Flow

The checkout module functions identically to a production-ready financial workflow, managing state synchronization across multiple detached runtime environments: