// Trip timeline. Dates and tickets are from the supplied itinerary. Park hours, waits and showtimes vary.
window.ITINERARY_DATA = [
  {
    "id": "day-1",
    "overview": {
      "title": "เชียงใหม่ → กวางโจว",
      "stops": [
        "สนามบินเชียงใหม่ (CNX)",
        "บิน CZ3034 ไปกวางโจว (CAN)",
        "พัก SKYBIRD ใกล้สนามบิน"
      ]
    },
    "dayNumber": 1,
    "date": "2026-12-05",
    "locationId": "guangzhou",
    "briefing": {
      "title": "บินไปกวางโจว พักใกล้สนามบิน",
      "intro": "เที่ยวบินเย็น CNX → CAN และพักต่อเครื่อง 1 คืน",
      "points": [
        {
          "label": "พักคืนนี้",
          "text": "SKYBIRD Hotel"
        },
        {
          "label": "โปรดทราบ",
          "text": "มีเวลานอนจริงน้อย เตรียมของที่จะใช้คืนแรกไว้หยิบง่าย"
        },
        {
          "label": "โปรดทราบ",
          "text": "รถไปสนามบินเช้าวันที่ 6 มีรอบประมาณ 04:45 ตามคำตอบโรงแรม ต้องย้ำที่เช็กอิน"
        },
        {
          "label": "เวลา",
          "text": "เวลาจีนเร็วกว่าประเทศไทย 1 ชั่วโมง เที่ยวบินแสดงเวลาท้องถิ่นของแต่ละสนามบิน"
        }
      ],
      "dialogs": [
        {
          "id": "trip-checklist",
          "label": "เช็กลิสต์ก่อนเดินทาง",
          "title": "เช็กลิสต์ก่อนเดินทาง",
          "groups": [
            {
              "label": "สำหรับผู้เดินทาง 2 คน",
              "items": [
                "สำรองพาสปอร์ตและใบจองทุกประเภทแบบออฟไลน์",
                "ตรวจข้อมูล China Arrival Card และเงื่อนไขเข้าเมือง ณ วันที่เดินทาง",
                "ตรวจ eSIM/roaming, Alipay/WeChat Pay, Amap, 12306",
                "พกเสื้อหลายชั้น Down Jacket ถุงมือ หมวก รองเท้ากันลื่น",
                "ตรวจ Power Bank CCC/3C และข้อกำหนดของ China Southern",
                "ยืนยันรถ SKYBIRD ตอนเช็กอินและจุดรับที่ CAN",
                "ตรวจรอบเปิด Toboggan, ลม หิมะ น้ำแข็ง วันที่ 10 ธ.ค.",
                "บันทึกจุดรับ Shuttle CSN Pearl ที่ PKX",
                "ตรวจเวลาเปิดจริง Universal และสิทธิตั๋วที่จองไว้",
                "จัดกระเป๋า daypack ให้สะดวกฝากที่ Ruyi วันที่ 8"
              ]
            }
          ],
          "intro": "ผู้เดินทางยืนยันว่าตั๋วเครื่องบิน รถไฟ โรงแรม และบัตรสถานที่เที่ยวที่ต้องการทั้งหมดเรียบร้อยแล้ว แต่ไม่ได้ส่งรหัสการจองหรือเวลานัดหมายทุกแห่งในบทสนทนา"
        },
        {
          "id": "trip-transport",
          "label": "คู่มือการเดินทาง",
          "title": "คู่มือการเดินทาง",
          "groups": [
            {
              "label": "CAN airport ↔ SKYBIRD",
              "items": [
                "ติดต่อหลังลงเครื่อง 22:25 รับตาม Terminal; วันที่ 6 เตรียมขึ้น Shuttle ประมาณ 04:45"
              ]
            },
            {
              "label": "PKX Railway → Tianjin West",
              "items": [
                "G8843 · 13:02–13:56"
              ]
            },
            {
              "label": "Tianjin West → Vienna",
              "items": [
                "Didi preferred with luggage · Tianjin Metro Line 6 → Jinzhonghe Dajie → Line 5 → Yixingbubei"
              ]
            },
            {
              "label": "Tianjin Station → Beijing South",
              "items": [
                "C2022 · 17:54–18:24"
              ]
            },
            {
              "label": "Beijing South → Ruyi Shuangjing",
              "items": [
                "Line 14 → Shilihe → Line 10 to Shuangjing; Didi if luggage heavy"
              ]
            },
            {
              "label": "Ruyi Shuangjing → Universal",
              "items": [
                "Line 7 direct to Universal Resort; walk to entrance"
              ]
            },
            {
              "label": "Ruyi Shuangjing → Hi Inn Yong’anli",
              "items": [
                "Didi preferred with luggage · Line 10 to Guomao → Line 1 to Yong’anli"
              ]
            },
            {
              "label": "Temple of Heaven → Forbidden City",
              "items": [
                "Drop near Donghuamen / Beichizi intersection, then walk to Wumen (only tourist entrance)"
              ]
            },
            {
              "label": "Hi Inn → Mutianyu",
              "items": [
                "Didi to Dongzhimen; 916快 first route around 05:50 to Huairou Beidajie; Didi to Mutianyu Visitor Center. Alternative all-Didi for earlier arrival"
              ]
            },
            {
              "label": "Hi Inn → Summer Palace",
              "items": [
                "Line 1 to Xidan → Line 4 to Beigongmen"
              ]
            },
            {
              "label": "Hi Inn → PKX / CSN Pearl",
              "items": [
                "Caoqiao → Daxing Airport Express → free hotel shuttle"
              ]
            }
          ]
        },
        {
          "id": "trip-prices",
          "label": "ราคาอ้างอิง",
          "title": "ราคาอ้างอิง",
          "groups": [
            {
              "label": "หยวนต่อคน",
              "items": [
                "G8843 2nd class · ¥46.5",
                "Mutianyu entry · ¥40",
                "Mutianyu in-park shuttle return · ¥15",
                "Mutianyu Chairlift up + Toboggan down · ¥140",
                "Temple of Heaven combined pass winter · ¥28",
                "Forbidden City low season · ¥40",
                "Lama Temple · ¥25",
                "Summer Palace regular entry winter · ¥20",
                "Jingshan Park · ¥2"
              ]
            }
          ],
          "intro": "ราคาอ้างอิงสำหรับวางแผน ไม่ใช่ยอดที่ชำระแล้ว"
        }
      ]
    },
    "items": [
      {
        "id": "d1-stop-01",
        "type": "other",
        "time": "15:30",
        "title": "ถึงสนามบิน CNX / เช็กอิน",
        "icon": "hotel",
        "details": {
          "description": "เวลาตามแผน 15:30–17:00 · เวลาเข้าเช็กอินเป็นข้อเสนอ ไม่ใช่เวลานัดหมาย",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E6%B8%85%E8%BF%88%E5%9B%BD%E9%99%85%E6%9C%BA%E5%9C%BA&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "清迈国际机场"
      },
      {
        "id": "d1-cz3034",
        "type": "flight",
        "time": "18:50",
        "title": "China Southern CZ3034",
        "airline": "China Southern Airlines",
        "flightNumber": "CZ3034",
        "departureAirport": "CNX",
        "departureTime": "18:50",
        "arrivalAirport": "CAN",
        "arrivalTime": "22:25"
      },
      {
        "id": "d1-stop-03",
        "type": "other",
        "time": "23:00",
        "title": "รถรับส่งฟรี SKYBIRD และเช็กอิน",
        "icon": "metro",
        "details": {
          "description": "เวลาตามแผน 23:00–23:50 · แจ้งโรงแรมเมื่อถึง; จุดนัดพบตามอาคารผู้โดยสาร: T2 Gate 46 L3 หรือ T3 Gate 63 L4 ตามข้อความโรงแรม",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E5%98%89%E8%99%B9%E9%85%92%E5%BA%97+%E5%B9%BF%E5%B7%9E%E7%99%BD%E4%BA%91%E5%9B%BD%E9%99%85%E6%9C%BA%E5%9C%BA&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "嘉虹酒店 广州白云国际机场"
      }
    ]
  },
  {
    "id": "day-2",
    "overview": {
      "title": "กวางโจว → เทียนจิน",
      "stops": [
        "บินไปปักกิ่งต้าซิง (PKX) แล้วต่อรถไฟ G8843",
        "Italian Style Town และสะพาน Jiefang",
        "ริมแม่น้ำ Haihe และ Tianjin Eye"
      ]
    },
    "dayNumber": 2,
    "date": "2026-12-06",
    "locationId": "tianjin",
    "briefing": {
      "title": "ต่อเครื่อง PKX และเที่ยวเทียนจินตอนค่ำ",
      "intro": "บิน CAN → PKX, ต่อรถไฟความเร็วสูงลง Tianjin West, เที่ยวริม Haihe",
      "points": [
        {
          "label": "พักคืนนี้",
          "text": "Vienna Hotel Tianjin"
        },
        {
          "label": "โปรดทราบ",
          "text": "เผื่อเวลาเที่ยววันแรกตามความล้าจากเครื่องบิน"
        },
        {
          "label": "โปรดทราบ",
          "text": "วันที่ 6 มีโอกาสฝน/หิมะในพยากรณ์ก่อนหน้า จัดเสื้อกันหนาวและรองเท้าไม่ลื่น"
        }
      ]
    },
    "items": [
      {
        "id": "d2-stop-01",
        "type": "other",
        "time": "04:25",
        "title": "Shuttle จาก SKYBIRD ไปสนามบิน CAN",
        "icon": "metro",
        "details": {
          "description": "เวลาตามแผน 04:25–05:15 · เป้าขึ้นรถรอบ ~04:45 ที่โรงแรมให้ข้อมูล"
        }
      },
      {
        "id": "d2-cz3101",
        "type": "flight",
        "time": "08:00",
        "title": "China Southern CZ3101 CAN → PKX",
        "airline": "China Southern Airlines",
        "flightNumber": "CZ3101",
        "departureAirport": "CAN",
        "departureTime": "08:00",
        "arrivalAirport": "PKX",
        "arrivalTime": "11:00"
      },
      {
        "id": "d2-stop-03",
        "type": "other",
        "time": "11:00",
        "title": "ลงเครื่อง รับสัมภาระ และเดินไปสถานีรถไฟ Daxing",
        "icon": "metro",
        "details": {
          "description": "เวลาตามแผน 11:00–12:45 · กรอบเวลาเผื่อ; มีเพียง 2 ชม. 2 นาทีจนรถไฟออก",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E5%A4%A7%E5%85%B4%E6%9C%BA%E5%9C%BA%E7%AB%99&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "大兴机场站"
      },
      {
        "id": "d2-stop-04",
        "type": "other",
        "time": "13:02",
        "title": "รถไฟ G8843: Daxing Airport → Tianjin West",
        "icon": "train",
        "details": {
          "description": "ยืนยันตั๋วแล้ว · 13:02–13:56 (54 นาที) · มีเวลา 2 ชั่วโมง 2 นาทีหลังเที่ยวบินถึง PKX 11:00; เผื่อรับกระเป๋า/เดินสถานี/ตรวจความปลอดภัย; การเปลี่ยนตั๋วขึ้นกับเงื่อนไข 12306 · ชั้น 2 เคยเห็นเริ่มที่ ¥46.5 ต่อคน (ราคาอ้างอิง)",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E5%A4%A9%E6%B4%A5%E8%A5%BF%E7%AB%99&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "天津西站"
      },
      {
        "id": "d2-stop-05",
        "type": "other",
        "time": "14:10",
        "title": "ไป Vienna Hotel / เช็กอิน",
        "icon": "metro",
        "details": {
          "description": "เวลาตามแผน 14:10–15:30 · Didi หรือ Metro Line 6 → Jinzhonghe Dajie → Line 5 → Yixingbubei",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E7%BB%B4%E4%B9%9F%E7%BA%B3%E9%85%92%E5%BA%97+%E5%A4%A9%E6%B4%A5%E5%AE%9C%E5%85%B4%E5%9F%A0%E5%8C%97%E5%9C%B0%E9%93%81%E7%AB%99&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "维也纳酒店 天津宜兴埠北地铁站"
      },
      {
        "id": "d2-stop-06",
        "type": "activity",
        "time": "17:00",
        "title": "Italian Style Town",
        "icon": "landmark",
        "details": {
          "description": "เวลาตามแผน 17:00–18:00 · ย่านสถาปัตยกรรมสไตล์ยุโรป · Metro/Didi จากโรงแรม",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E5%A4%A9%E6%B4%A5%E6%84%8F%E5%BC%8F%E9%A3%8E%E6%83%85%E5%8C%BA&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "天津意式风情区"
      },
      {
        "id": "d2-stop-07",
        "type": "activity",
        "time": "18:00",
        "title": "Haihe River + Jiefang Bridge",
        "icon": "landmark",
        "details": {
          "description": "เวลาตามแผน 18:00–19:00 · เดินชมแสงไฟและถ่ายภาพริมแม่น้ำ",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E8%A7%A3%E6%94%BE%E6%A1%A5&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "解放桥"
      },
      {
        "id": "d2-stop-08",
        "type": "activity",
        "time": "19:00",
        "title": "Tianjin Eye / Jingang Bridge (ถ่ายภาพ)",
        "icon": "landmark",
        "details": {
          "description": "เวลาตามแผน 19:00–20:00 · เน้นถ่ายภาพกลางคืน; สถานะขึ้นชิงช้าและไฟประดับต้องตรวจหน้างาน",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E5%A4%A9%E6%B4%A5%E4%B9%8B%E7%9C%BC&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "天津之眼"
      },
      {
        "id": "d2-stop-09",
        "type": "other",
        "time": "20:00",
        "title": "กลับ Vienna Hotel",
        "icon": "metro",
        "details": {
          "description": "เวลาตามแผน 20:00–21:00",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E7%BB%B4%E4%B9%9F%E7%BA%B3%E9%85%92%E5%BA%97+%E5%A4%A9%E6%B4%A5%E5%AE%9C%E5%85%B4%E5%9F%A0%E5%8C%97%E5%9C%B0%E9%93%81%E7%AB%99&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "维也纳酒店 天津宜兴埠北地铁站"
      }
    ]
  },
  {
    "id": "day-3",
    "overview": {
      "title": "เที่ยวเทียนจิน → ปักกิ่ง",
      "stops": [
        "Five Great Avenues และ Minyuan Square",
        "Ancient Culture Street",
        "รถไฟ C2022 ไป Beijing South"
      ]
    },
    "dayNumber": 3,
    "date": "2026-12-07",
    "locationId": "tianjin",
    "briefing": {
      "title": "เที่ยวเทียนจินเต็มช่วงกลางวัน กลับปักกิ่งเย็น",
      "intro": "เช็กเอาต์ Vienna เที่ยวตัวเมือง ต่อรถ C2022",
      "points": [
        {
          "label": "พักคืนนี้",
          "text": "Ruyi FREEY Hotel"
        },
        {
          "label": "โปรดทราบ",
          "text": "Binhai Library ตัดออกจากแผนหลักเพราะไกลมาก"
        },
        {
          "label": "โปรดทราบ",
          "text": "ควรไปถึง Tianjin Station ก่อน 17:20"
        },
        {
          "label": "โปรดทราบ",
          "text": "ถ้าต้องการดู Tianjin Eye ตอนเช้าแทน ให้ลดเวลาย่าน Five Great Avenues"
        }
      ]
    },
    "items": [
      {
        "id": "d3-stop-01",
        "type": "other",
        "time": "07:30",
        "title": "เช็กเอาต์ / เดินทางไป Tianjin Station / ฝากกระเป๋า",
        "icon": "hotel",
        "details": {
          "description": "เวลาตามแผน 07:30–09:00 · ตรวจบริการฝากกระเป๋าหน้างาน และเวลารับคืนก่อนรถไฟ",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E5%A4%A9%E6%B4%A5%E7%AB%99&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "天津站"
      },
      {
        "id": "d3-stop-02",
        "type": "activity",
        "time": "09:30",
        "title": "Five Great Avenues",
        "icon": "landmark",
        "details": {
          "description": "เวลาตามแผน 09:30–11:30 · ชมอาคารเก่า ถ่ายภาพ",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E4%BA%94%E5%A4%A7%E9%81%93&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "五大道"
      },
      {
        "id": "d3-stop-03",
        "type": "activity",
        "time": "11:30",
        "title": "Minyuan Square",
        "icon": "landmark",
        "details": {
          "description": "เวลาตามแผน 11:30–12:00",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E6%B0%91%E5%9B%AD%E5%B9%BF%E5%9C%BA&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "民园广场"
      },
      {
        "id": "d3-stop-04",
        "type": "activity",
        "time": "12:00",
        "title": "อาหารกลางวัน",
        "icon": "food",
        "details": {
          "description": "เวลาตามแผน 12:00–13:00 · บริเวณย่าน Heping / Binjiang Road",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E6%BB%A8%E6%B1%9F%E9%81%93&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "滨江道"
      },
      {
        "id": "d3-stop-05",
        "type": "activity",
        "time": "13:15",
        "title": "Ancient Culture Street",
        "icon": "landmark",
        "details": {
          "description": "เวลาตามแผน 13:15–14:45 · ช้อปปิ้งและของกินท้องถิ่น",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E5%A4%A9%E6%B4%A5%E5%8F%A4%E6%96%87%E5%8C%96%E8%A1%97&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "天津古文化街"
      },
      {
        "id": "d3-stop-06",
        "type": "other",
        "time": "14:45",
        "title": "รับกระเป๋า / ไปสถานี / ผ่านจุดตรวจ",
        "icon": "hotel",
        "details": {
          "description": "เวลาตามแผน 14:45–17:15 · เผื่อเวลามากไว้ก่อนรถ 17:54",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E5%A4%A9%E6%B4%A5%E7%AB%99&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "天津站"
      },
      {
        "id": "d3-stop-07",
        "type": "other",
        "time": "17:54",
        "title": "รถไฟ C2022: Tianjin → Beijing South",
        "icon": "train",
        "details": {
          "description": "ยืนยันตั๋วแล้ว · 17:54–18:24 (30 นาที) · ให้ถึงสถานีราว 17:10–17:20 เป็นเป้าหมายเพื่อผ่านจุดตรวจ/หาชานชาลา",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E5%8C%97%E4%BA%AC%E5%8D%97%E7%AB%99&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "北京南站"
      },
      {
        "id": "d3-stop-08",
        "type": "other",
        "time": "18:30",
        "title": "เดินทางไป Ruyi FREEY / เช็กอิน",
        "icon": "metro",
        "details": {
          "description": "เวลาตามแผน 18:30–20:00 · Beijing South Metro Line 14 → Shilihe → Line 10 → Shuangjing หรือ Didi",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E5%A6%82%E5%AE%9C%E9%85%92%E5%BA%97+%E5%9B%BD%E8%B4%B8%E6%A1%A5%E5%8F%8C%E4%BA%95%E5%9C%B0%E9%93%81%E7%AB%99&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "如宜酒店 国贸桥双井地铁站"
      }
    ]
  },
  {
    "id": "day-4",
    "overview": {
      "title": "Universal Studios Beijing",
      "stops": [
        "นั่งรถไฟใต้ดินสาย 7 จาก Shuangjing",
        "เที่ยว Universal Beijing เต็มวัน",
        "รับกระเป๋าที่ Ruyi แล้วเข้าพัก Hi Inn"
      ]
    },
    "dayNumber": 4,
    "date": "2026-12-08",
    "locationId": "universal-beijing",
    "briefing": {
      "title": "Universal Studios Beijing Guide",
      "intro": "จาก Ruyi FREEY ที่ Shuangjing ไป Universal สาย 7 ตรง กลับรับกระเป๋าแล้วย้าย Hi Inn",
      "points": [
        {
          "label": "พักคืนนี้",
          "text": "Hi Inn Yong’anli"
        },
        {
          "label": "โปรดทราบ",
          "text": "วันนี้เหนื่อยมาก เตรียมรองเท้าเดินสบาย"
        },
        {
          "label": "โปรดทราบ",
          "text": "อย่าลืมรับกระเป๋าที่ Ruyi หลัง Universal"
        },
        {
          "label": "โปรดทราบ",
          "text": "พยากรณ์ล่วงหน้าไม่ใช่ข้อมูลคิว/เวลาเปิดเครื่องเล่นจริง"
        },
        {
          "label": "บัตรและเวลา",
          "text": "ยืนยันบัตรวันที่ 8 ธ.ค. ช่วง 09:00–18:30 เป็นเวลาตามแผน ตรวจเวลาเปิดสวน เครื่องเล่น รอบโชว์ และสิทธิ์ Express ในแอปทางการ"
        },
        {
          "label": "เช็กคิวก่อนเลือกทาง",
          "text": "ถ้าชอบเครื่องเล่นแรง ลองเช็ก Forbidden Journey, Decepticoaster และ Jurassic World Adventure ก่อน แล้วจัด WaterWorld และพาเหรดตามรอบ"
        },
        {
          "label": "ขากลับ",
          "text": "เผื่อเวลากลับสาย 7 ไป Shuangjing เพื่อรับกระเป๋าที่ Ruyi ก่อนย้ายไป Hi Inn Yong’anli"
        }
      ],
      "dialogs": [
        {
          "id": "d4-glossary",
          "label": "ประเภทเครื่องเล่น",
          "title": "ประเภทเครื่องเล่น",
          "glossary": [
            {
              "term": "Dark ride",
              "meaning": "นั่งรถผ่านฉากเล่าเรื่องในอาคาร"
            },
            {
              "term": "3D dark ride",
              "meaning": "นั่งรถผ่านฉากจริงสลับจอภาพสามมิติ"
            },
            {
              "term": "Boat dark ride",
              "meaning": "นั่งเรือผ่านฉากเล่าเรื่องในอาคาร"
            },
            {
              "term": "Roller coaster",
              "meaning": "รถไฟเหาะวิ่งบนราง ระดับความแรงขึ้นกับเครื่องเล่น"
            },
            {
              "term": "Suspended coaster",
              "meaning": "รถไฟเหาะแบบที่นั่งห้อยใต้ราง"
            },
            {
              "term": "Spinning ride",
              "meaning": "เครื่องเล่นที่หมุนรอบแกนหรือหมุนตัวที่นั่ง"
            },
            {
              "term": "Carousel",
              "meaning": "เครื่องเล่นหมุนรอบช้า ๆ แบบม้าหมุน"
            },
            {
              "term": "Motion simulator",
              "meaning": "ที่นั่งขยับตามการเคลื่อนไหวในภาพจำลอง"
            },
            {
              "term": "Interactive show",
              "meaning": "การแสดงที่อาจให้ผู้ชมร่วมฉาก"
            },
            {
              "term": "Meet & greet",
              "meaning": "พบตัวละครตามรอบ อาจมีจุดถ่ายภาพ"
            },
            {
              "term": "Stage show",
              "meaning": "การแสดงบนเวที"
            },
            {
              "term": "Stunt show",
              "meaning": "การแสดงผาดโผนและเอฟเฟกต์สด"
            },
            {
              "term": "Special-effects show",
              "meaning": "การสาธิตฉากและเทคนิคพิเศษ"
            },
            {
              "term": "Parade",
              "meaning": "ขบวนแห่ตามเส้นทางในสวน"
            },
            {
              "term": "Projection show",
              "meaning": "การแสดงฉายภาพและแสงบนตัวอาคาร"
            }
          ]
        },
        {
          "id": "d4-park-prep",
          "label": "ก่อนเข้าสวน",
          "title": "ก่อนเข้าสวน",
          "groups": [
            {
              "label": "ตั๋วและข้อกำหนด",
              "items": [
                "เตรียมเอกสารที่ใช้กับตั๋ว ตรวจข้อกำหนดการนำอาหาร กระเป๋า และสิ่งของเข้าสวนจากช่องทางทางการ",
                "ดูข้อจำกัดส่วนสูง สุขภาพ และการฝากของที่หน้าเครื่องเล่น เลือกที่นั่งแห้งเมื่อชม WaterWorld ถ้าต้องการเลี่ยงน้ำ"
              ]
            },
            {
              "label": "รับมืออากาศหนาว",
              "items": [
                "เตรียมเสื้อหลายชั้นและรองเท้าเดินสบาย สลับพักในโซนกังฟูแพนด้าหรือโรงละครในร่ม"
              ]
            }
          ]
        }
      ]
    },
    "hideTimes": true,
    "items": [
      {
        "id": "d4-stop-01",
        "type": "other",
        "title": "เช็กเอาต์ Ruyi FREEY และฝากกระเป๋า",
        "icon": "hotel",
        "details": {
          "description": "เวลาตามแผน 07:00–08:00 · ยืนยันช่วงเวลารับคืนกับโรงแรม",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E5%A6%82%E5%AE%9C%E9%85%92%E5%BA%97+%E5%9B%BD%E8%B4%B8%E6%A1%A5%E5%8F%8C%E4%BA%95%E5%9C%B0%E9%93%81%E7%AB%99&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "如宜酒店 国贸桥双井地铁站"
      },
      {
        "id": "d4-stop-02",
        "type": "other",
        "title": "Metro Shuangjing → Universal Resort",
        "icon": "metro",
        "details": {
          "description": "เวลาตามแผน 08:00–09:00 · Beijing Subway Line 7 ตรง; เวลาออกขึ้นกับเวลาเปิดสวนจริง",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E7%8E%AF%E7%90%83%E5%BA%A6%E5%81%87%E5%8C%BA%E7%AB%99&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "环球度假区站"
      },
      {
        "id": "d4-stop-03",
        "type": "activity",
        "title": "Universal Beijing Resort",
        "icon": "ticket",
        "details": {
          "description": "ยืนยันบัตรแล้ว · เวลาเที่ยวตามแผน 09:00–18:30 · บัตรจองแล้ว วันที่ 8 ธ.ค.; เวลาเข้า-ออกจริงปรับตามสวนเปิดและคิว",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E5%8C%97%E4%BA%AC%E7%8E%AF%E7%90%83%E5%BA%A6%E5%81%87%E5%8C%BA&callnative=0",
          "referenceLabel": "Amap",
          "ticketUrl": "https://www.universalbeijingresort.com/en"
        },
        "titleZh": "北京环球度假区"
      },
      {
        "id": "d4-wizarding-world",
        "type": "park",
        "title": "The Wizarding World of Harry Potter",
        "titleZh": "哈利·波特的魔法世界",
        "icon": "ticket",
        "park": {
          "story": "เดินเข้าหมู่บ้าน Hogsmeade ผ่านร้านไม้กายสิทธิ์ไปยังปราสาท Hogwarts",
          "characters": [
            "harry-potter",
            "hermione",
            "ron"
          ],
          "tip": "ถ้าเครื่องเล่นนี้เป็นเป้าหมายหลัก ให้เช็กคิว Forbidden Journey ทันทีที่เข้าและสอบถามจุดเก็บสัมภาระก่อนต่อคิว",
          "rides": [
            {
              "id": "d4-forbidden-journey",
              "name": "Harry Potter and the Forbidden Journey",
              "nameZh": "哈利·波特与禁忌之旅",
              "kind": "Dark ride",
              "description": "ตามแฮร์รี่ออกบินรอบฮอกวอตส์",
              "howItWorks": "แขนกลพาที่นั่งเอียงและเคลื่อนผ่านฉากจริงสลับภาพฉาย",
              "intensity": "สูง",
              "warning": "ภาพเคลื่อนไหวและการเอียงตัวอาจทำให้เวียนหัว"
            },
            {
              "id": "d4-hippogriff",
              "name": "Flight of the Hippogriff",
              "nameZh": "鹰马飞行",
              "kind": "Roller coaster",
              "description": "รถไฟเหาะครอบครัวผ่านกระท่อมแฮกริด",
              "howItWorks": "รถวิ่งบนรางกลางแจ้ง มีโค้งเร็วและช่วงลงเนินสั้น",
              "intensity": "เบา–ปานกลาง"
            },
            {
              "id": "d4-ollivanders",
              "name": "Ollivanders",
              "nameZh": "奥利凡德",
              "kind": "Interactive show",
              "description": "ชมการสาธิตช่วงที่ไม้กายสิทธิ์เลือกพ่อมด",
              "howItWorks": "เข้าชมเป็นกลุ่มเล็กและมีผู้ชมที่อาจได้รับเลือกให้ร่วมฉาก",
              "intensity": "เบา",
              "when": "เช็กรอบในแอป"
            },
            {
              "id": "d4-frog-choir",
              "name": "Frog Choir",
              "nameZh": "青蛙合唱团",
              "kind": "Stage show",
              "when": "เช็กรอบในแอป",
              "description": "คณะนักเรียนฮอกวอตส์ร้องเพลงประสานเสียงกับกบยักษ์",
              "howItWorks": "ชมการร้องสดที่เวทีในโซน Hogsmeade",
              "intensity": "เบา"
            },
            {
              "id": "d4-triwizard-rally",
              "name": "Triwizard Spirit Rally",
              "nameZh": "三强争霸赛动员会",
              "kind": "Stage show",
              "when": "เช็กรอบในแอป",
              "description": "การแสดงจากโรงเรียนเวทมนตร์ Beauxbatons และ Durmstrang",
              "howItWorks": "นักแสดงออกมาแสดงท่าประจำโรงเรียนที่เวทีกลางแจ้ง",
              "intensity": "เบา"
            }
          ]
        }
      },
      {
        "id": "d4-transformers",
        "type": "park",
        "title": "Transformers Metrobase",
        "titleZh": "变形金刚基地",
        "icon": "ticket",
        "park": {
          "story": "ฐานของ Autobots ในโลก Transformers ที่ผู้เข้าชมเข้ามาในฐานะสมาชิกใหม่",
          "characters": [
            "optimus",
            "bumblebee",
            "megatron"
          ],
          "tip": "Decepticoaster เป็นรถไฟเหาะกลางแจ้ง เช็กสถานะการเดินเครื่องตามสภาพอากาศและข้อจำกัดก่อนเข้าคิว",
          "rides": [
            {
              "id": "d4-decepticoaster",
              "name": "Decepticoaster",
              "nameZh": "霸天虎过山车",
              "kind": "Roller coaster",
              "description": "รถไฟเหาะความเร็วสูงธีม Decepticons",
              "howItWorks": "เร่งบนรางกลางแจ้ง มีช่วงกลับหัวและเปลี่ยนทิศแรง",
              "intensity": "สูงมาก",
              "warning": "มีช่วงกลับหัว เหมาะกับผู้ที่รับแรงเหวี่ยงได้"
            },
            {
              "id": "d4-battle-for-allspark",
              "name": "Transformers: Battle for the AllSpark",
              "nameZh": "变形金刚：火种源争夺战",
              "kind": "3D dark ride",
              "description": "ร่วมภารกิจแย่งชิง AllSpark กับ Autobots",
              "howItWorks": "รถเคลื่อนผ่านฉากจริงและจอสามมิติพร้อมแรงสั่นและเอียง",
              "intensity": "สูง",
              "warning": "อาจเวียนหัวจากภาพสามมิติและการเคลื่อนไหว"
            },
            {
              "id": "d4-bumblebee-boogie",
              "name": "Bumblebee Boogie",
              "nameZh": "大黄蜂回旋机",
              "kind": "Spinning ride",
              "description": "เครื่องเล่นหมุนธีม Bumblebee",
              "howItWorks": "ที่นั่งหมุนเป็นวงตามจังหวะเครื่องเล่น",
              "intensity": "เบา–ปานกลาง"
            },
            {
              "id": "d4-transformers-meet",
              "name": "Transformers: MORE THAN MEETS THE EYE",
              "nameZh": "变形金刚：传奇现场",
              "kind": "Meet & greet",
              "description": "พบ Transformers และถ่ายภาพตามรอบ",
              "howItWorks": "ตัวละครที่ออกมาพบแขกขึ้นกับรอบและการจัดงาน",
              "intensity": "เบา",
              "when": "เช็กรอบในแอป"
            }
          ]
        }
      },
      {
        "id": "d4-jurassic-world",
        "type": "park",
        "title": "Jurassic World Isla Nublar",
        "titleZh": "侏罗纪世界努布拉岛",
        "icon": "ticket",
        "park": {
          "story": "ข้ามไปยังเกาะ Isla Nublar ตามฉากใน Jurassic World และพบไดโนเสาร์ในพื้นที่ของอุทยาน",
          "characters": [
            "blue",
            "indominus"
          ],
          "tip": "Jurassic World Adventure เป็นเครื่องเล่นในร่ม ส่วน Jurassic Flyers มีช่วงกลางแจ้ง",
          "rides": [
            {
              "id": "d4-jurassic-adventure",
              "name": "Jurassic World Adventure",
              "nameZh": "侏罗纪世界大冒险",
              "kind": "Dark ride",
              "description": "นั่งรถเข้าอุทยานท่ามกลางไดโนเสาร์",
              "howItWorks": "รถเคลื่อนผ่านหุ่นแอนิเมทรอนิกส์ขนาดใหญ่ ฉากจริง และภาพประกอบ",
              "intensity": "ปานกลาง–สูง",
              "warning": "มีเสียงดัง ฉากมืด และไดโนเสาร์ขนาดใหญ่"
            },
            {
              "id": "d4-jurassic-flyers",
              "name": "Jurassic Flyers",
              "nameZh": "飞越侏罗纪",
              "kind": "Suspended coaster",
              "description": "ชมเกาะจากเครื่องเล่นแขวนใต้ราง",
              "howItWorks": "ที่นั่งห้อยใต้รางและเคลื่อนไปรอบพื้นที่เหนือศีรษะ",
              "intensity": "ปานกลาง"
            },
            {
              "id": "d4-raptor-encounter",
              "name": "Raptor Encounter",
              "nameZh": "奇遇迅猛龙",
              "kind": "Meet & greet",
              "description": "พบแรปเตอร์ในฉากจำลองของอุทยาน",
              "howItWorks": "เจ้าหน้าที่ของอุทยานพาชมและอาจเปิดให้ถ่ายภาพตามรอบ",
              "intensity": "เบา",
              "when": "เช็กรอบในแอป"
            }
          ]
        }
      },
      {
        "id": "d4-kung-fu-panda",
        "type": "park",
        "title": "Kung Fu Panda Land of Awesomeness",
        "titleZh": "功夫熊猫盖世之地",
        "icon": "ticket",
        "park": {
          "story": "เมืองกังฟูในร่มจากเรื่องของโป มีโคมไฟ ตลาด และฉากจาก Valley of Peace",
          "characters": [
            "po",
            "tigress",
            "shifu"
          ],
          "tip": "โซนในร่มเหมาะสำหรับพักจากอากาศหนาวระหว่างวัน",
          "rides": [
            {
              "id": "d4-journey-of-dragon-warrior",
              "name": "Kung Fu Panda Journey of the Dragon Warrior",
              "nameZh": "功夫熊猫：神龙大侠之旅",
              "kind": "Boat dark ride",
              "description": "ออกเดินทางไปกับโปและเหล่านักกังฟู",
              "howItWorks": "นั่งเรือผ่านฉากเล่าเรื่องในอาคาร มีช่วงมืดและการเคลื่อนตัวของเรือ",
              "intensity": "เบา–ปานกลาง"
            },
            {
              "id": "d4-carousel-of-kung-fu-heroes",
              "name": "Carousel of Kung Fu Heroes",
              "nameZh": "功夫英雄旋转木马",
              "kind": "Carousel",
              "description": "ม้าหมุนรูปนักกังฟูในโซน",
              "howItWorks": "ที่นั่งหมุนช้า ๆ บางตัวขยับขึ้นลง",
              "intensity": "เบา"
            },
            {
              "id": "d4-lanterns-of-legend",
              "name": "Lanterns of Legendary Legends",
              "nameZh": "灯影传奇",
              "kind": "Spinning ride",
              "description": "ขึ้นไปชมวิวโซนจากกระเช้ารูปโคมไฟ",
              "howItWorks": "ที่นั่งยกตัวขึ้นและหมุนมองรอบพื้นที่ในร่ม",
              "intensity": "เบา"
            }
          ]
        }
      },
      {
        "id": "d4-minion-land",
        "type": "park",
        "title": "Minion Land",
        "titleZh": "小黄人乐园",
        "icon": "ticket",
        "park": {
          "story": "ย่านบ้านของ Gru และสวนสนุก Super Silly Fun Land จาก Despicable Me",
          "characters": [
            "gru",
            "minions",
            "agnes"
          ],
          "tip": "เหมาะกับการสลับจากเครื่องเล่นแรงไปเล่นแบบครอบครัวและหาจุดพักในร่ม",
          "rides": [
            {
              "id": "d4-minion-mayhem",
              "name": "Despicable Me Minion Mayhem",
              "nameZh": "神偷奶爸小黄人闹翻天",
              "kind": "Motion simulator",
              "description": "Gru พาผู้ชมไปฝึกเป็นมินเนียน",
              "howItWorks": "ที่นั่งจำลองการเคลื่อนไหวไปกับภาพบนจอขนาดใหญ่",
              "intensity": "ปานกลาง",
              "warning": "ผู้ที่ไวต่อจอหรือเครื่องจำลองอาจเวียนหัว"
            },
            {
              "id": "d4-loop-dee-doop-dee",
              "name": "Loop-Dee Doop-Dee",
              "nameZh": "萌转过山车",
              "kind": "Roller coaster",
              "description": "รถไฟเหาะครอบครัวใน Super Silly Fun Land",
              "howItWorks": "รถวิ่งบนรางขนาดกะทัดรัด มีช่วงโค้งและเนินสั้น",
              "intensity": "เบา–ปานกลาง"
            },
            {
              "id": "d4-super-swirly",
              "name": "Super Swirly",
              "nameZh": "超萌漩漩涡",
              "kind": "Spinning ride",
              "description": "นั่งกระเช้าหมุนชมโซนมินเนียน",
              "howItWorks": "กระเช้าหมุนและยกขึ้นในอากาศ",
              "intensity": "เบา"
            },
            {
              "id": "d4-sing-tour",
              "name": "SING on Tour",
              "nameZh": "欢乐好声音巡演",
              "kind": "Stage show",
              "description": "โชว์เพลงจากตัวละครในภาพยนตร์ SING",
              "howItWorks": "ผู้ชมนั่งดูการแสดงในโรงละคร",
              "intensity": "เบา",
              "when": "เช็กรอบในแอป"
            }
          ]
        }
      },
      {
        "id": "d4-waterworld",
        "type": "park",
        "title": "WaterWorld",
        "titleZh": "未来水世界",
        "icon": "ticket",
        "park": {
          "story": "โลกหลังแผ่นดินจมทะเล และการต่อสู้บนฐานลอยน้ำจากภาพยนตร์ Waterworld",
          "characters": [],
          "tip": "เลือกที่นั่งด้านหลังหรือหลบโซน Splash Zone หากไม่อยากเปียกในอากาศหนาว",
          "rides": [
            {
              "id": "d4-waterworld-stunt",
              "name": "WaterWorld Stunt Show",
              "nameZh": "未来水世界特技表演",
              "kind": "Stunt show",
              "description": "ฉากต่อสู้และไล่ล่าบนผิวน้ำ",
              "howItWorks": "การแสดงใช้เจ็ตสกี การกระโดด และเอฟเฟกต์ไฟจริง",
              "intensity": "เบา (นั่งชม)",
              "warning": "เสียงดังและมีที่นั่งโซนเปียก",
              "wet": "อาจเปียกใน Splash Zone",
              "when": "เช็กรอบในแอป"
            }
          ]
        }
      },
      {
        "id": "d4-hollywood",
        "type": "park",
        "title": "Hollywood",
        "titleZh": "好莱坞",
        "icon": "ticket",
        "park": {
          "story": "ถนนทางเข้าสวนที่ออกแบบตามย่านภาพยนตร์ฮอลลีวูด มีฉากถ่ายรูป ร้านค้า และโรงละคร",
          "characters": [],
          "tip": "เผื่อเวลาตอนขาออกสำหรับถ่ายรูปหรือซื้อของ และตรวจรอบการแสดงของโซนจากแอป",
          "rides": [
            {
              "id": "d4-lights-camera-action",
              "name": "Lights, Camera, Action!",
              "nameZh": "灯光，摄像，开拍！",
              "kind": "Special-effects show",
              "description": "ชมเบื้องหลังการสร้างฉากภัยพิบัติในสตูดิโอ",
              "howItWorks": "ใช้ลม น้ำ แสง เสียง และเอฟเฟกต์บนฉากจริงต่อหน้าผู้ชม",
              "intensity": "เบา–ปานกลาง",
              "warning": "มีเสียงดังและเอฟเฟกต์ฉับพลัน",
              "when": "เช็กรอบในแอป"
            },
            {
              "id": "d4-untrainable",
              "name": "Untrainable",
              "nameZh": "不可驯服",
              "kind": "Stage show",
              "description": "การแสดงจาก How to Train Your Dragon กับ Hiccup และ Toothless",
              "howItWorks": "ชมการเล่าเรื่องบนเวทีด้วยนักแสดง หุ่น และเอฟเฟกต์",
              "intensity": "เบา",
              "warning": "เช็กว่ามีรอบในวันที่ไป",
              "when": "เช็กรอบในแอป"
            }
          ]
        }
      },
      {
        "id": "d4-shows-and-parade",
        "type": "park",
        "title": "Shows & Parade",
        "titleZh": "演出与巡游",
        "icon": "ticket",
        "park": {
          "story": "รายการแสดงที่ควรเช็กรอบพร้อมกันก่อนจัดเส้นทางเดินในสวน",
          "characters": [],
          "tip": "WaterWorld อยู่ในโซน WaterWorld, SING on Tour อยู่ใน Minion Land และ Lights, Camera, Action! อยู่ใน Hollywood ดูการ์ดของแต่ละโซนประกอบ",
          "rides": [
            {
              "id": "d4-universal-parade",
              "name": "Universal on Parade",
              "nameZh": "环球大巡游",
              "kind": "Parade",
              "description": "ขบวนรถและตัวละครจากภาพยนตร์ของ Universal",
              "howItWorks": "ชมจากข้างเส้นทางขบวนตามจุดที่สวนเปิดให้ยืน",
              "intensity": "เบา",
              "when": "เช็กรอบในแอป"
            },
            {
              "id": "d4-hogwarts-night",
              "name": "Nighttime Lights at Hogwarts Castle",
              "nameZh": "霍格沃茨城堡夜间灯光庆典",
              "kind": "Projection show",
              "description": "แสงและภาพฉายบนปราสาท Hogwarts เมื่อมีการจัดแสดง",
              "howItWorks": "ชมจากพื้นที่หน้าปราสาทกลางแจ้ง",
              "intensity": "เบา",
              "warning": "ตรวจว่ามีการแสดงวันนั้นและทันแผนกลับไปรับกระเป๋าหรือไม่",
              "when": "เช็กรอบในแอป"
            }
          ]
        }
      },
      {
        "id": "d4-dining",
        "type": "restaurant",
        "title": "มื้อกลางวันในสวน (เลือกตามคิว)",
        "icon": "food",
        "restaurantId": "restaurant-001",
        "nearbyRestaurantIds": [
          "restaurant-002",
          "restaurant-003",
          "restaurant-004"
        ]
      },
      {
        "id": "d4-stop-04",
        "type": "other",
        "title": "Metro กลับ Shuangjing รับกระเป๋า",
        "icon": "metro",
        "details": {
          "description": "เวลาตามแผน 18:30–20:00",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E5%8F%8C%E4%BA%95%E5%9C%B0%E9%93%81%E7%AB%99&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "双井地铁站"
      },
      {
        "id": "d4-stop-05",
        "type": "other",
        "title": "ย้ายเข้า Hi Inn Yong’anli",
        "icon": "metro",
        "details": {
          "description": "เวลาตามแผน 20:00–21:00 · Didi สะดวกหากมีกระเป๋า หรือ Metro Line 10 → Guomao → Line 1 → Yong’anli",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E6%B5%B7%E5%8F%8B%E9%85%92%E5%BA%97+%E5%8C%97%E4%BA%AC%E5%9B%BD%E8%B4%B8%E6%B0%B8%E5%AE%89%E9%87%8C%E5%9C%B0%E9%93%81%E7%AB%99&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "海友酒店 北京国贸永安里地铁站"
      }
    ]
  },
  {
    "id": "day-5",
    "overview": {
      "title": "หอฟ้าและพระราชวังต้องห้าม",
      "stops": [
        "Temple of Heaven",
        "Forbidden City",
        "Jingshan Park และจุดชมวิว Wanchun Pavilion"
      ]
    },
    "dayNumber": 5,
    "date": "2026-12-09",
    "locationId": "beijing",
    "briefing": {
      "title": "Temple of Heaven → Forbidden City → Jingshan",
      "intro": "เน้นหอฟ้าเช้า เดินกู้กงไม่นาน ขึ้น Wanchun Pavilion ก่อนพระอาทิตย์ตก",
      "points": [
        {
          "label": "พักคืนนี้",
          "text": "Hi Inn Yong’anli"
        },
        {
          "label": "โปรดทราบ",
          "text": "ถ้า Forbidden City มีรอบจองกำหนดแน่นอนให้ยึดตามบัตรจริง"
        },
        {
          "label": "โปรดทราบ",
          "text": "Tiananmen Square เป็น optional ไม่ยัดให้เสียเวลาที่ Jingshan"
        },
        {
          "label": "โปรดทราบ",
          "text": "แสงเย็นประมาณ 16:50 ต้องเผื่อเวลาผ่านจุดตรวจ"
        }
      ],
      "dialogs": [
        {
          "id": "d5-optional",
          "label": "กิจกรรมทางเลือก",
          "title": "กิจกรรมทางเลือก",
          "groups": [
            {
              "label": "Sanlitun ช้อปปิ้ง / อาหารเย็น",
              "items": [
                "เวลาตามแผน 18:00–20:00",
                "三里屯太古里"
              ]
            },
            {
              "label": "Tiananmen Square · 天安门广场",
              "items": [
                "เพิ่มได้หากเวลาพอและตรวจเงื่อนไขการเข้าชมแล้ว แผนหลักวันนี้คือหอฟ้า กู้กง และจิ่งซาน"
              ]
            }
          ]
        }
      ]
    },
    "items": [
      {
        "id": "d5-stop-01",
        "type": "other",
        "time": "07:30",
        "title": "จาก Hi Inn ไป Temple of Heaven East Gate",
        "icon": "metro",
        "details": {
          "description": "เวลาตามแผน 07:30–08:00",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E5%A4%A9%E5%9D%9B%E5%85%AC%E5%9B%AD%E4%B8%9C%E9%97%A8&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "天坛公园东门"
      },
      {
        "id": "d5-stop-02",
        "type": "activity",
        "time": "08:00",
        "title": "Temple of Heaven",
        "icon": "landmark",
        "details": {
          "description": "ยืนยันบัตรแล้ว · เวลาเที่ยวตามแผน 08:00–10:30 · ควรมี Combined Ticket หากต้องการเข้าหอ祈年殿; อาคารสำคัญเริ่มเปิดประมาณ 08:00",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E5%A4%A9%E5%9D%9B%E5%85%AC%E5%9B%AD&callnative=0",
          "referenceLabel": "Amap",
          "entranceFee": "Temple of Heaven combined pass winter ¥28 ต่อคน (ราคาอ้างอิง)"
        },
        "titleZh": "天坛公园"
      },
      {
        "id": "d5-stop-03",
        "type": "activity",
        "time": "10:30",
        "title": "อาหารกลางวัน + พัก",
        "icon": "food",
        "details": {
          "description": "เวลาตามแผน 10:30–11:45 · จุดกินอาจเลือกใกล้หอฟ้าหรือทางไปกู้กง ไม่จำเป็นต้องแวะ Qianmen",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E5%89%8D%E9%97%A8%E5%A4%A7%E8%A1%97&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "前门大街"
      },
      {
        "id": "d5-stop-04",
        "type": "other",
        "time": "11:45",
        "title": "เดินทางไปทางเข้า Forbidden City Wumen",
        "icon": "metro",
        "details": {
          "description": "เวลาตามแผน 11:45–12:45 · Didi ไปจุดใกล้ Donghuamen แล้วเดินเข้าประตู 午门; ไม่มีรถส่งตรงประตู",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E6%95%85%E5%AE%AB%E5%8D%9A%E7%89%A9%E9%99%A2%E5%8D%88%E9%97%A8&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "故宫博物院午门"
      },
      {
        "id": "d5-stop-05",
        "type": "activity",
        "time": "12:45",
        "title": "Forbidden City / Palace Museum",
        "icon": "landmark",
        "details": {
          "description": "ยืนยันบัตรแล้ว · เวลาเที่ยวตามแผน 12:45–14:30 · เข้าเฉพาะประตูใต้ 午门; ออกประตูเหนือ 神武门; ผู้ใช้ตั้งใจเดินชมเส้นหลัก ~1.5–2 ชั่วโมง",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E6%95%85%E5%AE%AB%E5%8D%9A%E7%89%A9%E9%99%A2&callnative=0",
          "referenceLabel": "Amap",
          "entranceFee": "Forbidden City low season ¥40 ต่อคน (ราคาอ้างอิง)"
        },
        "titleZh": "故宫博物院"
      },
      {
        "id": "d5-stop-06",
        "type": "other",
        "time": "14:30",
        "title": "ออก Shenwu Gate ขึ้น Jingshan Park",
        "icon": "metro",
        "details": {
          "description": "เวลาตามแผน 14:30–15:20 · เดินขึ้นเนินหินประมาณ 10–20 นาที ระวังลื่น",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E6%99%AF%E5%B1%B1%E5%85%AC%E5%9B%AD%E5%8D%97%E9%97%A8&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "景山公园南门"
      },
      {
        "id": "d5-stop-07",
        "type": "activity",
        "time": "15:20",
        "title": "Wanchun Pavilion / วิวกู้กง",
        "icon": "landmark",
        "details": {
          "description": "ยืนยันบัตรแล้ว · เวลาเที่ยวตามแผน 15:20–16:40 · จุดชมวิวหลังคากู้กง; ใกล้พระอาทิตย์ตก ~16:50",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E6%99%AF%E5%B1%B1%E5%85%AC%E5%9B%AD%E4%B8%87%E6%98%A5%E4%BA%AD&callnative=0",
          "referenceLabel": "Amap",
          "entranceFee": "Jingshan Park ¥2 ต่อคน (ราคาอ้างอิง)"
        },
        "titleZh": "景山公园万春亭"
      }
    ]
  },
  {
    "id": "day-6",
    "overview": {
      "title": "กำแพงเมืองจีนที่ Mutianyu",
      "stops": [
        "เดินทางผ่าน Huairou ไป Mutianyu",
        "ขึ้น Chairlift และเดินช่วงหอ 6–10",
        "ลง Toboggan หากเปิดให้บริการ"
      ]
    },
    "dayNumber": 6,
    "date": "2026-12-10",
    "locationId": "mutianyu",
    "briefing": {
      "title": "Mutianyu Great Wall + Toboggan",
      "intro": "ออกเช้ามืดไปกำแพงเมืองจีน เน้นถึงช่วงเปิดและขึ้น Chairlift เพื่อลง Toboggan",
      "points": [
        {
          "label": "พักคืนนี้",
          "text": "Hi Inn Yong’anli"
        },
        {
          "label": "โปรดทราบ",
          "text": "เน้นความปลอดภัยของ Toboggan เป็นอันดับแรก"
        },
        {
          "label": "โปรดทราบ",
          "text": "ถ้ารถ 916+H23 ต่อไม่ทัน ควรใช้ Didi เฉพาะช่วง Huairou"
        },
        {
          "label": "โปรดทราบ",
          "text": "เวลา 05:50, รอบ H23 และเปิดสไลเดอร์ต้องตรวจอีกครั้งก่อนใช้จริง"
        }
      ]
    },
    "items": [
      {
        "id": "d6-stop-01",
        "type": "other",
        "time": "04:40",
        "title": "ออกจาก Hi Inn ไป Dongzhimen",
        "icon": "metro",
        "details": {
          "description": "เวลาตามแผน 04:40–05:10 · Didi ไปจุดขึ้นรถ 916快 หรือ Didi ตรงไป Mutianyu หากต้องการมั่นใจเรื่องเวลา",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E4%B8%9C%E7%9B%B4%E9%97%A8%E4%BA%A4%E9%80%9A%E6%9E%A2%E7%BA%BD&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "东直门交通枢纽"
      },
      {
        "id": "d6-stop-02",
        "type": "other",
        "time": "05:50",
        "title": "รถเมล์ 916 Express ไป Huairou Beidajie",
        "icon": "train",
        "details": {
          "description": "เวลาตามแผน 05:50–07:30 · 05:50 เป็นเที่ยวแรกจากข้อมูลที่เคยตรวจ ไม่ใช่ตารางยืนยันวันนั้น",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E6%80%80%E6%9F%94%E5%8C%97%E5%A4%A7%E8%A1%97&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "怀柔北大街"
      },
      {
        "id": "d6-stop-03",
        "type": "other",
        "time": "07:30",
        "title": "ต่อไป Mutianyu Visitor Center",
        "icon": "metro",
        "details": {
          "description": "เวลาตามแผน 07:30–08:30 · เวลาไปถึงขึ้นกับการจราจรและรถต่อ · Didi จาก Huairou แนะนำเพื่อไม่รอ H23; H23/H24/H35/H36 เป็นทางเลือกตามรอบจริง",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E6%85%95%E7%94%B0%E5%B3%AA%E9%95%BF%E5%9F%8E%E6%B8%B8%E5%AE%A2%E4%B8%AD%E5%BF%83&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "慕田峪长城游客中心"
      },
      {
        "id": "d6-stop-04",
        "type": "activity",
        "time": "08:30",
        "title": "เข้าพื้นที่ / Shuttle / Chairlift",
        "icon": "landmark",
        "details": {
          "description": "เวลาตามแผน 08:30–09:15 · อุทยานกับ Chairlift/Toboggan อาจเปิดไม่พร้อมกัน ตรวจประกาศในวันเดินทาง",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E6%85%95%E7%94%B0%E5%B3%AA%E9%95%BF%E5%9F%8E&callnative=0",
          "referenceLabel": "Amap",
          "entranceFee": "Mutianyu entry ¥40 · Mutianyu in-park shuttle return ¥15 ต่อคน (ราคาอ้างอิง)"
        },
        "titleZh": "慕田峪长城"
      },
      {
        "id": "d6-stop-05",
        "type": "activity",
        "time": "09:15",
        "title": "เดินกำแพงบริเวณ Tower 6–10",
        "icon": "landmark",
        "details": {
          "description": "เวลาตามแผน 09:15–10:30 · เดินตามกำลังและเวลา สามารถลดเหลือ Tower 6–8",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E6%85%95%E7%94%B0%E5%B3%AA%E9%95%BF%E5%9F%8E6%E5%8F%B7%E6%95%8C%E6%A5%BC&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "慕田峪长城6号敌楼"
      },
      {
        "id": "d6-stop-06",
        "type": "activity",
        "time": "10:30",
        "title": "Toboggan ลงเขา",
        "icon": "ticket",
        "details": {
          "description": "ยืนยันบัตรแล้ว · เวลาเที่ยวตามแผน 10:30–11:30 · อาจปิดกรณีหิมะ น้ำแข็ง ฝน ลมแรง แม้มีตั๋วแล้ว",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E6%85%95%E7%94%B0%E5%B3%AA%E6%BB%91%E9%81%93&callnative=0",
          "referenceLabel": "Amap",
          "entranceFee": "Mutianyu Chairlift up + Toboggan down ¥140 ต่อคน (ราคาอ้างอิง)"
        },
        "titleZh": "慕田峪滑道"
      },
      {
        "id": "d6-stop-07",
        "type": "other",
        "time": "12:00",
        "title": "เดินทางกลับปักกิ่ง",
        "icon": "metro",
        "details": {
          "description": "เวลาตามแผน 12:00–15:30 · Didi จาก Mutianyu ไป Huairou แล้ว 916 Express หรือ Didi กลับตรง",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E4%B8%9C%E7%9B%B4%E9%97%A8%E4%BA%A4%E9%80%9A%E6%9E%A2%E7%BA%BD&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "东直门交通枢纽"
      },
      {
        "id": "d6-stop-08",
        "type": "activity",
        "time": "17:00",
        "title": "พัก / อาหารเย็นใกล้โรงแรม",
        "icon": "food",
        "details": {
          "description": "เวลาตามแผน 17:00–19:00",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E6%B0%B8%E5%AE%89%E9%87%8C&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "永安里"
      }
    ]
  },
  {
    "id": "day-7",
    "overview": {
      "title": "ศิลปะและวัดลามะ",
      "stops": [
        "798 Art District",
        "Lama Temple",
        "Galaxy SOHO หรือ Wangfujing (ทางเลือก)"
      ]
    },
    "dayNumber": 7,
    "date": "2026-12-11",
    "locationId": "beijing",
    "briefing": {
      "title": "798 Art District → Lama Temple → Galaxy SOHO",
      "intro": "เที่ยวงานศิลป์ วัด และอาคารดีไซน์ พร้อมช้อปปิ้ง Wangfujing ตอนเย็น",
      "points": [
        {
          "label": "พักคืนนี้",
          "text": "Hi Inn Yong’anli"
        },
        {
          "label": "โปรดทราบ",
          "text": "798 เวลา 08:00 เร็วเกินไปถ้าต้องการเข้าร้าน"
        },
        {
          "label": "โปรดทราบ",
          "text": "อาคาร Galaxy SOHO เป็นจุดเสริม ตัดได้ถ้าเหนื่อย"
        }
      ],
      "dialogs": [
        {
          "id": "d7-optional",
          "label": "กิจกรรมทางเลือก",
          "title": "กิจกรรมทางเลือก",
          "groups": [
            {
              "label": "Galaxy SOHO",
              "items": [
                "เวลาตามแผน 16:00–16:45 · ถ่ายภาพภายนอกอาคาร",
                "银河SOHO"
              ]
            },
            {
              "label": "Wangfujing",
              "items": [
                "เวลาตามแผน 17:00–19:30 · กินเย็น ช้อปปิ้ง",
                "王府井步行街"
              ]
            }
          ]
        }
      ]
    },
    "items": [
      {
        "id": "d7-stop-01",
        "type": "activity",
        "time": "09:30",
        "title": "798 Art District",
        "icon": "landmark",
        "details": {
          "description": "ยืนยันบัตรแล้ว · เวลาเที่ยวตามแผน 09:30–12:00 · ร้านและแกลเลอรีหลายแห่งเปิดราว 10–11 โมง; พื้นที่เดินทั่วไปเปิดเดินได้",
          "referenceUrl": "https://uri.amap.com/search?keyword=798%E8%89%BA%E6%9C%AF%E5%8C%BA&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "798艺术区"
      },
      {
        "id": "d7-stop-02",
        "type": "other",
        "time": "12:00",
        "title": "อาหารกลางวัน / ย้ายไป Lama Temple",
        "icon": "metro",
        "details": {
          "description": "เวลาตามแผน 12:00–13:30",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E9%9B%8D%E5%92%8C%E5%AE%AB&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "雍和宫"
      },
      {
        "id": "d7-stop-03",
        "type": "activity",
        "time": "13:30",
        "title": "Lama Temple",
        "icon": "landmark",
        "details": {
          "description": "ยืนยันบัตรแล้ว · เวลาเที่ยวตามแผน 13:30–15:30 · ฤดูหนาวอาจปิดรับเข้าประมาณ 16:00; เผื่อเวลาไหว้พระ",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E9%9B%8D%E5%92%8C%E5%AE%AB&callnative=0",
          "referenceLabel": "Amap",
          "entranceFee": "Lama Temple ¥25 ต่อคน (ราคาอ้างอิง)"
        },
        "titleZh": "雍和宫"
      }
    ]
  },
  {
    "id": "day-8",
    "overview": {
      "title": "พระราชวังฤดูร้อน → ต้าซิง",
      "stops": [
        "Summer Palace",
        "กลับ Hi Inn รับกระเป๋า",
        "พัก CSN Pearl ใกล้สนามบิน PKX"
      ]
    },
    "dayNumber": 8,
    "date": "2026-12-12",
    "locationId": "beijing",
    "briefing": {
      "title": "Summer Palace → รับกระเป๋า → โรงแรมสนามบิน",
      "intro": "เที่ยววังฤดูร้อนช่วงเช้า วันเสาร์คนอาจมาก แล้วย้ายไปพักใกล้ PKX",
      "points": [
        {
          "label": "พักคืนนี้",
          "text": "Beijing CSN Pearl Hotel"
        },
        {
          "label": "โปรดทราบ",
          "text": "แนะนำตัด Phoenix Center หากเหนื่อยหรือหิมะตก"
        },
        {
          "label": "โปรดทราบ",
          "text": "ก่อนกลับ PKX เผื่อรอบรถ Shuttle"
        }
      ],
      "dialogs": [
        {
          "id": "d8-optional",
          "label": "กิจกรรมทางเลือก",
          "title": "กิจกรรมทางเลือก",
          "groups": [
            {
              "label": "Phoenix International Media Center",
              "items": [
                "เวลาตามแผน 13:30–14:30 · เลือกถ่ายภาพภายนอกเท่านั้น; อยู่ไกลจาก Summer Palace และอาจต้องตัด",
                "凤凰国际传媒中心"
              ]
            }
          ]
        }
      ]
    },
    "items": [
      {
        "id": "d8-stop-01",
        "type": "other",
        "time": "07:30",
        "title": "เช็กเอาต์ Hi Inn / ฝากกระเป๋า",
        "icon": "hotel",
        "details": {
          "description": "เวลาตามแผน 07:30–08:30",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E6%B5%B7%E5%8F%8B%E9%85%92%E5%BA%97+%E5%8C%97%E4%BA%AC%E5%9B%BD%E8%B4%B8%E6%B0%B8%E5%AE%89%E9%87%8C%E5%9C%B0%E9%93%81%E7%AB%99&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "海友酒店 北京国贸永安里地铁站"
      },
      {
        "id": "d8-stop-02",
        "type": "activity",
        "time": "09:00",
        "title": "Summer Palace",
        "icon": "landmark",
        "details": {
          "description": "ยืนยันบัตรแล้ว · เวลาเที่ยวตามแผน 09:00–12:00 · เข้าประตูเหนือ หรือเลือกประตูตามจุดชมเป้าหมาย · Metro Line 1 → Xidan → Line 4 → Beigongmen (ตัวเลือก)",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E9%A2%90%E5%92%8C%E5%9B%AD%E5%8C%97%E5%AE%AB%E9%97%A8&callnative=0",
          "referenceLabel": "Amap",
          "entranceFee": "Summer Palace regular entry winter ¥20 ต่อคน (ราคาอ้างอิง)"
        },
        "titleZh": "颐和园北宫门"
      },
      {
        "id": "d8-stop-03",
        "type": "activity",
        "time": "12:00",
        "title": "อาหารกลางวัน / เดินทางกลับโซนเมือง",
        "icon": "food",
        "details": {
          "description": "เวลาตามแผน 12:00–13:30"
        }
      },
      {
        "id": "d8-stop-05",
        "type": "other",
        "time": "14:30",
        "title": "กลับ Hi Inn / รับกระเป๋า",
        "icon": "hotel",
        "details": {
          "description": "เวลาตามแผน 14:30–16:30",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E6%B5%B7%E5%8F%8B%E9%85%92%E5%BA%97+%E5%8C%97%E4%BA%AC%E5%9B%BD%E8%B4%B8%E6%B0%B8%E5%AE%89%E9%87%8C%E5%9C%B0%E9%93%81%E7%AB%99&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "海友酒店 北京国贸永安里地铁站"
      },
      {
        "id": "d8-stop-06",
        "type": "other",
        "time": "17:00",
        "title": "ไป PKX และเช็กอิน CSN Pearl",
        "icon": "metro",
        "details": {
          "description": "เวลาตามแผน 17:00–19:30 · Metro ไป Caoqiao → Daxing Airport Express → Shuttle โรงแรม หรือ Didi",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E5%8C%97%E4%BA%AC%E5%8D%97%E8%88%AA%E6%98%8E%E7%8F%A0%E9%85%92%E5%BA%97+%E5%A4%A7%E5%85%B4%E6%9C%BA%E5%9C%BA%E5%BA%97&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "北京南航明珠酒店 大兴机场店"
      }
    ]
  },
  {
    "id": "day-9",
    "overview": {
      "title": "ปักกิ่ง → เชียงใหม่",
      "stops": [
        "รถรับส่งจากโรงแรมไปสนามบิน PKX",
        "บิน CZ3000 ไปกวางโจว",
        "ต่อ CZ3033 กลับเชียงใหม่"
      ]
    },
    "dayNumber": 9,
    "date": "2026-12-13",
    "locationId": "beijing",
    "briefing": {
      "title": "บินกลับประเทศไทย",
      "intro": "จากโรงแรม CSN Pearl ไป PKX แล้วต่อเครื่อง Guangzhou กลับเชียงใหม่",
      "points": [
        {
          "label": "โปรดทราบ",
          "text": "ตรวจเวลากระเป๋าโหลดผ่านถึง CNX และขั้นตอนต่อเครื่องกับสายการบิน"
        }
      ]
    },
    "items": [
      {
        "id": "d9-stop-01",
        "type": "other",
        "time": "05:30",
        "title": "รถ Shuttle โรงแรมไป PKX",
        "icon": "metro",
        "details": {
          "description": "เวลาตามแผน 05:30–06:15 · ตั้งเป้าไปถึงก่อนเที่ยวบิน 09:00 ประมาณ 3 ชั่วโมง",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E5%8C%97%E4%BA%AC%E5%A4%A7%E5%85%B4%E5%9B%BD%E9%99%85%E6%9C%BA%E5%9C%BA&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "北京大兴国际机场"
      },
      {
        "id": "d9-cz3000",
        "type": "flight",
        "time": "09:00",
        "title": "China Southern CZ3000 PKX → CAN",
        "airline": "China Southern Airlines",
        "flightNumber": "CZ3000",
        "departureAirport": "PKX",
        "departureTime": "09:00",
        "arrivalAirport": "CAN",
        "arrivalTime": "12:45"
      },
      {
        "id": "d9-stop-03",
        "type": "other",
        "time": "12:45",
        "title": "ต่อเครื่องที่ CAN / ตรวจ Gate",
        "icon": "hotel",
        "details": {
          "description": "เวลาตามแผน 12:45–15:00"
        }
      },
      {
        "id": "d9-cz3033",
        "type": "flight",
        "time": "15:40",
        "title": "China Southern CZ3033 CAN → CNX",
        "airline": "China Southern Airlines",
        "flightNumber": "CZ3033",
        "departureAirport": "CAN",
        "departureTime": "15:40",
        "arrivalAirport": "CNX",
        "arrivalTime": "17:50"
      }
    ]
  }
];
