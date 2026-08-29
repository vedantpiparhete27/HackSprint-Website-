# MediFlow – Smart Hospital Queue Management System

> **A smart hospital outpatient queue management system that continuously estimates patient waiting times, handles emergencies and no-shows with priority preemption, and balances clinical workloads between doctors in real time.**

---

## 🌟 Overview

Traditional hospital outpatient departments suffer from static, inaccurate appointment schedules, unexpected emergency delays, doctor workload imbalances, and unattended no-show gaps.

**MediFlow** is a modern, responsive web application engineered to solve these bottlenecks with an adaptive, real-time queue velocity engine.

---

## 🚀 Key Features

### 1. ⏱️ Continuous Dynamic Wait-Time Estimation (EWT)

- Unlike static queue clocks, waiting times are recalculated continuously:
  $$\text{EWT}_i = \text{RemainingTime}(\text{ActiveCase}) + \sum_{k \in \text{Ahead}} (\text{DoctorPace} \times \text{CaseWeight}_k)$$
- Factored by case severity (Routine, Follow-Up, Urgent, Emergency) and individual physician throughput.

### 2. 🚨 Emergency Triage Fast-Track Lane

- Immediate priority escalation jumps critical cardiac or respiratory cases directly to **Position #1**.
- Dynamically recalculates downstream waiting times for remaining patients.
- Triggers auditory and visual alerts for attending medical staff.

### 3. ⚖️ Algorithmic Doctor Workload Auto-Balancing

- Continuously calculates queue disparities and standard deviation across clinical suites.
- 1-click intelligent dispatch redistributes non-emergency patients from overloaded physicians to available doctors with matching specialization.

### 4. 🔕 No-Show Detection & Queue Re-Compression

- Unattended tokens past timeout limits are flagged instantly, eliminating idle consultation slots and moving waiting patients forward.
- Restores queue momentum instantly.

### 5. 📊 Queue Velocity & Throughput Telemetry

- Real-time tracker calculates hospital velocity in **Patients Served / Hour** and renders time-series wait-time trends over a 6-hour window.
- Historical backlog visible in real-time.

### 6. 🎨 High-End Healthcare Tech UI & Aesthetics

- Glassmorphic dark theme (`#070B14`, `#1E40AF` Medical Blue, `#14B8A6` Teal, `#F97316` Accent).
- GPU-accelerated background animations, particle drifts, and smooth Framer Motion transitions.
- Synthesized clinical chimes using the browser's Web Audio API.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 14 (App Router)](https://nextjs.org/)
- **Core**: [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer-motion.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: React Context (`AuthContext`, `QueueContext`, `ToastContext`) + LocalStorage persistence

---

## 🏥 Mock vs. Production Architecture

| Component | In This Web Application | In Production Enterprise Hospital |
| :--- | :--- | :--- |
| **Authentication** | Mock Auth Context with 1-click test credentials (Doctor, Nurse, Admin) stored in `localStorage` | OAuth 2.0 / SAML 2.0 / Active Directory / Keycloak / Epic EHR SSO |
| **Queue Engine** | In-browser reactive simulation engine running real-time mathematical formulas | Distributed backend service (e.g., Go/Node.js microservices + Redis Queue + WebSocket pub/sub) |
| **Database** | In-memory reactive state with local persistence | PostgreSQL / Cloud Firestore / HL7 FHIR-compliant Electronic Health Record (EHR) database |
| **Hardware Display** | Responsive web client with simulated roll-call tokens | Hallway LED monitors, kiosk barcode ticket scanners, and patient SMS/WhatsApp notifications |

---

## 🏃 How to Run the Project Locally

### 1. Prerequisites

- Node.js (v18.0.0 or higher)
- npm (v9.0.0 or higher)

### 2. Installation

Navigate into the project directory and install dependencies:

```bash
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your web browser.

### 4. Build for Production

To test a production build locally:

```bash
npm run build
npm run start
```

---

## 👥 Demo Credentials for Testing

Use the 1-Click Fast Login buttons on `/login` or enter any of these credentials:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Doctor** | `sarah.chen@hospital.org` | `password123` |
| **Nurse (Triage)** | `mark.reyes@hospital.org` | `password123` |
| **Administrator** | `admin@hospital.org` | `password123` |

---

## 🌐 Deployment Options

### Deploy to Vercel (Recommended)

1. Push this repository to GitHub/GitLab.
2. Import the project into [Vercel](https://vercel.com).
3. Framework preset will automatically detect Next.js.
4. Click **Deploy**.

### Deploy with Docker

```dockerfile
FROM node:18-alpine AS runner
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```
