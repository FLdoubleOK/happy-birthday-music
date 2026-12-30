import birthdayBgm from '../assets/audio/happy-birthday.wav';
import bdayGiftImg from '../assets/images/bday-gift.jpg';
import musicPhoto1 from '../assets/images/music-photo-1.jpg';
import musicPhoto2 from '../assets/images/music-photo-2.jpg';
import musicPhoto3 from '../assets/images/music-photo-3.jpg';
import musicPhoto4 from '../assets/images/music-photo-4.jpg';
import musicPhoto5 from '../assets/images/music-photo-5.jpg';
import musicPhoto6 from '../assets/images/music-photo-6.jpg';
import musicPhoto7 from '../assets/images/music-photo-7.jpg';
import musicPhoto8 from '../assets/images/music-photo-8.jpg';
import musicPhoto9 from '../assets/images/music-photo-9.jpg';
import musicPhoto10 from '../assets/images/music-photo-10.jpg';
import musicPhoto11 from '../assets/images/music-photo-11.jpg';
import musicPhoto12 from '../assets/images/music-photo-12.jpg';

/**
 * Central configuration for "Happy Birthday to Music"
 * แก้ไขชื่อ รหัสผ่านวันเกิด รูปภาพ เพลง คำอวยพร และของขวัญทั้งหมดได้ที่ไฟล์นี้ไฟล์เดียวครับ
 */

