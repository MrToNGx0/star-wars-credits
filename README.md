# 🎥 Star Wars Style Credits for YouTube Supporters

โปรเจคสร้างวิดีโอขอบคุณผู้สนับสนุน (YouTube Members) ด้วย Remotion ในสไตล์ Modern Crawl ที่ลื่นไหลและเป็นมืออาชีพ

## ✨ ฟีเจอร์ที่น่าสนใจ
- **Modern Design:** ใช้ฟอนต์ Montserrat และเอฟเฟกต์แสงเงาที่ทันสมัย
- **60 FPS Support:** รองรับเฟรมเรตสูงเพื่อความนุ่มนวลสูงสุด
- **Dynamic Sorting:** จัดลำดับผู้สนับสนุนตามระยะเวลาการเป็นสมาชิก (นานสุดขึ้นก่อน) โดยอัตโนมัติ
- **Advanced Effects:** Motion Blur, Parallax Stars, และ Fade-in/out Masking
- **End Screen:** ฉากจบ "THANK YOU" พร้อมข้อความปิดท้ายที่สวยงาม
- **Dynamic Fetching:** รองรับการดึงข้อมูล JSON จาก URL ภายนอก

## 📂 โครงสร้างโปรเจค (Professional Structure)
```text
public/
├── background.webp           # ภาพพื้นหลังอวกาศ
├── supporters.example.json   # ตัวอย่างเทมเพลตข้อมูล JSON
└── supporters.json           # ข้อมูลผู้สนับสนุนจริง (ดึงอัตโนมัติ)
src/
├── components/               # UI Components (StarWarsCrawl)
├── styles/                   # CSS Global Styles
├── types/                    # TypeScript Interfaces
├── Root.tsx                  # การตั้งค่า Composition
└── index.ts                  # Entry Point
```

## 🚀 วิธีการใช้งาน

### 1. การแก้ไขข้อมูลผู้สนับสนุน
คุณสามารถแก้ไขไฟล์ `public/supporters.json` โดยใช้รูปแบบ JSON ของ YouTube Membership:
```json
[
  {
    "displayName": "@Name",
    "profileImageUrl": "https://...",
    "durationTotal": {
      "amount": 12,
      "timeUnit": "SPONSORSHIPS_TIME_UNIT_MONTH"
    }
  }
]
```

### 2. การดูตัวอย่าง (Preview)
รันคำสั่งเพื่อเปิด Remotion Studio:
```bash
npm run dev
```

### 3. การ Export วิดีโอ
สร้างไฟล์วิดีโอ MP4:
```bash
npx remotion render StarWarsCredits out/video.mp4
```

## 🛠 การปรับแต่งเพิ่มเติม
- **ความเร็ว:** ปรับ `durationInFrames` ใน `src/Root.tsx`
- **พื้นหลัง:** เปลี่ยนไฟล์ `public/background.webp`
- **สีและฟอนต์:** แก้ไขได้ที่ `src/components/StarWarsCrawl.tsx`

---
พัฒนาด้วย ❤️ โดยใช้ Remotion
