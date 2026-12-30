import birthdayBgm from '../assets/audio/happy-birthday.wav';
import bdayCakeImg from '../assets/images/bday-cake.jpg';
import bdayVinylImg from '../assets/images/bday-vinyl.jpg';
import bdayMacaronsImg from '../assets/images/bday-macarons.jpg';
import bdayBalloonsImg from '../assets/images/bday-balloons.jpg';
import bdayGiftImg from '../assets/images/bday-gift.jpg';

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

  // Slide 1 - คำทักทายวันเกิด
  slide1: {
    eyebrow: 'HAPPY BIRTHDAY • TO OUR FAVORITE MELODY',
    image: bdayCakeImg,
    imageAlt: 'Pastel pink Korean ribbon birthday cake topped with fresh strawberries and pearls',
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
        image: bdayVinylImg,
        imageAlt: 'Pink tulips beside a vintage cream vinyl record player with warm fairy lights',
      },
      {
        id: 'sweet-moments',
        tag: 'Note 02',
        date: 'LITTLE JOYS',
        title: 'ช่วงเวลาธรรมดาที่แสนพิเศษ',
        description:
          'ทุกมื้อขนมหวาน ทุกแก้วโปรด และทุกบทสนทนาเล็กๆ ที่ได้แชร์ด้วยกัน กลายเป็นความทรงจำที่น่ารักที่สุดเสมอ',
        image: bdayMacaronsImg,
        imageAlt: 'Pink rose macarons and iced berry latte with pastel satin bows on marble table',
      },
      {
        id: 'new-chapter',
        tag: 'Note 03',
        date: 'NEW CHAPTER',
        title: 'ก้าวสู่ปีใหม่ของชีวิตที่เปล่งประกาย',
        description:
          'ขอให้ปีใหม่ของมิวสิคเต็มไปด้วยความภูมิใจ สุขภาพแข็งแรง มีคนใจดีรายล้อม และเติบโตอย่างมีความสุขในแบบของตัวเองนะ',
        image: bdayBalloonsImg,
        imageAlt: 'Pearlescent blush pink and champagne gold balloons by a sunlit window',
      },
    ],
    nextLabel: 'อ่านการ์ดอวยพร',
    modal: {
      eyebrow: 'ONE LITTLE QUESTION',
      title: 'มิวสิคพร้อมรับคำอวยพรและของขวัญชิ้นต่อไปหรือยัง?',
      subtitle: 'ยังมีแกลเลอรี่น่ารักๆ กับเซอร์ไพรส์ชิ้นสุดท้ายรออยู่นะ',
      yesLabel: 'พร้อมแล้ว เปิดเลย!',
      noLabel: 'ยังไม่พร้อม',
      teaseMessages: [
        'เอ๊ะ ปุ่มยังไม่พร้อมขยับหนีเฉยเลย~',
        'วันเกิดทั้งที ต้องพร้อมรับเซอร์ไพรส์สิครับ!',
        'กดไม่โดนหรอกน้า กด "พร้อมแล้ว เปิดเลย!" ดีกว่า',
        'ปุ่มหนีไปอีกมุมแล้ว แบร่!',
      ],
    },
  },

  // Slide 4 - แกลเลอรี่ความทรงจำ (Grid 4x3 บน Desktop/iPad, 3x4 บนมือถือ) + จดหมายวันเกิด
  slide4: {
    eyebrow: 'BIRTHDAY GALLERY • FOR MUSIC',
    title: 'Happy Birthday to My Favorite Person',
    letter:
      '“Happy Birthday, Music! May your new year be filled with gentle days, sweet melodies, and everything your heart quietly wishes for.”',
    subNote:
      'ขอบคุณที่เกิดมาเป็นรอยยิ้มที่น่ารักของโลกใบนี้ ขอให้ทุกก้าวต่อจากนี้ของมิวสิคมีแต่ความสุขและความรักดีๆ โอบกอดไว้เสมอนะ',
    nextLabel: 'ไปรับของขวัญวันเกิด',
    // แกลเลอรี่ 12 รูป — เปลี่ยนเป็นรูปของมิวสิคหรือรูปคู่ได้เลยครับ
    galleryPhotos: [
      { id: 1, src: bdayCakeImg, caption: 'Birthday Cake' },
      { id: 2, src: bdayVinylImg, caption: 'Sweet Melody' },
      { id: 3, src: bdayMacaronsImg, caption: 'Pink Treat' },
      { id: 4, src: bdayBalloonsImg, caption: 'Golden Glow' },
      { id: 5, src: bdayVinylImg, caption: 'Pink Tulips' },
      { id: 6, src: bdayCakeImg, caption: 'Ribbon Wish' },
      { id: 7, src: bdayBalloonsImg, caption: 'Floating Joy' },
      { id: 8, src: bdayMacaronsImg, caption: 'Cafe Day' },
      { id: 9, src: bdayGiftImg, caption: 'Candlelight' },
      { id: 10, src: bdayCakeImg, caption: 'Strawberries' },
      { id: 11, src: bdayVinylImg, caption: 'Cozy Vinyl' },
      { id: 12, src: bdayBalloonsImg, caption: 'Happy Music Day' },
    ],
  },

  // Slide 5 - หน้าเปิดของขวัญวันเกิดโทนพรีเมียมหรูหรา
  slide5: {
    eyebrow: 'A SPECIAL BIRTHDAY GIFT • FOR MUSIC',
    title: 'A Little Surprise Awaits You',
    subtitle:
      'มีกล่องของขวัญและมื้อพิเศษวันเกิดที่ตั้งใจเตรียมไว้ให้มิวสิคโดยเฉพาะ กดเปิดดูข้างในกันเลยไหม?',
    details: [
      { label: 'For', value: 'Music (Birthday Star)' },
      { label: 'Occasion', value: 'Birthday Celebration' },
      { label: 'Validity', value: 'Redeemable Anytime' },
    ],
    yesLabel: 'เปิดของขวัญเลย',
    noLabel: 'ไม่เอาหรอก',
    teaseMessages: [
      'ของขวัญวันเกิดนะ ห้ามปฏิเสธสิครับ~',
      'ปุ่มไม่เอาหรอกหนีไปแล้ว กดเปิดของขวัญเลยดีกว่า!',
      'ตั้งใจเตรียมไว้ให้มิวสิคเลยนะ ลองกดเปิดดูสิ',
      'ไม่ยอมให้ปฏิเสธหรอก กด "เปิดของขวัญเลย" น้า!',
    ],
    giftReveal: {
      badge: 'BIRTHDAY VOUCHER • UNLOCKED',
      title: 'Special Birthday Dinner & Gift Box',
      location: 'Reserved Especially for Music ✨',
      note: 'สุขสันต์วันเกิดอีกครั้งนะมิวสิค! แคปหน้านี้ไว้เป็นบัตรแลกของขวัญ + พาไปกินของอร่อยที่มิวสิคอยากกินได้เลย ทุกอย่างพร้อมแล้วครับ',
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