export const BIRTHDAY_CONFIG = {
  recipientName: 'Music',

  // รหัสผ่าน 6 หลัก (วันเกิด DDMMYY) — ค่าเริ่มต้นคือ '000000'
  passcode: '000000',
  passcodeHint: 'วันเกิดของมิวสิค DD • MM • YY (default: 000000)',

  // เพลงกล่องดนตรี Happy Birthday (เปลี่ยนเป็นไฟล์ MP3 หรือ URL เพลงโปรดของมิวสิคได้เลย)
  audioUrl: birthdayBgm,
  videosToPreload: [],

  // Slide 0 - หน้าปลดล็อก
  slide0: {
    eyebrow: 'SPECIAL DAY • FOR MUSIC',
    title: 'Enter Music’s Birthday Code',
    subtitle: 'ใส่รหัสผ่าน 6 หลัก เพื่อเปิดกล่องเซอร์ไพรส์วันเกิดสุดพิเศษสำหรับมิวสิค',
    buttonLabel: 'Open Surprise',
  },

  // Slide 1 - คำทักทายวันเกิด (ใช้รูปยิ้มสดใสของมิวสิค)
  slide1: {
    eyebrow: 'HAPPY BIRTHDAY • TO OUR FAVORITE MELODY',
    image: musicPhoto2,
    imageAlt: 'Music smiling brightly with a cute snowman in front of a sparkling Christmas tree',
    objectPosition: '50% 35%',
    heading: 'Happy Birthday, Music!!',
    subtext:
      'สุขสันต์วันเกิดนะมิวสิค ขอให้ปีนี้เป็นปีที่อ่อนโยน มีแต่รอยยิ้ม เสียงหัวเราะ และเรื่องราวน่ารักๆ เหมือนเสียงเพลงเพราะๆ ในทุกวันเลยนะ',
    nextLabel: 'ไปเป่าเทียนกันเลย',
  },

  // Slide 2 - เป่าเทียนวันเกิด & อธิษฐาน (Interactive Cake!)
  slide2: {
    eyebrow: 'MAKE A WISH • BLOW THE CANDLES',
    title: 'Make a Wish, Music',
    instruction: 'หลับตาอธิษฐานในใจ แล้วแตะที่เปลวเทียนทั้ง 3 เล่มเพื่อเป่าเค้กวันเกิดนะ',
    blowAllLabel: 'เป่าเทียนพร้อมกัน',
    relightLabel: 'จุดเทียนอีกครั้ง',
    wishesUnlockedTitle: 'อธิษฐานเรียบร้อยแล้ว! ✨',
    wishesUnlockedText:
      'ขอให้ทุกความฝันและคำอธิษฐานของมิวสิคในปีนี้กลายเป็นจริงทุกข้อเลยนะ สุขสันต์วันเกิดอีกครั้งครับ',
    candles: [
      { id: 1, label: 'Health & Happiness', color: '#f78cb3' },
      { id: 2, label: 'Dreams Come True', color: '#f5b873' },
      { id: 3, label: 'Endless Smiles', color: '#d891c4' },
    ],
    nextLabel: 'เปิดหน้าถัดไป',
  },

  // Slide 3 - ความทรงจำและเหตุผลที่รักมิวสิค (Vertical Alternating Timeline)
  slide3: {
    eyebrow: 'SWEET NOTES ABOUT MUSIC',
    title: 'Why Today Is So Special',
    subtitle: '3 เหตุผลเล็กๆ ที่ทำให้วันเกิดของมิวสิคเป็นวันที่พิเศษที่สุด',
    moments: [
      {
        id: 'melody',
        tag: 'Note 01',
        date: 'YOUR SMILE',
        title: 'รอยยิ้มที่ทำให้ทุกวันสดใสขึ้น',
        description:
          'ไม่ว่าวันนั้นจะเหนื่อยแค่ไหน แค่ได้เห็นรอยยิ้มและเสียงหัวเราะของมิวสิค บรรยากาศรอบตัวก็อบอุ่นขึ้นทันทีเลย',
        image: musicPhoto5,
        imageAlt: 'Music smiling brightly in a cream outfit at a colorful fruit cafe',
        objectPosition: '50% 30%',
      },
      {
        id: 'sweet-moments',
        tag: 'Note 02',
        date: 'CUTE & PLAYFUL',
        title: 'ความน่ารักขี้เล่นที่เป็นเอกลักษณ์',
        description:
          'ทุกโมเมนต์ขี้เล่นและรอยยิ้มน่ารักๆ ของมิวสิคทำให้ทุกวันธรรมดากลายเป็นความทรงจำที่พิเศษที่สุดเสมอ',
        image: musicPhoto7,
        imageAlt: 'Music taking a cute playful selfie with an adorable silver tabby cat',
        objectPosition: '52% 45%',
      },
      {
        id: 'new-chapter',
        tag: 'Note 03',
        date: 'SHINING BRIGHT',
        title: 'ก้าวสู่ปีใหม่ของชีวิตที่เปล่งประกาย',
        description:
          'ขอให้ปีใหม่ของมิวสิคเต็มไปด้วยความภูมิใจ สุขภาพแข็งแรง มีคนใจดีรายล้อม และเปล่งประกายอย่างมีความสุขในแบบของตัวเองนะ',
        image: musicPhoto3,
        imageAlt: 'Music smiling elegantly in a blush outfit beside a festive Christmas tree under chandeliers',
        objectPosition: '44% 26%',
      },
    ],
    nextLabel: 'อ่านการ์ดอวยพร',
    modal: {
      eyebrow: 'ONE LITTLE QUESTION',
      title: 'มิวสิคพร้อมรับคำอวยพรและของขวัญชิ้นต่อไปหรือยัง?',
      subtitle: 'ยังมีแกลเลอรี่น่ารักๆ กับของขวัญวันเกิดชิ้นพิเศษรออยู่นะ',
      yesLabel: 'พร้อมแล้ว เปิดเลย!',
      noLabel: 'ยังไม่พร้อม',
      teaseMessages: [
        'เอ๊ะ ปุ่มยังไม่พร้อมขยับหนีเฉยเลย~',
        'วันเกิดทั้งที ต้องพร้อมรับของขวัญสิครับ!',
        'กดไม่โดนหรอกน้า กด "พร้อมแล้ว เปิดเลย!" ดีกว่า',
        'ปุ่มหนีไปอีกมุมแล้ว แบร่!',
      ],
    },
  },

  // Slide 4 - แกลเลอรี่ความทรงจำ (12 รูปจริงครบทุกช่อง!) + จดหมายวันเกิด
  slide4: {
    eyebrow: 'BIRTHDAY GALLERY • FOR MUSIC',
    title: 'Happy Birthday to My Favorite Person',
    letter:
      '“Happy Birthday, Music! May your new year be filled with gentle days, sweet melodies, and everything your heart quietly wishes for.”',
    subNote:
      'ขอบคุณที่เกิดมาเป็นรอยยิ้มที่น่ารักของโลกใบนี้ ขอให้ทุกก้าวต่อจากนี้ของมิวสิคมีแต่ความสุขและความรักดีๆ โอบกอดไว้เสมอนะ',
    nextLabel: 'ไปรับของขวัญวันเกิด',
    galleryPhotos: [
      { id: 1, src: musicPhoto2, caption: 'Brightest Smile', objectPosition: '50% 32%' },
      { id: 2, src: musicPhoto1, caption: 'Cute Pose ✨', objectPosition: '50% 34%' },
      { id: 3, src: musicPhoto3, caption: 'So Elegant', objectPosition: '44% 25%' },
      { id: 4, src: musicPhoto4, caption: 'Soft Portrait', objectPosition: '55% 32%' },
      { id: 5, src: musicPhoto5, caption: 'Fruit Cafe Day', objectPosition: '50% 30%' },
      { id: 6, src: musicPhoto6, caption: 'City Rooftop', objectPosition: '45% 28%' },
      { id: 7, src: musicPhoto7, caption: 'Meow Selfie 🐱', objectPosition: '52% 44%' },
      { id: 8, src: musicPhoto8, caption: 'Cozy Brunch', objectPosition: '50% 32%' },
      { id: 9, src: musicPhoto9, caption: 'Riverside Night', objectPosition: '42% 44%' },
      { id: 10, src: musicPhoto10, caption: 'Lantern Glow', objectPosition: '55% 44%' },
      { id: 11, src: musicPhoto11, caption: 'Sunny Cafe', objectPosition: '50% 32%' },
      { id: 12, src: musicPhoto12, caption: 'Mountain Breeze', objectPosition: '45% 52%' },
    ],
  },

  // Slide 5 - หน้าเปิดของขวัญวันเกิด (เงินสด 1,000 บาท!)
  slide5: {
    eyebrow: 'A SPECIAL BIRTHDAY GIFT • FOR MUSIC',
    title: 'A Little Surprise Awaits You',
    subtitle:
      'มีของขวัญวันเกิดที่ตั้งใจเตรียมไว้ให้มิวสิคโดยเฉพาะ กดเปิดดูกันเลยไหมว่าได้อะไร?',
    details: [
      { label: 'For', value: 'Music (Birthday Star)' },
      { label: 'Gift', value: 'Secret Surprise ✨' },
      { label: 'Validity', value: 'Redeemable Anytime' },
    ],
    yesLabel: 'เปิดของขวัญเลย',
    noLabel: 'ไม่เอาหรอก',
    teaseMessages: [
      'ของขวัญวันเกิดนะ ห้ามปฏิเสธสิครับ~',
      'ปุ่มไม่เอาหรอกหนีไปแล้ว กดเปิดของขวัญเลยดีกว่า!',
      'ข้างในมีของดีรออยู่นะ ลองกดเปิดดูสิ!',
      'ไม่ยอมให้ปฏิเสธหรอก กด "เปิดของขวัญเลย" น้า!',
    ],
    giftReveal: {
      badge: 'BIRTHDAY CASH GIFT • UNLOCKED',
      title: 'ยินดีด้วย! มิวสิคได้รับเงิน 1,000 บาท',
      amountDisplay: '฿1,000',
      amountWords: 'หนึ่งพันบาทถ้วน • Birthday Cash Gift',
      location: 'ของขวัญวันเกิดให้มิวสิคไปช้อปหรือกินของอร่อยได้เลย ✨',
      details: [
        { label: 'For', value: 'Music (Birthday Star)' },
        { label: 'Gift Value', value: '1,000 บาท (THB)' },
        { label: 'Redeem', value: 'รับเงิน / โอนให้ทันที' },
      ],
      note: 'สุขสันต์วันเกิดนะมิวสิค! ได้รับเงินของขวัญวันเกิด 1,000 บาทเต็มๆ เอาไปซื้อของที่อยากได้หรือกินของอร่อยให้เต็มที่เลย แคปหน้านี้ส่งมาเบิกได้ทันทีครับ',
      image: bdayGiftImg,
      imageAlt: 'Candlelit luxury birthday keepsake gift box tied with a champagne silk ribbon and pink garden roses',
    },
  },
};

export function getAllBirthdayImages() {
  const urls = [
    BIRTHDAY_CONFIG.slide1.image,
    ...BIRTHDAY_CONFIG.slide3.moments.map((m) => m.image),
    ...BIRTHDAY_CONFIG.slide4.galleryPhotos.map((p) => p.src),
    BIRTHDAY_CONFIG.slide5.giftReveal.image,
  ];
  return Array.from(new Set(urls.filter(Boolean)));
}
