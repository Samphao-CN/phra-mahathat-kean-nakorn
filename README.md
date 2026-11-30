# พระมหาธาตุแก่นนคร – วัดหนองแวง พระอารามหลวง

เว็บไซต์ static (HTML/CSS/JS) แสดงประวัติวัดหนองแวงและพระมหาธาตุแก่นนคร (พระธาตุเก้าชั้น) จังหวัดขอนแก่น พร้อมแหล่งอ้างอิง

## โครงสร้างไฟล์

```
index.html
style.css
script.js
images/
  bg-night.jpg
  bg-sunset.jpg
  bg-day.jpg
```

## วิธีเผยแพร่ด้วย GitHub Pages

1. สร้าง repository ใหม่บน GitHub แล้วอัปโหลดไฟล์ทั้งหมด (รวมโฟลเดอร์ `images`) ไว้ที่ราก (root)
2. ไปที่ **Settings → Pages**
3. ที่ **Build and deployment** เลือก **Deploy from a branch** แล้วเลือก branch `main` โฟลเดอร์ `/ (root)` กด Save
4. รอประมาณ 1–2 นาที เว็บจะเปิดได้ที่ `https://<ชื่อผู้ใช้>.github.io/<ชื่อ repo>/`

## การแก้ไขเนื้อหา

- ข้อความทั่วไป: แก้ใน `index.html`
- รายละเอียดแต่ละชั้นและรายนามเจ้าอาวาส: แก้ในอาร์เรย์ `floors` และ `abbots` ที่ต้นไฟล์ `script.js`
- สีและฟอนต์: แก้ตัวแปรที่ต้นไฟล์ `style.css` (`:root`)
- แหล่งอ้างอิง: รายการอยู่ที่ท้าย `index.html` (`id="ref-N"`) ส่วนเลขในเนื้อหาเป็นลิงก์ `#ref-N`
