const revealElements = document.querySelectorAll(".reveal");
const topbar = document.querySelector(".topbar");
const parallaxCards = document.querySelectorAll(".parallax-card img");
const lightbox = document.querySelector("#image-lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const lightboxCaption = document.querySelector(".lightbox-caption");
const lightboxClose = document.querySelector(".lightbox-close");
const lightboxBackdrop = document.querySelector(".lightbox-backdrop");
const langButtons = document.querySelectorAll(".lang-button");
const thumbnailImages = document.querySelectorAll(
  ".course-card img, .feature-image img, .specialty-card img, .gallery-card img, .pathway-media img, .poster img"
);
const metaDescription = document.querySelector('meta[name="description"]');
const ogTitle = document.querySelector('meta[property="og:title"]');
const ogDescription = document.querySelector('meta[property="og:description"]');
const twitterTitle = document.querySelector('meta[name="twitter:title"]');
const twitterDescription = document.querySelector('meta[name="twitter:description"]');
const twitterLabel1 = document.querySelector('meta[name="twitter:label1"]');
const twitterData1 = document.querySelector('meta[name="twitter:data1"]');
const twitterLabel2 = document.querySelector('meta[name="twitter:label2"]');
const twitterData2 = document.querySelector('meta[name="twitter:data2"]');

const translations = {
  en: {
    meta: {
      title: "Koh Tao Scuba Club Thailand | Learn to Dive in Koh Tao",
      description: "Book premium scuba diving courses in Koh Tao with SSI-certified instructors. Open Water, Advanced, Specialty, Divemaster, and Instructor training with Koh Tao Scuba Club Thailand.",
      ogTitle: "Koh Tao Scuba Club Thailand | Learn to Dive in Koh Tao",
      ogDescription: "From first-time divers to professional certifications — explore Koh Tao with SSI-certified instructors.",
      twitterTitle: "Koh Tao Scuba Club Thailand | Learn to Dive in Koh Tao",
      twitterDescription: "Open Water, Advanced, Specialty, Divemaster, and Instructor training in Koh Tao. Book direct via WhatsApp.",
      twitterLabel1: "Open Water",
      twitterData1: "9,500 THB",
      twitterLabel2: "Book",
      twitterData2: "WhatsApp +66 89 609 1818"
    },
    text: {
      ".skip-link": "Skip to content",
      ".nav a:nth-child(1)": "Courses",
      ".nav a:nth-child(2)": "Open Water",
      ".nav a:nth-child(3)": "Specialties",
      ".nav a:nth-child(4)": "Gallery",
      ".nav a:nth-child(5)": "Reviews",
      ".nav-cta": "Book via WhatsApp",
      ".hero-copy .eyebrow": "Premium SSI dive training in Thailand",
      ".hero-copy h1": "Learn to Dive in Koh Tao",
      ".hero-copy .lead": "From first-time divers to professional certifications — explore Koh Tao with SSI-certified instructors.",
      ".hero-actions .button-primary": "Book via WhatsApp",
      ".hero-actions .button-secondary": "View Courses",
      ".stats li:nth-child(1) strong": "SSI Diamond Center",
      ".stats li:nth-child(1) span": "Trusted training quality",
      ".stats li:nth-child(2) strong": "Koh Tao",
      ".stats li:nth-child(2) span": "Iconic tropical dive destination",
      ".stats li:nth-child(3) strong": "International Certification",
      ".stats li:nth-child(3) span": "Recognized worldwide",
      ".floating-badges span:nth-child(1)": "SSI Diamond Center",
      ".floating-badges span:nth-child(2)": "Koh Tao",
      ".floating-badges span:nth-child(3)": "International Certification",
      ".panel-label": "Most booked course",
      ".glass-panel h2": "Open Water Diver",
      ".glass-panel p:not(.panel-label)": "A complete 3-day course with confined training, 4 ocean dives, equipment, and globally recognized SSI e-certification.",
      ".panel-meta div:nth-child(1) span": "Duration",
      ".panel-meta div:nth-child(1) strong": "3 Days",
      ".panel-meta div:nth-child(2) span": "Price",
      ".glass-panel .button": "Explore Open Water",
      ".intro-grid .eyebrow": "Why travelers book here",
      ".intro-grid h2": "Adventure-first training with premium island hospitality",
      ".intro-grid > p": "Built for international tourists, backpackers, first-time divers, and certified divers who want clear pricing, professional training, small groups, and a fast path to booking directly on WhatsApp.",
      "#courses .section-heading .eyebrow": "Quick course finder",
      "#courses .section-heading h2": "Choose your Koh Tao diving experience",
      "#courses .section-heading p": "Every course includes guidance from experienced instructors, SSI standards, and a smooth booking process for travelers already on the island or planning ahead.",
      ".course-card:nth-child(1) h3": "Basic Diver",
      ".course-card:nth-child(1) .course-meta li:nth-child(1) span": "Duration",
      ".course-card:nth-child(1) .course-meta li:nth-child(2) span": "Depth",
      ".course-card:nth-child(1) .course-meta li:nth-child(3) span": "Level",
      ".course-card:nth-child(1) .course-meta li:nth-child(1) strong": "1 Day",
      ".course-card:nth-child(1) .course-meta li:nth-child(2) strong": "Up to 12m",
      ".course-card:nth-child(1) .course-meta li:nth-child(3) strong": "First-time diver",
      ".course-card:nth-child(1) p": "Try scuba in a safe, guided introduction and see if diving becomes your next obsession.",
      ".course-card:nth-child(1) .button": "Reserve Now",
      ".course-card:nth-child(2) h3": "Open Water",
      ".course-card:nth-child(2) .course-meta li:nth-child(1) span": "Duration",
      ".course-card:nth-child(2) .course-meta li:nth-child(2) span": "Depth",
      ".course-card:nth-child(2) .course-meta li:nth-child(3) span": "Level",
      ".course-card:nth-child(2) .course-meta li:nth-child(1) strong": "3 Days",
      ".course-card:nth-child(2) .course-meta li:nth-child(2) strong": "Up to 18m",
      ".course-card:nth-child(2) .course-meta li:nth-child(3) strong": "No experience",
      ".course-card:nth-child(2) p": "The complete beginner certification that unlocks diving around the world.",
      ".course-card:nth-child(2) .button": "View Details",
      ".course-card:nth-child(3) h3": "Advanced Open Water",
      ".course-card:nth-child(3) .course-meta li:nth-child(1) span": "Duration",
      ".course-card:nth-child(3) .course-meta li:nth-child(2) span": "Depth",
      ".course-card:nth-child(3) .course-meta li:nth-child(3) span": "Level",
      ".course-card:nth-child(3) .course-meta li:nth-child(1) strong": "2 Days",
      ".course-card:nth-child(3) .course-meta li:nth-child(2) strong": "Up to 30m",
      ".course-card:nth-child(3) .course-meta li:nth-child(3) strong": "5 dives / 5 skills",
      ".course-card:nth-child(3) p": "Upgrade your certification with 5 adventure dives and 5 practical skill focuses across Koh Tao’s best sites.",
      ".course-card:nth-child(3) .button": "Ask About Dates",
      ".course-card:nth-child(4) h3": "Fun Dive Packages",
      ".course-card:nth-child(4) .course-meta li:nth-child(1) span": "Packages",
      ".course-card:nth-child(4) .course-meta li:nth-child(2) span": "Best Deal",
      ".course-card:nth-child(4) .course-meta li:nth-child(3) span": "Level",
      ".course-card:nth-child(4) .course-meta li:nth-child(1) strong": "10 / 20 / 30 / 50 Dives",
      ".course-card:nth-child(4) .course-meta li:nth-child(2) strong": "7-Day Buffet: 21,000",
      ".course-card:nth-child(4) .course-meta li:nth-child(3) strong": "Certified diver",
      ".course-card:nth-child(4) p": "Choose 10 dives for 8,000 THB, 20 for 15,000, 30 for 22,000, 50 for 35,000, or go unlimited for 7 days at 21,000 THB.",
      ".course-card:nth-child(4) .button": "Get Package Options",
      ".course-card:nth-child(5) h3": "Specialty Courses",
      ".course-card:nth-child(5) .button": "Explore Specialties",
      ".course-card:nth-child(6) h3": "Divemaster",
      ".course-card:nth-child(6) .button": "See Pro Pathway",
      ".course-card:nth-child(7) h3": "ITC Instructor Course",
      ".course-card:nth-child(7) .button": "Request Course Plan",
      "#open-water .feature-copy .eyebrow": "Most popular certification",
      "#open-water .feature-copy h2": "Open Water Diver is where your diving journey begins",
      "#open-water .feature-copy > p": "This is the core conversion section for travelers who want the full scuba certification experience in one of the world’s best beginner destinations.",
      "#open-water .feature-points .mini-card:nth-child(1) strong": "3-Day Program",
      "#open-water .feature-points .mini-card:nth-child(1) span": "Efficient schedule for island travelers",
      "#open-water .feature-points .mini-card:nth-child(2) strong": "Pool Session + 4 Ocean Dives",
      "#open-water .feature-points .mini-card:nth-child(2) span": "Build skills before real dive sites",
      "#open-water .feature-points .mini-card:nth-child(3) strong": "Equipment Included",
      "#open-water .feature-points .mini-card:nth-child(3) span": "Premium gear prepared for you",
      "#open-water .feature-points .mini-card:nth-child(4) strong": "E-Certification",
      "#open-water .feature-points .mini-card:nth-child(4) span": "Recognized internationally",
      "#open-water .feature-points .mini-card:nth-child(5) strong": "No Experience Required",
      "#open-water .feature-points .mini-card:nth-child(5) span": "Designed for complete beginners",
      "#open-water .feature-points .mini-card:nth-child(6) span": "High-value Koh Tao training",
      "#open-water .button": "Start Your Diving Journey",
      "#specialties .section-heading .eyebrow": "Specialty courses",
      "#specialties .section-heading h2": "Build the kind of diver you want to become",
      "#specialties .section-heading p:nth-of-type(1)": "Choose advanced training that adds confidence, depth, awareness, or rescue readiness while keeping the Koh Tao experience cinematic and unforgettable.",
      "#specialties .section-heading p:nth-of-type(2)": "Current featured specialties include Deep Diving (40m), Enriched Air Nitrox, Night Diving, Advanced Wreck Diving, Recreational Sidemount, React Right, and Stress & Rescue.",
      "#pathway .section-heading .eyebrow": "Professional pathway",
      "#pathway .section-heading h2": "From first breaths underwater to a career in diving",
      "#pathway .section-heading p": "The SSI pathway gives motivated divers a clear route from certification to leadership, mentorship, and instructor-level opportunities.",
      ".pathway-copy .eyebrow": "Aspirational, but grounded",
      ".pathway-copy h3": "Train where your lifestyle and career goals can actually meet",
      ".pathway-copy p": "Koh Tao remains one of the world’s best places to move from recreational diving into professional training thanks to volume, variety, and community.",
      ".pathway-side .button": "Ask About Pro Training",
      "#gallery .section-heading .eyebrow": "Experience gallery",
      "#gallery .section-heading h2": "What your Koh Tao story can look like",
      "#testimonials .section-heading .eyebrow": "Traveler reviews",
      "#testimonials .section-heading h2": "What divers remember after they leave Koh Tao",
      "#faq .section-heading .eyebrow": "FAQ",
      "#faq .section-heading h2": "Questions travelers ask before booking",
      "#faq .section-heading p": "Clear answers help both human visitors and search systems understand what is offered, who it is for, and how to book quickly.",
      "#faq .faq-card:nth-child(1) h3": "Do I need experience to start Open Water?",
      "#faq .faq-card:nth-child(1) p": "No. Open Water is built for complete beginners and includes pool training, 4 ocean dives, equipment, and SSI e-certification.",
      "#faq .faq-card:nth-child(2) h3": "How much does Open Water cost?",
      "#faq .faq-card:nth-child(2) p": "The Open Water course is listed at 9,500 THB for the 3-day program.",
      "#faq .faq-card:nth-child(3) h3": "What fun dive packages are available?",
      "#faq .faq-card:nth-child(3) p": "10 dives cost 8,000 THB, 20 dives 15,000 THB, 30 dives 22,000 THB, 50 dives 35,000 THB, and the 7-day unlimited buffet package is 21,000 THB.",
      "#faq .faq-card:nth-child(4) h3": "How do I book?",
      "#faq .faq-card:nth-child(4) p": "Every main CTA goes directly to WhatsApp so travelers can ask questions, confirm dates, and reserve quickly.",
      ".final-cta .eyebrow": "Ready when you are",
      ".final-cta h2": "Ready to Explore the Ocean?",
      ".final-cta p:not(.eyebrow)": "Message us now and start your Koh Tao diving adventure.",
      ".final-cta .button": "Chat on WhatsApp",
      ".floating-whatsapp span": "WhatsApp",
      ".mobile-sticky-cta a": "Book via WhatsApp",
      ".lightbox-close": "Close"
    }
  },
  th: {
    meta: {
      title: "Koh Tao Scuba Club Thailand | เรียนดำน้ำที่เกาะเต่า",
      description: "จองคอร์สดำน้ำพรีเมียมที่เกาะเต่ากับครูผู้สอน SSI หลักสูตร Open Water, Advanced, Specialty, Divemaster และ Instructor ที่ Koh Tao Scuba Club Thailand",
      ogTitle: "Koh Tao Scuba Club Thailand | เรียนดำน้ำที่เกาะเต่า",
      ogDescription: "ตั้งแต่มือใหม่จนถึงสายอาชีพ ออกสำรวจเกาะเต่ากับครูดำน้ำที่ได้รับการรับรองจาก SSI",
      twitterTitle: "Koh Tao Scuba Club Thailand | เรียนดำน้ำที่เกาะเต่า",
      twitterDescription: "คอร์สดำน้ำ Open Water, Advanced, Specialty, Divemaster และ Instructor ที่เกาะเต่า จองตรงผ่าน WhatsApp",
      twitterLabel1: "Open Water",
      twitterData1: "9,500 บาท",
      twitterLabel2: "จอง",
      twitterData2: "WhatsApp +66 89 609 1818"
    },
    text: {
      ".skip-link": "ข้ามไปยังเนื้อหา",
      ".nav a:nth-child(1)": "คอร์ส",
      ".nav a:nth-child(2)": "โอเพ่นวอเตอร์",
      ".nav a:nth-child(3)": "สเปเชียลตี้",
      ".nav a:nth-child(4)": "แกลเลอรี",
      ".nav a:nth-child(5)": "รีวิว",
      ".nav-cta": "จองผ่าน WhatsApp",
      ".hero-copy .eyebrow": "ศูนย์ดำน้ำ SSI ระดับพรีเมียมในไทย",
      ".hero-copy h1": "เรียนดำน้ำที่เกาะเต่า",
      ".hero-copy .lead": "ตั้งแต่มือใหม่จนถึงสายอาชีพ ออกสำรวจเกาะเต่ากับครูดำน้ำที่ได้รับการรับรองจาก SSI",
      ".hero-actions .button-primary": "จองผ่าน WhatsApp",
      ".hero-actions .button-secondary": "ดูคอร์ส",
      ".stats li:nth-child(1) strong": "SSI Diamond Center",
      ".stats li:nth-child(1) span": "มาตรฐานการสอนที่เชื่อถือได้",
      ".stats li:nth-child(2) strong": "Koh Tao",
      ".stats li:nth-child(2) span": "จุดหมายดำน้ำชื่อดังระดับโลก",
      ".stats li:nth-child(3) strong": "International Certification",
      ".stats li:nth-child(3) span": "ใบรับรองใช้ได้ทั่วโลก",
      ".floating-badges span:nth-child(1)": "SSI Diamond Center",
      ".floating-badges span:nth-child(2)": "Koh Tao",
      ".floating-badges span:nth-child(3)": "International Certification",
      ".panel-label": "คอร์สยอดนิยมที่สุด",
      ".glass-panel h2": "Open Water Diver",
      ".glass-panel p:not(.panel-label)": "หลักสูตร 3 วันแบบครบถ้วน พร้อมฝึกในสระ ดำน้ำทะเล 4 ไดฟ์ อุปกรณ์ครบ และใบรับรอง SSI แบบดิจิทัล",
      ".panel-meta div:nth-child(1) span": "ระยะเวลา",
      ".panel-meta div:nth-child(1) strong": "3 วัน",
      ".panel-meta div:nth-child(2) span": "ราคา",
      ".glass-panel .button": "ดูรายละเอียด Open Water",
      ".intro-grid .eyebrow": "เหตุผลที่นักท่องเที่ยวเลือกเรา",
      ".intro-grid h2": "ประสบการณ์ผจญภัยที่มาพร้อมการดูแลแบบมืออาชีพ",
      ".intro-grid > p": "ออกแบบมาสำหรับนักท่องเที่ยวต่างชาติ แบ็กแพ็กเกอร์ มือใหม่ และนักดำน้ำที่มีใบรับรอง ที่ต้องการราคาชัดเจน การสอนคุณภาพ กลุ่มเล็ก และการจองตรงผ่าน WhatsApp",
      "#courses .section-heading .eyebrow": "ค้นหาคอร์สแบบรวดเร็ว",
      "#courses .section-heading h2": "เลือกประสบการณ์ดำน้ำที่เหมาะกับคุณบนเกาะเต่า",
      "#courses .section-heading p": "ทุกคอร์สมีครูผู้สอนมากประสบการณ์ มาตรฐาน SSI และขั้นตอนการจองที่ง่ายสำหรับทั้งคนที่มาเที่ยวแล้วและคนที่กำลังวางแผนเดินทาง",
      ".course-card:nth-child(1) h3": "Basic Diver",
      ".course-card:nth-child(1) .course-meta li:nth-child(1) span": "ระยะเวลา",
      ".course-card:nth-child(1) .course-meta li:nth-child(2) span": "ความลึก",
      ".course-card:nth-child(1) .course-meta li:nth-child(3) span": "เหมาะสำหรับ",
      ".course-card:nth-child(1) .course-meta li:nth-child(1) strong": "1 วัน",
      ".course-card:nth-child(1) .course-meta li:nth-child(2) strong": "ลึกได้ถึง 12 ม.",
      ".course-card:nth-child(1) .course-meta li:nth-child(3) strong": "ผู้เริ่มต้น",
      ".course-card:nth-child(1) p": "ลองดำน้ำแบบปลอดภัย มีครูดูแลใกล้ชิด และค้นหาว่าการดำน้ำคือกิจกรรมที่ใช่สำหรับคุณหรือไม่",
      ".course-card:nth-child(1) .button": "จองเลย",
      ".course-card:nth-child(2) h3": "Open Water",
      ".course-card:nth-child(2) .course-meta li:nth-child(1) span": "ระยะเวลา",
      ".course-card:nth-child(2) .course-meta li:nth-child(2) span": "ความลึก",
      ".course-card:nth-child(2) .course-meta li:nth-child(3) span": "เหมาะสำหรับ",
      ".course-card:nth-child(2) .course-meta li:nth-child(1) strong": "3 วัน",
      ".course-card:nth-child(2) .course-meta li:nth-child(2) strong": "ลึกได้ถึง 18 ม.",
      ".course-card:nth-child(2) .course-meta li:nth-child(3) strong": "ไม่ต้องมีประสบการณ์",
      ".course-card:nth-child(2) p": "หลักสูตรเริ่มต้นแบบครบถ้วน ที่เปิดประตูให้คุณดำน้ำได้ทั่วโลก",
      ".course-card:nth-child(2) .button": "ดูรายละเอียด",
      ".course-card:nth-child(3) h3": "Advanced Open Water",
      ".course-card:nth-child(3) .course-meta li:nth-child(1) span": "ระยะเวลา",
      ".course-card:nth-child(3) .course-meta li:nth-child(2) span": "ความลึก",
      ".course-card:nth-child(3) .course-meta li:nth-child(3) span": "รูปแบบ",
      ".course-card:nth-child(3) .course-meta li:nth-child(1) strong": "2 วัน",
      ".course-card:nth-child(3) .course-meta li:nth-child(2) strong": "ลึกได้ถึง 30 ม.",
      ".course-card:nth-child(3) .course-meta li:nth-child(3) strong": "5 ไดฟ์ / 5 ทักษะ",
      ".course-card:nth-child(3) p": "อัปเกรดใบรับรองของคุณด้วย 5 adventure dives และการฝึกทักษะสำคัญ 5 ด้านในจุดดำน้ำสวยๆ ของเกาะเต่า",
      ".course-card:nth-child(3) .button": "สอบถามรอบเรียน",
      ".course-card:nth-child(4) h3": "แพ็กเกจ Fun Dive",
      ".course-card:nth-child(4) .course-meta li:nth-child(1) span": "แพ็กเกจ",
      ".course-card:nth-child(4) .course-meta li:nth-child(2) span": "ดีลคุ้มสุด",
      ".course-card:nth-child(4) .course-meta li:nth-child(3) span": "เหมาะสำหรับ",
      ".course-card:nth-child(4) .course-meta li:nth-child(1) strong": "10 / 20 / 30 / 50 ไดฟ์",
      ".course-card:nth-child(4) .course-meta li:nth-child(2) strong": "บุฟเฟต์ 7 วัน: 21,000",
      ".course-card:nth-child(4) .course-meta li:nth-child(3) strong": "นักดำน้ำมีใบรับรอง",
      ".course-card:nth-child(4) p": "เลือก 10 ไดฟ์ 8,000 บาท, 20 ไดฟ์ 15,000 บาท, 30 ไดฟ์ 22,000 บาท, 50 ไดฟ์ 35,000 บาท หรือบุฟเฟต์ไม่จำกัด 7 วัน 21,000 บาท",
      ".course-card:nth-child(4) .button": "ขอดูตัวเลือกแพ็กเกจ",
      ".course-card:nth-child(5) h3": "คอร์ส Specialty",
      ".course-card:nth-child(5) .button": "ดูคอร์สสเปเชียลตี้",
      ".course-card:nth-child(6) h3": "Divemaster",
      ".course-card:nth-child(6) .button": "ดูเส้นทางสายอาชีพ",
      ".course-card:nth-child(7) h3": "ITC Instructor Course",
      ".course-card:nth-child(7) .button": "ขอแผนคอร์ส",
      "#open-water .feature-copy .eyebrow": "คอร์สยอดนิยมที่สุด",
      "#open-water .feature-copy h2": "Open Water Diver คือจุดเริ่มต้นของเส้นทางนักดำน้ำของคุณ",
      "#open-water .feature-copy > p": "นี่คือส่วนที่เน้นการตัดสินใจสำหรับนักเดินทางที่ต้องการเรียนดำน้ำแบบเต็มหลักสูตรในหนึ่งในจุดหมายที่ดีที่สุดสำหรับมือใหม่",
      "#open-water .feature-points .mini-card:nth-child(1) strong": "หลักสูตร 3 วัน",
      "#open-water .feature-points .mini-card:nth-child(1) span": "ตารางเรียนกระชับ เหมาะกับทริปเที่ยว",
      "#open-water .feature-points .mini-card:nth-child(2) strong": "เรียนสระ + ดำน้ำทะเล 4 ไดฟ์",
      "#open-water .feature-points .mini-card:nth-child(2) span": "สร้างพื้นฐานก่อนลงไซต์จริง",
      "#open-water .feature-points .mini-card:nth-child(3) strong": "รวมอุปกรณ์",
      "#open-water .feature-points .mini-card:nth-child(3) span": "อุปกรณ์พร้อมใช้งานทุกชุด",
      "#open-water .feature-points .mini-card:nth-child(4) strong": "E-Certification",
      "#open-water .feature-points .mini-card:nth-child(4) span": "ใบรับรองใช้ได้ทั่วโลก",
      "#open-water .feature-points .mini-card:nth-child(5) strong": "ไม่ต้องมีประสบการณ์",
      "#open-water .feature-points .mini-card:nth-child(5) span": "ออกแบบมาเพื่อมือใหม่โดยเฉพาะ",
      "#open-water .feature-points .mini-card:nth-child(6) span": "คุ้มค่าสำหรับการเรียนที่เกาะเต่า",
      "#open-water .button": "เริ่มต้นเส้นทางนักดำน้ำ",
      "#specialties .section-heading .eyebrow": "คอร์สสเปเชียลตี้",
      "#specialties .section-heading h2": "ต่อยอดเป็นนักดำน้ำในแบบที่คุณอยากเป็น",
      "#specialties .section-heading p:nth-of-type(1)": "เลือกการฝึกขั้นสูงที่ช่วยเพิ่มความมั่นใจ ความลึก การรับรู้ และความพร้อมด้านความปลอดภัย โดยยังคงความตื่นเต้นแบบเกาะเต่าไว้อย่างเต็มที่",
      "#specialties .section-heading p:nth-of-type(2)": "คอร์สเด่นตอนนี้ ได้แก่ Deep Diving (40m), Enriched Air Nitrox, Night Diving, Advanced Wreck Diving, Recreational Sidemount, React Right และ Stress & Rescue",
      "#pathway .section-heading .eyebrow": "เส้นทางสายอาชีพ",
      "#pathway .section-heading h2": "จากลมหายใจแรกใต้น้ำ สู่เส้นทางอาชีพนักดำน้ำ",
      "#pathway .section-heading p": "เส้นทางของ SSI ช่วยให้นักดำน้ำที่จริงจังเดินจากการรับรองพื้นฐาน ไปสู่การเป็นผู้นำและผู้สอนอย่างชัดเจน",
      ".pathway-copy .eyebrow": "มีเป้าหมาย และทำได้จริง",
      ".pathway-copy h3": "ฝึกในสถานที่ที่ไลฟ์สไตล์และเป้าหมายอาชีพไปด้วยกันได้",
      ".pathway-copy p": "เกาะเต่ายังคงเป็นหนึ่งในสถานที่ที่ดีที่สุดในโลกสำหรับการก้าวจากนักดำน้ำสันทนาการไปสู่ระดับมืออาชีพ ด้วยจำนวนไดฟ์ ความหลากหลาย และคอมมูนิตี้ที่แข็งแรง",
      ".pathway-side .button": "สอบถามคอร์สสายอาชีพ",
      "#gallery .section-heading .eyebrow": "แกลเลอรีประสบการณ์",
      "#gallery .section-heading h2": "ภาพที่เรื่องราวของคุณบนเกาะเต่าอาจเป็น",
      "#testimonials .section-heading .eyebrow": "รีวิวนักเดินทาง",
      "#testimonials .section-heading h2": "สิ่งที่นักดำน้ำยังคงจดจำหลังออกจากเกาะเต่า",
      "#faq .section-heading .eyebrow": "คำถามที่พบบ่อย",
      "#faq .section-heading h2": "คำถามที่นักเดินทางมักถามก่อนจอง",
      "#faq .section-heading p": "คำตอบที่ชัดเจนช่วยทั้งผู้ใช้งานจริงและระบบค้นหาให้เข้าใจว่าเราขายอะไร เหมาะกับใคร และควรจองอย่างไร",
      "#faq .faq-card:nth-child(1) h3": "เริ่มเรียน Open Water ต้องมีประสบการณ์ไหม?",
      "#faq .faq-card:nth-child(1) p": "ไม่จำเป็น หลักสูตร Open Water ออกแบบมาสำหรับมือใหม่โดยมีการฝึกในสระ ดำน้ำทะเล 4 ไดฟ์ อุปกรณ์ และใบรับรอง SSI แบบดิจิทัล",
      "#faq .faq-card:nth-child(2) h3": "Open Water ราคาเท่าไร?",
      "#faq .faq-card:nth-child(2) p": "หลักสูตร Open Water ราคา 9,500 บาท สำหรับโปรแกรม 3 วัน",
      "#faq .faq-card:nth-child(3) h3": "มีแพ็กเกจ Fun Dive แบบไหนบ้าง?",
      "#faq .faq-card:nth-child(3) p": "10 ไดฟ์ ราคา 8,000 บาท, 20 ไดฟ์ 15,000 บาท, 30 ไดฟ์ 22,000 บาท, 50 ไดฟ์ 35,000 บาท และบุฟเฟต์ 7 วันไม่จำกัด 21,000 บาท",
      "#faq .faq-card:nth-child(4) h3": "จองอย่างไร?",
      "#faq .faq-card:nth-child(4) p": "ปุ่ม CTA หลักทั้งหมดจะพาไปที่ WhatsApp โดยตรง เพื่อให้ถามข้อมูล ยืนยันวันเรียน และจองได้ทันที",
      ".final-cta .eyebrow": "พร้อมเมื่อคุณพร้อม",
      ".final-cta h2": "พร้อมจะออกสำรวจโลกใต้น้ำหรือยัง?",
      ".final-cta p:not(.eyebrow)": "ทักหาเราตอนนี้ แล้วเริ่มต้นการผจญภัยดำน้ำที่เกาะเต่าของคุณ",
      ".final-cta .button": "แชทผ่าน WhatsApp",
      ".floating-whatsapp span": "WhatsApp",
      ".mobile-sticky-cta a": "จองผ่าน WhatsApp",
      ".lightbox-close": "ปิด"
    }
  }
};

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.14,
    rootMargin: "0px 0px -40px 0px"
  }
);

