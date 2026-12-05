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
                "ตรวจรอบเปิด Toboggan, ลม หิมะ น้ำแข็ง วันที่ 9 ธ.ค.",
                "ตรวจวิธีเดินทางระหว่าง Voyage Garden Hotel กับ PKX",
                "ตรวจเวลาเปิดจริง Universal และสิทธิตั๋วที่จองไว้",
                "จัดกระเป๋า daypack ให้สะดวกฝากที่ Ruyi วันที่ 8",
                "ตรวจเงื่อนไขการซื้อบัตร Forbidden City หน้างานสำหรับวันที่ 10 ธ.ค."
              ]
            }
          ],
          "intro": "ยืนยันเที่ยวบิน รถไฟ โรงแรม และบัตรที่ระบุว่าจองแล้วในแผน · Forbidden City วางแผนซื้อบัตรหน้างาน"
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
                "Shuangjing สาย 7 ตรงไป Universal Resort ทางออก B/C/D → เดินตามป้าย Universal CityWalk"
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
                "Yong’anli สาย 1 → Jianguomen สาย 2 → Dongzhimen ทางออก E ตามป้ายฮับ → 916快 ลง 怀柔北大街 → ต่อ Didi ถึง 慕田峪长城游客中心"
              ]
            },
            {
              "label": "Hi Inn → Summer Palace",
              "items": [
                "Line 1 to Xidan → Line 4 to Beigongmen"
              ]
            },
            {
              "label": "Hi Inn → Voyage Garden Hotel",
              "items": [
                "12 ธ.ค. รับกระเป๋าแล้วเดินทางไปโรงแรมใกล้ PKX ช่วง 16:00–19:00"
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
        },
        {
          "id": "trip-amap",
          "label": "ชื่อจีนสำหรับ Amap",
          "title": "ชื่อจีนสำหรับ Amap",
          "places": [
            {
              "name": "Mutianyu Visitor Center",
              "zh": "慕田峪长城游客中心",
              "url": "https://uri.amap.com/search?keyword=%E6%85%95%E7%94%B0%E5%B3%AA%E9%95%BF%E5%9F%8E%E6%B8%B8%E5%AE%A2%E4%B8%AD%E5%BF%83&callnative=0"
            },
            {
              "name": "Chairlift / Toboggan",
              "zh": "慕田峪长城滑道",
              "url": "https://uri.amap.com/search?keyword=%E6%85%95%E7%94%B0%E5%B3%AA%E9%95%BF%E5%9F%8E%E6%BB%91%E9%81%93&callnative=0"
            },
            {
              "name": "Temple of Heaven East Gate",
              "zh": "天坛公园东门",
              "url": "https://uri.amap.com/search?keyword=%E5%A4%A9%E5%9D%9B%E5%85%AC%E5%9B%AD%E4%B8%9C%E9%97%A8&callnative=0"
            },
            {
              "name": "Forbidden City Wumen",
              "zh": "故宫博物院午门",
              "url": "https://uri.amap.com/search?keyword=%E6%95%85%E5%AE%AB%E5%8D%9A%E7%89%A9%E9%99%A2%E5%8D%88%E9%97%A8&callnative=0"
            },
            {
              "name": "Jingshan Wanchun Pavilion",
              "zh": "景山公园万春亭",
              "url": "https://uri.amap.com/search?keyword=%E6%99%AF%E5%B1%B1%E5%85%AC%E5%9B%AD%E4%B8%87%E6%98%A5%E4%BA%AD&callnative=0"
            },
            {
              "name": "Lama Temple",
              "zh": "雍和宫",
              "url": "https://uri.amap.com/search?keyword=%E9%9B%8D%E5%92%8C%E5%AE%AB&callnative=0"
            },
            {
              "name": "Summer Palace North Gate",
              "zh": "颐和园北宫门",
              "url": "https://uri.amap.com/search?keyword=%E9%A2%90%E5%92%8C%E5%9B%AD%E5%8C%97%E5%AE%AB%E9%97%A8&callnative=0"
            },
            {
              "name": "798 Art District",
              "zh": "798艺术区",
              "url": "https://uri.amap.com/search?keyword=798%E8%89%BA%E6%9C%AF%E5%8C%BA&callnative=0"
            },
            {
              "name": "Galaxy SOHO",
              "zh": "银河SOHO",
              "url": "https://uri.amap.com/search?keyword=%E9%93%B6%E6%B2%B3SOHO&callnative=0"
            },
            {
              "name": "Phoenix Center",
              "zh": "凤凰国际传媒中心",
              "url": "https://uri.amap.com/search?keyword=%E5%87%A4%E5%87%B0%E5%9B%BD%E9%99%85%E4%BC%A0%E5%AA%92%E4%B8%AD%E5%BF%83&callnative=0"
            },
            {
              "name": "Wangfujing",
              "zh": "王府井步行街",
              "url": "https://uri.amap.com/search?keyword=%E7%8E%8B%E5%BA%9C%E4%BA%95%E6%AD%A5%E8%A1%8C%E8%A1%97&callnative=0"
            },
            {
              "name": "Sanlitun",
              "zh": "三里屯太古里",
              "url": "https://uri.amap.com/search?keyword=%E4%B8%89%E9%87%8C%E5%B1%AF%E5%A4%AA%E5%8F%A4%E9%87%8C&callnative=0"
            }
          ]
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
          "description": "ยืนยันที่พักแล้ว · ตั้งแต่ประมาณ 23:00 · แจ้งโรงแรมเมื่อถึง; จุดนัดพบตามอาคารผู้โดยสาร: T2 Gate 46 L3 หรือ T3 Gate 63 L4 ตามข้อความโรงแรม",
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
        "บินไป PKX แล้วต่อรถไฟ G8843",
        "เช็กอิน Vienna Hotel",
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
        "time": "15:00",
        "title": "ไป Vienna Hotel / เช็กอิน",
        "icon": "metro",
        "details": {
          "description": "ยืนยันที่พักแล้ว · คาดว่าเช็กอินประมาณ 15:00 · Didi หรือ Metro Line 6 → Jinzhonghe Dajie → Line 5 → Yixingbubei",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E7%BB%B4%E4%B9%9F%E7%BA%B3%E9%85%92%E5%BA%97+%E5%A4%A9%E6%B4%A5%E5%AE%9C%E5%85%B4%E5%9F%A0%E5%8C%97%E5%9C%B0%E9%93%81%E7%AB%99&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "维也纳酒店 天津宜兴埠北地铁站"
      },
      {
        "id": "d2-haihe-tianjin-eye",
        "time": "16:00",
        "title": "Haihe River + Tianjin Eye",
        "type": "activity",
        "icon": "landmark",
        "titleZh": "天津之眼",
        "details": {
          "description": "เวลาเที่ยวประมาณ 16:00–19:00 · เดินริมแม่น้ำ Haihe แวะสะพาน Jiefang และชม Tianjin Eye",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E5%A4%A9%E6%B4%A5%E4%B9%8B%E7%9C%BC&callnative=0",
          "referenceLabel": "Amap"
        }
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
          "description": "เวลาตามแผน 07:30–08:00 · ตรวจบริการฝากกระเป๋าหน้างาน และเวลารับคืนก่อนรถไฟ",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E5%A4%A9%E6%B4%A5%E7%AB%99&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "天津站"
      },
      {
        "id": "d3-streets",
        "time": "08:00",
        "title": "Five Great Avenues + Minyuan Square",
        "type": "activity",
        "icon": "landmark",
        "titleZh": "五大道",
        "details": {
          "description": "เวลาเที่ยวตามแผน 08:00–10:30",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E4%BA%94%E5%A4%A7%E9%81%93&callnative=0",
          "referenceLabel": "Amap"
        }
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
        "time": "13:30",
        "title": "Ancient Culture Street",
        "icon": "landmark",
        "details": {
          "description": "เวลาตามแผน 13:30–15:30 · ช้อปปิ้งและของกินท้องถิ่น",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E5%A4%A9%E6%B4%A5%E5%8F%A4%E6%96%87%E5%8C%96%E8%A1%97&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "天津古文化街"
      },
      {
        "id": "d3-stop-06",
        "type": "other",
        "time": "15:30",
        "title": "รับกระเป๋า / ไปสถานี / ผ่านจุดตรวจ",
        "icon": "hotel",
        "details": {
          "description": "เวลาตามแผน 15:30–17:20 · เผื่อเวลามากไว้ก่อนรถ 17:54",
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
        "time": "19:30",
        "title": "เดินทางไป Ruyi FREEY / เช็กอิน",
        "icon": "metro",
        "details": {
          "description": "ยืนยันที่พักแล้ว · คาดว่าเช็กอินประมาณ 19:30 · Beijing South Metro Line 14 → Shilihe → Line 10 → Shuangjing หรือ Didi",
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
          "text": "จองบัตรวันที่ 8 ธ.ค. แล้ว · วางแผนเข้าประมาณ 09:00 และอยู่ถึงช่วงเย็น ตรวจเวลาเปิดสวน เครื่องเล่น รอบโชว์ และสิทธิ์ Express ในแอปทางการ"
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
          "id": "d4-universal-transit",
          "label": "วิธีไป Universal · สาย 7",
          "title": "ไป Universal Beijing จาก Ruyi FREEY",
          "groups": [
            {
              "label": "1. ขึ้นสาย 7 ที่ Shuangjing · 双井站",
              "items": [
                "เดินจากโรงแรมไปสถานีตาม Amap เลือกทางเข้าที่แอปแนะนำจากตำแหน่งจริง ตามป้าย 7号线 ไปทาง Universal Resort · 环球度假区 ไม่ต้องเปลี่ยนสาย"
              ]
            },
            {
              "label": "2. ลงสุดสาย Universal Resort · 环球度假区站",
              "items": [
                "ใช้ทางออก B, C หรือ D ตามป้าย 北京环球城市大道 / Universal CityWalk แล้วเดินประมาณ 7 นาทีถึงจุดตรวจความปลอดภัย จากนั้นเดินผ่าน CityWalk ตามป้าย Universal Studios Beijing"
              ]
            },
            {
              "label": "3. ขากลับไปเอากระเป๋า",
              "items": [
                "กลับสถานี Universal Resort ขึ้นสาย 7 ฝั่ง Beijing West Railway Station · 北京西站 ลง Shuangjing แล้วเดินกลับ Ruyi ตรวจเวลารถเที่ยวสุดท้ายจากป้ายสถานี"
              ]
            }
          ],
          "note": "ให้ยึดป้ายสถานีและทางออกที่เปิดในวันเดินทาง"
        },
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
          "description": "เวลาตามแผน 08:00–09:00 · จาก Shuangjing ขึ้นสาย 7 มุ่งหน้า Universal Resort ลงสุดสาย ใช้ทางออก B, C หรือ D ตามป้าย Universal CityWalk แล้วเดินไปจุดตรวจ",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E7%8E%AF%E7%90%83%E5%BA%A6%E5%81%87%E5%8C%BA%E7%AB%99&callnative=0",
          "referenceLabel": "Amap",
          "metroStation": "Universal Resort · 环球度假区",
          "metroExit": "B / C / D"
        },
        "titleZh": "环球度假区站"
      },
      {
        "id": "d4-stop-03",
        "type": "activity",
        "title": "Universal Beijing Resort",
        "icon": "ticket",
        "details": {
          "description": "จองบัตรแล้ว วันที่ 8 ธ.ค. · วางแผนเข้าสวนประมาณ 09:00 และอยู่ถึงช่วงเย็นตามเวลาเปิดจริง",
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
          "description": "หลังสวนปิด เดินทางด้วยสาย 7 กลับ Shuangjing แล้วรับกระเป๋าที่ Ruyi",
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
          "description": "ยืนยันที่พักแล้ว · เข้าเช็กอินหลังรับกระเป๋า · Didi สะดวกหากมีกระเป๋า หรือ Metro Line 10 → Guomao → Line 1 → Yong’anli",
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
      "title": "กำแพงเมืองจีนที่ Mutianyu",
      "stops": [
        "ออกจากตัวเมือง 09:00–09:30 (แผนแนะนำ)",
        "เที่ยวกำแพง Mutianyu ช่วง 12:30–15:00",
        "ขึ้น Chairlift และลง Toboggan หากเปิดให้บริการ"
      ]
    },
    "dayNumber": 5,
    "date": "2026-12-09",
    "locationId": "mutianyu",
    "briefing": {
      "title": "Mutianyu Great Wall + Toboggan",
      "intro": "Recommended Plan · ออกช่วงสายเพื่อเที่ยวกำแพงช่วงบ่าย และย้าย Lama Temple ไปวันที่ 11 ธ.ค.",
      "points": [
        {
          "label": "พักคืนนี้",
          "text": "Hi Inn Yong’anli"
        },
        {
          "label": "เครื่องเล่น",
          "text": "เวลาอ้างอิงฤดูหนาว 09:00–16:30 ต้องเช็กเวลาเปิดจริง สภาพอากาศ และรอบสุดท้ายก่อนออกเดินทาง"
        }
      ],
      "dialogs": [
        {
          "id": "d5-mutianyu-transit",
          "label": "วิธีขึ้นรถไป Mutianyu",
          "title": "ไปกำแพงเมืองจีน Mutianyu จาก Hi Inn",
          "groups": [
            {
              "label": "1. รถไฟใต้ดินไป Dongzhimen · 东直门站",
              "items": [
                "จาก Yong’anli · 永安里 ขึ้นสาย 1 ฝั่งตะวันตกไป Jianguomen · 建国门 เปลี่ยนสาย 2 ฝั่งไป Chaoyangmen · 朝阳门 แล้วลง Dongzhimen",
                "มองหาทางออก E และป้าย 东直门交通枢纽 (Dongzhimen Transport Hub) ตรวจทางเชื่อมจากป้ายในสถานี หรือเรียก Didi จากโรงแรมไปที่ฮับโดยตรง"
              ]
            },
            {
              "label": "2. ขึ้น 916 Express · 916快",
              "items": [
                "ขึ้นรถใน Dongzhimen Transport Hub มุ่งหน้า Huairou · 怀柔 เช็กป้าย 快 ให้ตรงกับรถด่วน แล้วลง Huairou Beidajie · 怀柔北大街"
              ]
            },
            {
              "label": "3. ต่อ Didi หรือรถท้องถิ่น",
              "items": [
                "เพื่อให้ทัน Toboggan แนะนำเรียก Didi จาก 怀柔北大街 ไป 慕田峪长城游客中心 (Mutianyu Visitor Center)",
                "ถ้าจะต่อรถเมล์ ให้เช็ก H23 ฝั่ง 铁矿峪 ใน Amap หรือถามคนขับว่าจอด 慕田峪环岛 หรือไม่ แล้วเดินตามป้ายไป Visitor Center ตรวจตำแหน่งป้ายขึ้นและรอบรถวันจริง"
              ]
            },
            {
              "label": "4. ที่ Visitor Center และขากลับ",
              "items": [
                "ต่อรถ Shuttle ภายใน แล้วตามป้าย Chairlift/Toboggan · 慕田峪长城滑道 เช็กเวลาเที่ยวสุดท้ายก่อนขึ้น",
                "ขากลับใช้ Didi ไปที่ป้าย 怀柔北大街 ฝั่งเข้าเมืองเพื่อต่อ 916快 กลับ Dongzhimen หรือเรียก Didi กลับโรงแรมโดยตรง"
              ]
            }
          ],
          "note": "ตั้งเป้าออกจากโรงแรม 09:00–09:30 ถ้าการรอต่อรถทำให้เสี่ยงถึงหลัง 12:30 ให้พิจารณา Didi ตรงไป Visitor Center"
        },
        {
          "id": "d5-wall-alternative",
          "label": "Alternative · แผนแวะ Lama Temple",
          "title": "Alternative · Lama Temple แล้วไป Mutianyu",
          "intro": "แผนเดิมวันที่ 9 ธ.ค. อาจเหลือเวลาเล่น Toboggan น้อยลง ให้เช็กเวลาเปิดจริงก่อนเลือก",
          "groups": [
            {
              "label": "09:00–10:30",
              "items": [
                "Lama Temple · 雍和宫"
              ]
            },
            {
              "label": "11:00–13:00",
              "items": [
                "เดินทางไป Mutianyu"
              ]
            },
            {
              "label": "13:00–15:30",
              "items": [
                "เที่ยวกำแพงและขึ้น Chairlift / ลง Toboggan หากทันรอบ"
              ]
            },
            {
              "label": "16:00–19:00",
              "items": [
                "กลับปักกิ่ง หากเข้าวัดแล้วให้ข้าม Lama Temple วันที่ 11 ธ.ค."
              ]
            }
          ]
        }
      ]
    },
    "items": [
      {
        "id": "d5-wall-depart",
        "time": "09:00",
        "title": "ออกจากตัวเมืองไป Mutianyu",
        "type": "other",
        "icon": "train",
        "details": {
          "description": "แนะนำออก 09:00–09:30 · Yong’anli สาย 1 → Jianguomen สาย 2 → Dongzhimen ทางออก E ตามป้าย Transport Hub · ขึ้น 916快 ลง 怀柔北大街 แล้วต่อ Didi ไป Visitor Center",
          "metroStation": "Dongzhimen · 东直门站",
          "metroExit": "E · ตามป้าย 东直门交通枢纽",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E4%B8%9C%E7%9B%B4%E9%97%A8%E4%BA%A4%E9%80%9A%E6%9E%A2%E7%BA%BD&city=Beijing&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "东直门交通枢纽"
      },
      {
        "id": "d5-wall-arrive",
        "time": "11:30",
        "title": "Mutianyu Visitor Center",
        "type": "activity",
        "icon": "landmark",
        "titleZh": "慕田峪长城游客中心",
        "details": {
          "description": "ตั้งเป้าถึงช่วง 11:30–12:30 · ต่อ Shuttle ภายในไปจุดขึ้นกำแพง",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E6%85%95%E7%94%B0%E5%B3%AA%E9%95%BF%E5%9F%8E%E6%B8%B8%E5%AE%A2%E4%B8%AD%E5%BF%83&callnative=0",
          "referenceLabel": "Amap",
          "entranceFee": "บัตรเข้า ¥40/คน · Shuttle ไป–กลับ ¥15/คน (ราคาอ้างอิง)"
        }
      },
      {
        "id": "d5-wall-visit",
        "time": "12:30",
        "title": "Mutianyu · Chairlift ขึ้น + Toboggan ลง",
        "type": "activity",
        "icon": "ticket",
        "titleZh": "慕田峪长城滑道",
        "details": {
          "description": "ยืนยันบัตรแล้ว · เวลาเที่ยวตามแผน 12:30–15:00 · เช็กการเดินเครื่องและรอบสุดท้ายก่อนขึ้น",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E6%85%95%E7%94%B0%E5%B3%AA%E9%95%BF%E5%9F%8E%E6%BB%91%E9%81%93&callnative=0",
          "referenceLabel": "Amap",
          "entranceFee": "Chairlift ขึ้น + Toboggan ลง ประมาณ ¥140/คน"
        }
      },
      {
        "id": "d5-wall-return",
        "time": "16:00",
        "title": "เดินทางกลับปักกิ่ง",
        "type": "other",
        "icon": "train",
        "details": {
          "description": "เวลาเดินทางประมาณ 16:00–19:00 ปรับตามการจราจร"
        }
      }
    ]
  },
  {
    "id": "day-6",
    "overview": {
      "title": "หอฟ้าและพระราชวังต้องห้าม",
      "stops": [
        "Temple of Heaven",
        "Forbidden City (วางแผนซื้อบัตรหน้างาน)",
        "Jingshan Park และจุดชมวิว Wanchun Pavilion"
      ]
    },
    "dayNumber": 6,
    "date": "2026-12-10",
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
          "text": "Forbidden City ยังไม่ได้ซื้อบัตร วางแผนซื้อหน้างานวันที่ 10 ธ.ค. ควรตรวจช่องทางจำหน่ายและจำนวนบัตรก่อนเดินทาง"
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
          "id": "d6-optional",
          "label": "กิจกรรมทางเลือก",
          "title": "กิจกรรมทางเลือก",
          "groups": [
            {
              "label": "Sanlitun ช้อปปิ้ง / อาหารเย็น",
              "items": [
                "ทางเลือกตั้งแต่ 18:00 เป็นต้นไป",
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
        "id": "d6-stop-01",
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
        "id": "d6-stop-02",
        "type": "activity",
        "time": "08:00",
        "title": "Temple of Heaven",
        "icon": "landmark",
        "details": {
          "description": "ยืนยันบัตรแล้ว · เวลาเที่ยวตามแผน 08:00–10:00 · ควรมี Combined Ticket หากต้องการเข้าหอ祈年殿; อาคารสำคัญเริ่มเปิดประมาณ 08:00",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E5%A4%A9%E5%9D%9B%E5%85%AC%E5%9B%AD&callnative=0",
          "referenceLabel": "Amap",
          "entranceFee": "Temple of Heaven combined pass winter ¥28 ต่อคน (ราคาอ้างอิง)"
        },
        "titleZh": "天坛公园"
      },
      {
        "id": "d6-stop-03",
        "type": "activity",
        "time": "10:00",
        "title": "อาหารกลางวัน + พัก",
        "icon": "food",
        "details": {
          "description": "เวลาตามแผน 10:00–11:30 · จุดกินอาจเลือกใกล้หอฟ้าหรือทางไปกู้กง ไม่จำเป็นต้องแวะ Qianmen",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E5%89%8D%E9%97%A8%E5%A4%A7%E8%A1%97&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "前门大街"
      },
      {
        "id": "d6-stop-04",
        "thumbnail": "assets/images/activities/wumen.webp",
        "type": "other",
        "time": "11:30",
        "title": "เดินทางไปทางเข้า Forbidden City Wumen",
        "icon": "metro",
        "details": {
          "description": "เวลาตามแผน 11:30–12:30 · Didi ไปจุดใกล้ Donghuamen แล้วเดินเข้าประตู 午门; ไม่มีรถส่งตรงประตู",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E6%95%85%E5%AE%AB%E5%8D%9A%E7%89%A9%E9%99%A2%E5%8D%88%E9%97%A8&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "故宫博物院午门"
      },
      {
        "id": "d6-stop-05",
        "thumbnail": "assets/images/activities/taihedian.webp",
        "type": "activity",
        "time": "12:30",
        "title": "Forbidden City / Palace Museum",
        "icon": "landmark",
        "details": {
          "description": "ยังไม่ได้ซื้อบัตร · วางแผนซื้อหน้างานวันที่ 10 ธ.ค. ตามเงื่อนไขและจำนวนบัตรที่เปิดขาย · เวลาเที่ยวตามแผน 12:30–14:30 · เข้าเฉพาะประตูใต้ 午门; ออกประตูเหนือ 神武门; ผู้ใช้ตั้งใจเดินชมเส้นหลัก ~1.5–2 ชั่วโมง",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E6%95%85%E5%AE%AB%E5%8D%9A%E7%89%A9%E9%99%A2&callnative=0",
          "referenceLabel": "Amap",
          "entranceFee": "Forbidden City low season ¥40 ต่อคน (ราคาอ้างอิง)"
        },
        "titleZh": "故宫博物院"
      },
      {
        "id": "d6-stop-06",
        "thumbnail": "assets/images/activities/shenwumen.webp",
        "type": "other",
        "time": "14:30",
        "title": "ออก Shenwu Gate ขึ้น Jingshan Park",
        "icon": "metro",
        "details": {
          "description": "เวลาตามแผน 14:30–15:15 · เดินขึ้นเนินหินประมาณ 10–20 นาที ระวังลื่น",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E6%99%AF%E5%B1%B1%E5%85%AC%E5%9B%AD%E5%8D%97%E9%97%A8&callnative=0",
          "referenceLabel": "Amap"
        },
        "titleZh": "景山公园南门"
      },
      {
        "id": "d6-stop-07",
        "type": "activity",
        "time": "15:15",
        "title": "Wanchun Pavilion / วิวกู้กง",
        "icon": "landmark",
        "details": {
          "description": "ยืนยันบัตรแล้ว · เวลาเที่ยวตามแผน 15:15–16:45 · จุดชมวิวหลังคากู้กง; ใกล้พระอาทิตย์ตก ~16:50",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E6%99%AF%E5%B1%B1%E5%85%AC%E5%9B%AD%E4%B8%87%E6%98%A5%E4%BA%AD&callnative=0",
          "referenceLabel": "Amap",
          "entranceFee": "Jingshan Park ¥2 ต่อคน (ราคาอ้างอิง)"
        },
        "titleZh": "景山公园万春亭"
      }
    ]
  },
  {
    "id": "day-7",
    "overview": {
      "title": "ศิลปะและวัดลามะ",
      "stops": [
        "798 Art District",
        "Lama Temple (หากยังไม่ได้ไปวันที่ 9)",
        "Galaxy SOHO หรือ Wangfujing (ทางเลือก)"
      ]
    },
    "dayNumber": 7,
    "date": "2026-12-11",
    "locationId": "beijing",
    "briefing": {
      "title": "798 Art District → Lama Temple",
      "intro": "ชม 798 ช่วงเช้า แล้วไป Lama Temple ช่วงบ่ายหากยังไม่ได้ไปวันที่ 9",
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
                "เวลาตามแผน 16:00–17:00 · ถ่ายภาพภายนอกอาคาร",
                "银河SOHO"
              ]
            },
            {
              "label": "Wangfujing",
              "items": [
                "เวลาตามแผน 17:30–19:30 · กินเย็นและช้อปปิ้ง",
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
        "time": "10:00",
        "title": "798 Art District",
        "icon": "landmark",
        "details": {
          "description": "ยืนยันบัตรแล้ว · เวลาเที่ยวตามแผน 10:00–12:00 · ร้านและแกลเลอรีหลายแห่งเปิดราว 10–11 โมง; พื้นที่เดินทั่วไปเปิดเดินได้",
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
          "description": "ยืนยันบัตรแล้ว · เวลาเที่ยวตามแผน 13:30–15:30 · ฤดูหนาวอาจปิดรับเข้าประมาณ 16:00; เผื่อเวลาไหว้พระ · ไปวันนี้ตามแผนแนะนำ หากเข้าวัดวันที่ 9 แล้วให้ข้าม",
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
        "พัก Voyage Garden Hotel ใกล้สนามบิน PKX"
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
          "text": "Beijing Voyage Garden Hotel"
        },
        {
          "label": "โปรดทราบ",
          "text": "แนะนำตัด Phoenix Center หากเหนื่อยหรือหิมะตก"
        },
        {
          "label": "โปรดทราบ",
          "text": "เที่ยว Summer Palace ช่วงเช้า เผื่อเวลารับกระเป๋าแล้วเดินทางไป Voyage Garden Hotel ช่วง 16:00–19:00"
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
                "เวลาตามแผน 13:30–15:00 · ถ่ายภาพด้านนอกหากมีเวลา",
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
        "id": "d8-voyage",
        "time": "16:00",
        "title": "รับกระเป๋าที่ Hi Inn → Beijing Voyage Garden Hotel",
        "type": "other",
        "icon": "hotel",
        "details": {
          "description": "เดินทางตามแผน 16:00–19:00 · ยืนยันที่พักแล้ว · Building A2, Education and Research Base, No. 3 Hangke Street, Daxing District, Beijing, China",
          "referenceUrl": "https://uri.amap.com/search?keyword=Beijing+Voyage+Garden+Hotel+Beijing+Daxing+International+Airport&callnative=0",
          "referenceLabel": "Amap"
        }
      }
    ]
  },
  {
    "id": "day-9",
    "overview": {
      "title": "ปักกิ่ง → เชียงใหม่",
      "stops": [
        "ตั้งเป้าถึงสนามบิน PKX ประมาณ 06:00",
        "บิน CZ3000 ไปกวางโจว",
        "ต่อ CZ3033 กลับเชียงใหม่"
      ]
    },
    "dayNumber": 9,
    "date": "2026-12-13",
    "locationId": "beijing",
    "briefing": {
      "title": "บินกลับประเทศไทย",
      "intro": "จาก Voyage Garden Hotel ไป PKX แล้วต่อเครื่องที่ Guangzhou กลับเชียงใหม่",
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
        "time": "06:00",
        "title": "ถึงสนามบิน PKX (เวลาเป้าหมาย)",
        "type": "other",
        "icon": "flight",
        "titleZh": "北京大兴国际机场",
        "details": {
          "description": "ตั้งเป้าถึงประมาณ 06:00 ก่อนเที่ยวบิน 09:00 · ตรวจวิธีเดินทางและเวลาออกจาก Voyage Garden Hotel ล่วงหน้า",
          "referenceUrl": "https://uri.amap.com/search?keyword=%E5%8C%97%E4%BA%AC%E5%A4%A7%E5%85%B4%E5%9B%BD%E9%99%85%E6%9C%BA%E5%9C%BA&callnative=0",
          "referenceLabel": "Amap"
        }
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
