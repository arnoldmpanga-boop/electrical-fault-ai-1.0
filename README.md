# ⚡ ElectroFault AI — Electrical Machine Fault Diagnosis System

A complete AI-powered web application for diagnosing faults in electrical machines, appliances, and circuits.

---

## 📁 Project Structure

```
electro-fault-ai/
├── index.html          ← Homepage
├── diagnose.html       ← Structured fault diagnosis tool
├── chat.html           ← AI chat assistant
├── history.html        ← Diagnosis history
├── about.html          ← About page
├── netlify.toml        ← Netlify deployment config
├── css/
│   └── style.css       ← All styles
└── js/
    ├── main.js         ← Shared utilities & navigation
    ├── diagnose.js     ← Expert system + AI diagnosis logic
    ├── chat.js         ← AI chat engine
    └── history.js      ← History management
```

---

## 🚀 Deploying to Netlify (Step-by-Step)

### Option A — Drag & Drop (Easiest)
1. Go to [netlify.com](https://netlify.com) and sign up / log in
2. On your dashboard, find the **"Deploy manually"** section
3. Drag and drop the entire `electro-fault-ai` folder onto the page
4. Your site will be live in seconds at a URL like `random-name.netlify.app`
5. You can rename it under **Site Settings → Change site name**

### Option B — GitHub Deploy (Best for updates)
1. Create a GitHub account at [github.com](https://github.com)
2. Create a new repository and upload this folder
3. In Netlify: **Add new site → Import from Git → Connect GitHub**
4. Select your repo — Netlify auto-deploys every time you push changes

---

## 🤖 Enabling the AI (Anthropic API Key)

The AI chat and AI diagnosis use the **Anthropic Claude API**.

### Getting your free API key:
1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Sign up for a free account
3. Go to **API Keys → Create Key**
4. Copy your key (starts with `sk-ant-...`)

### Adding your key to the project:
Open `js/chat.js` and `js/diagnose.js`. In both files, find the fetch call:

```javascript
const response = await fetch('https://api.anthropic.com/v1/messages', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'x-api-key': 'YOUR_API_KEY_HERE',   // ← Add this line
    'anthropic-version': '2023-06-01'
  },
  ...
```

> ⚠ **Note:** For a final year project demo, putting the key in the frontend JS is acceptable.
> For a production app, you would use a backend server to keep the key secret.

### Works without an API key too!
The **Diagnose page** has a built-in expert system with 50+ fault patterns that works completely offline — no API key needed. The AI chat requires the key.

---

## 🔧 Devices & Faults Covered

| Device | Faults Covered |
|--------|---------------|
| AC/DC Motors | Winding short, bearing failure, single phasing, overload, broken rotor bars |
| Transformers | Insulation failure, overloading, core saturation |
| Generators | AVR fault, residual magnetism loss, speed/frequency issues |
| Home Appliances | Compressor failure, heating element, capacitor fault, drum motor |
| Industrial Equipment | Phase imbalance, overload, harmonic distortion |
| Wiring & Circuits | Earth leakage, short circuit, overloaded circuit |

---

## 📱 Features

- ✅ AI-powered conversational diagnosis (chat)
- ✅ Structured symptom-based expert system (diagnose page)
- ✅ Sensor measurement input (voltage, current, temperature, frequency)
- ✅ Confidence scoring for each diagnosis
- ✅ Step-by-step repair instructions
- ✅ Safety warnings on every diagnosis
- ✅ Diagnosis history (saved in browser)
- ✅ Mobile responsive design
- ✅ Works offline (expert system)
- ✅ No server or database required

---

## 🎓 Final Year Project Notes

This project demonstrates:
- **Expert System Design** — rule-based fault matching with symptom pattern recognition
- **AI Integration** — large language model API integration for natural language diagnosis
- **Frontend Engineering** — responsive SPA without any framework
- **Electrical Engineering Knowledge** — IEC/IEEE-aligned fault classification

---

Built with ❤ for Electrical Engineering Final Year Project
