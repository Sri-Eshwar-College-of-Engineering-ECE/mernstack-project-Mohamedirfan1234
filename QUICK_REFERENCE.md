# ⚡ Quick Reference Guide

## 🚀 Start Commands

### Frontend
```bash
cd d:\Smart_Gateway-iot\frontend
npm run dev
```
**URL:** http://localhost:5173

### Python Bridge (Optional)
```bash
cd d:\Smart_Gateway-iot\esp32
python serial_bridge.py
```

### Backend (If needed)
```bash
cd d:\Smart_Gateway-iot\backend
npm run dev
```

---

## 🔑 Test Credentials

### Demo Account
- **Email:** demo@smartgateway.com
- **Password:** demo123456

### Create New Account
- Go to http://localhost:5173
- Click "Sign Up"
- Enter details
- Auto-redirects to Login

---

## 📱 Application Routes

### Public (No Auth)
- `/` - Landing Page
- `/login` - Login Form
- `/signup` - Signup Form

### Protected (Auth Required)
- `/home` - Home Dashboard
- `/esp32` - Live Monitor
- `/security` - Security Info
- `/settings` - Settings

---

## 🎯 Key Features to Demo

### 1. Security Demo Modal
**Location:** Home page  
**Button:** "Security Demo"  
**Shows:** Without Security vs With Security

### 2. Live Data
**Location:** Live Monitor page  
**Features:**
- Real-time updates (10s)
- Encryption badges
- USB Bridge indicator
- Charts

### 3. Dual-Layer Security
**Location:** Security Info page  
**Shows:**
- Layer 1: AES-256
- Layer 2: JWT
- Flow diagram

---

## 🔧 Troubleshooting

### Frontend Won't Start
```bash
cd frontend
npm install
npm run dev
```

### Python Bridge Error
```bash
pip install pyserial requests colorama
python serial_bridge.py
```

### Login Not Working
- Check Firebase config
- Clear browser cache (Ctrl+Shift+Delete)
- Try incognito mode

### No Data Showing
- Check Python bridge is running
- Check ESP32 is connected
- Check Firebase Console

---

## 🎨 Color Themes

- **Landing:** Blue (#3B82F6)
- **Home:** Indigo/Purple (#6366F1, #A855F7)
- **Live Monitor:** Slate/Blue
- **Security Info:** Slate/Indigo

---

## 📊 Navigation Links

1. **Home** 🏠 - `/home`
2. **Live Monitor** 📊 - `/esp32`
3. **Security Info** 🔒 - `/security`
4. **Settings** ⚙️ - `/settings`

---

## 🔐 Security Features

### AES-256 Encryption
- **Key Size:** 256 bits
- **Mode:** CBC
- **Hash:** SHA-256
- **Location:** ESP32 device

### JWT Authentication
- **Provider:** Firebase
- **Storage:** localStorage
- **Validation:** On every request
- **Expiry:** Automatic

---

## 🎬 Presentation Checklist

### Before Demo
- [ ] Frontend running
- [ ] Python bridge running (optional)
- [ ] Browser open to landing page
- [ ] Logged out
- [ ] Test credentials ready

### During Demo
- [ ] Show landing page
- [ ] Login smoothly
- [ ] Click Security Demo
- [ ] Navigate to Live Monitor
- [ ] Show Security Info
- [ ] Demonstrate smooth transitions

---

## 📞 Emergency Commands

### Kill All Node Processes
```bash
taskkill /F /IM node.exe
```

### Clear npm Cache
```bash
npm cache clean --force
```

### Reinstall Dependencies
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Reset Firebase Auth
- Firebase Console → Authentication
- Delete test users
- Create new ones

---

## 💡 Pro Tips

### For Best Demo
1. ✅ Use full-screen browser (F11)
2. ✅ Close unnecessary tabs
3. ✅ Disable browser extensions
4. ✅ Use incognito mode
5. ✅ Have backup screenshots

### If Something Breaks
1. ✅ Stay calm
2. ✅ Explain what should happen
3. ✅ Show screenshots
4. ✅ Continue with next feature

---

## 📁 Important Files

### Frontend
- `src/pages/Home.jsx` - Home page
- `src/pages/SecurityInfo.jsx` - Security info
- `src/pages/ESP32Monitor.jsx` - Live monitor
- `src/App.jsx` - Routing & auth

### ESP32
- `esp32_usb_serial.ino` - USB serial code
- `serial_bridge.py` - Python bridge
- `requirements.txt` - Python deps

### Documentation
- `REDESIGN_SUMMARY.md` - Complete redesign
- `PRESENTATION_GUIDE.md` - Presentation script
- `USB_SERIAL_BRIDGE_SETUP.md` - Setup guide

---

## 🎯 Key Talking Points

### Security
- "Dual-layer security: AES-256 + JWT"
- "Hardware-accelerated encryption"
- "End-to-end protection"

### Innovation
- "USB serial bridge bypasses WiFi"
- "Real-time monitoring"
- "Modern, responsive design"

### Technical
- "React + Firebase + ESP32"
- "Framer Motion animations"
- "Full-stack implementation"

---

## ✅ Success Indicators

Your demo is successful if:
- ✅ Login works smoothly
- ✅ Security demo plays
- ✅ Live data updates (or explain USB bridge)
- ✅ All pages load quickly
- ✅ Animations are smooth
- ✅ You explain security clearly

---

## 🔗 Useful Links

### Local
- Frontend: http://localhost:5173
- Backend: http://localhost:5000 (if running)

### Firebase
- Console: https://console.firebase.google.com
- Auth: https://console.firebase.google.com/project/[project-id]/authentication
- Database: https://console.firebase.google.com/project/[project-id]/database

### Documentation
- React: https://react.dev
- Framer Motion: https://www.framer.com/motion
- Tailwind CSS: https://tailwindcss.com

---

## 📱 Keyboard Shortcuts

### Browser
- `F11` - Full screen
- `F12` - Developer tools
- `Ctrl+Shift+Delete` - Clear cache
- `Ctrl+Shift+N` - Incognito mode
- `Ctrl+R` - Refresh
- `Ctrl+Shift+R` - Hard refresh

### VS Code
- `Ctrl+~` - Toggle terminal
- `Ctrl+B` - Toggle sidebar
- `Ctrl+P` - Quick open file

---

## 🎉 You're Ready!

Everything is set up and ready for your presentation. Good luck! 🚀

---

Made with ❤️ for Quick Reference