revealElements.forEach((element) => revealObserver.observe(element));

const updateScrolledState = () => {
  if (!topbar) return;
  topbar.classList.toggle("is-scrolled", window.scrollY > 12);
};

const updateParallax = () => {
  const viewportHeight = window.innerHeight || 1;

  parallaxCards.forEach((image) => {
    const card = image.closest(".parallax-card");
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const offset = ((rect.top + rect.height / 2) - viewportHeight / 2) / viewportHeight;
    image.style.transform = `scale(1.08) translateY(${offset * -18}px)`;
  });
};

updateScrolledState();
updateParallax();

window.addEventListener("scroll", () => {
  updateScrolledState();
  updateParallax();
}, { passive: true });

window.addEventListener("resize", updateParallax);

const setTextContent = (selector, value) => {
  const element = document.querySelector(selector);
  if (element) element.textContent = value;
};

const applyLanguage = (lang) => {
  const content = translations[lang] ?? translations.en;

  document.documentElement.lang = lang;
  document.title = content.meta.title;
  if (metaDescription) metaDescription.content = content.meta.description;
  if (ogTitle) ogTitle.content = content.meta.ogTitle;
  if (ogDescription) ogDescription.content = content.meta.ogDescription;
  if (twitterTitle) twitterTitle.content = content.meta.twitterTitle;
  if (twitterDescription) twitterDescription.content = content.meta.twitterDescription;
  if (twitterLabel1) twitterLabel1.content = content.meta.twitterLabel1;
  if (twitterData1) twitterData1.content = content.meta.twitterData1;
  if (twitterLabel2) twitterLabel2.content = content.meta.twitterLabel2;
  if (twitterData2) twitterData2.content = content.meta.twitterData2;

  Object.entries(content.text).forEach(([selector, value]) => {
    setTextContent(selector, value);
  });

  langButtons.forEach((button) => {
    const active = button.dataset.lang === lang;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  try {
    localStorage.setItem("lang", lang);
  } catch {
    // Ignore storage failures.
  }
};

const initialLanguage = (() => {
  try {
    const stored = localStorage.getItem("lang");
    if (stored === "en" || stored === "th") return stored;
  } catch {
    // Ignore storage failures.
  }

  return navigator.language?.toLowerCase().startsWith("th") ? "th" : "en";
})();

langButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const lang = button.dataset.lang === "th" ? "th" : "en";
    applyLanguage(lang);
  });
});

applyLanguage(initialLanguage);

const openLightbox = (image) => {
  if (!lightbox || !lightboxImage || !lightboxCaption) return;

  const figure = image.closest("figure");
  const caption = figure?.querySelector("figcaption")?.textContent?.trim() || image.alt || "";

  lightboxImage.src = image.currentSrc || image.src;
  lightboxImage.alt = image.alt || caption || "Expanded image";
  lightboxCaption.textContent = caption;
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
};

const closeLightbox = () => {
  if (!lightbox || !lightboxImage || !lightboxCaption) return;

  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
  lightboxImage.alt = "";
  lightboxCaption.textContent = "";
  document.body.style.overflow = "";
};

thumbnailImages.forEach((image) => {
  image.setAttribute("tabindex", "0");

  image.addEventListener("click", () => openLightbox(image));
  image.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLightbox(image);
    }
  });
});

lightboxClose?.addEventListener("click", closeLightbox);
lightboxBackdrop?.addEventListener("click", closeLightbox);

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox?.classList.contains("is-open")) {
    closeLightbox();
  }
});
