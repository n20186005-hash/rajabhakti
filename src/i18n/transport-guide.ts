import { siteConfig } from '../config';
import type { Lang } from './ui';
import type { TopicContent } from './topics';

const slug = 'how-to-get-there';
export const huaHinTourUrl = 'https://www.viator.com/en-HK/tours/Hua-Hin/Join-Hua-Hin-Explorer-Tour/d22968-184242P32?pid=P00339361&mcid=42383&medium=link&campaign=rajabhakti';
const weatherUrl = 'https://www.tmd.go.th/en/weather/province/hua-hin';
const railwayUrl = 'https://dticket.railway.co.th/';

type Guide = Omit<TopicContent, 'lang' | 'slug' | 'breadcrumb' | 'related'> & {
  home: string;
  crumb: string;
  related: { title: string; slug: string; desc: string }[];
};

const guides: Record<Lang, Guide> = {
  en: {
    home: 'Home',
    crumb: 'How to Get There',
    title: 'How to Get to Rajabhakti Park from Hua Hin | Transport Guide',
    description: 'Reach Rajabhakti Park by car, songthaew, taxi or train. Plan a free park visit and nearby stops, or compare an optional half-day Hua Hin tour.',
    h1: 'How to Get to Rajabhakti Park',
    intro: 'Rajabhakti Park is about 8 km south of central Hua Hin on Phet Kasem Road (Highway 4). The park is free to visit independently. Go straight there if you only want to see the seven kings, or set aside half a day for the southern coast.',
    transportTour: {
      heading: 'Optional paid half-day tour from Hua Hin',
      description: 'This small-group tour takes about 5 hours, with lunch and hotel pickup and drop-off. It allows about 30 minutes at Rajabhakti Park and also visits Khao Tao, Baan Sillapin Artists Village and Khao Hin Lek Fai Viewpoint.',
      disclosure: 'We may earn a commission if you book through this Viator link. Entry to Rajabhakti Park is free.',
      cta: 'Check dates on Viator',
      directions: 'Skip to independent travel directions',
    },
    sections: [
      { heading: 'Why make the trip south?', body: ['The seven bronze kings stand together in an open memorial plaza against the hills. It is a good first stop if you want to see several eras of Thai history before spending the rest of the morning by the water.'] },
      { heading: 'What to see on the southern route', body: [], items: [
        { heading: '1. The seven kings at Rajabhakti Park', text: 'Enter from Highway 4 and start at the main plaza. Step back to see all seven figures together before reading about individual kings.', link: { label: 'Read about the seven kings', href: '/en/seven-kings/' } },
        { heading: '2. Suan Son Pradiphat Beach', text: 'Follow a separate beach pin for a shoreline walk among the casuarina trees. Allow for a separate transfer from the park.', link: { label: 'Find the beach access', href: '/en/nearby-suan-son-pradiphat-beach/' } },
        { heading: '3. Khao Tao village and reservoir', text: 'Continue south to Khao Tao for a change of pace. Choose the reservoir for a short waterside walk and use its own map pin.', link: { label: 'Plan a Khao Tao stop', href: '/en/nearby-khao-tao-reservoir/' } },
      ] },
      { heading: 'A local stop for lunch', body: ['If you continue to Khao Tao, leave time for lunch in the village. Ask which dishes or seafood are available that day before deciding where to eat. If you head back north, save your food stop for central Hua Hin.'] },
      { heading: 'Half-day and full-day routes', body: [], items: [
        { heading: 'Half day: park and one coastal stop', text: 'Start at the memorial plaza. Continue to Suan Son Pradiphat for the beach or Khao Tao for the reservoir, then return to Hua Hin. Arrange your return ride before moving on if you came by shared transport.' },
        { heading: 'Full day: the southern coast and Hua Hin', text: 'Visit the park and Khao Tao in the morning. After lunch, head back toward town and choose Khao Takiab for the coast or the historic Hua Hin Railway Station for architecture. Keep the afternoon flexible for weather and travel time.' },
      ] },
      { heading: 'When to visit', body: ['The plaza is exposed. Go early to reduce time in the midday sun, or visit later for softer light while allowing time before closing. Check the Hua Hin forecast before choosing a beach or viewpoint stop.'], links: [{ label: 'Hua Hin forecast from the Thai Meteorological Department', href: weatherUrl }] },
      { id: 'independent-travel', heading: 'How to get there on your own', body: [], items: [
        { heading: 'Car, taxi or ride-hailing', text: 'Follow Phet Kasem Road south from Hua Hin and use the Rajabhakti Park entrance pin. Free parking is available on site. For a taxi or ride-hailing trip, use the park as your drop-off and agree on the return arrangements.' },
        { heading: 'Songthaew and local minivan', text: 'Green shared songthaews connect Hua Hin with Khao Takiab. Confirm the stop and arrange a taxi for the remaining stretch. If taking a Pran Buri-bound minivan, ask the driver where it can safely drop you near the park before boarding.' },
        { heading: 'Train', text: 'Look for a service that stops at Suan Son Pradiphat, east of the park, and check the return train too. Plan the last leg to the park entrance in advance. If your train only serves Hua Hin, take a taxi from town.', link: { label: 'Check trains with the State Railway of Thailand', href: railwayUrl } },
        { heading: 'From Hua Hin Airport', text: 'Arrange a taxi or pre-book a transfer from the airport and share the park entrance pin with your driver.' },
      ] },
      { heading: 'Before you leave', body: ['Bring water and sun protection and dress respectfully for the memorial. Check opening times before travelling and follow signs at the gate if a ceremony changes access. Keep the park, beach and railway station pins separate.'], links: [{ label: 'Tourism Authority of Thailand park information (Japanese)', href: siteConfig.govtTourismUrl }] },
      { heading: 'How much time to allow', body: ['Set aside 45–60 minutes at the park if you want time to read signs and take photos at your own pace. Budget half a day if you add one coastal stop and include the journey back to Hua Hin.'] },
      { heading: 'Is the tour a good fit?', body: ['Choose an independent visit for a longer look at the statues, time to rest, or just a single stop. Choose the tour if a guide and shared transport between the coast and the inland stops are worth more to you than extra time at the park. Confirm pickup coverage and any mobility needs with the operator before booking.'] },
    ],
    faq: [
      { q: 'Do I need a ticket or reservation for Rajabhakti Park?', a: 'Entry to the park is free for an independent visit. Check the park’s notices for any changes to public access on your date.' },
      { q: 'How far is the park from central Hua Hin?', a: 'It is about 8 km south along Highway 4. Plan your travel time from your actual pickup point.' },
      { q: 'Where should I tell a taxi driver to drop me?', a: 'Show the Rajabhakti Park entrance pin and the Thai name อุทยานราชภักดิ์. For your return ride, agree where to meet.' },
      { q: 'Can I go by green songthaew?', a: 'Take the service toward Khao Takiab and confirm where to transfer to a taxi for the park.' },
      { q: 'Which railway station should I choose?', a: 'Choose Suan Son Pradiphat if your train stops there and you have arranged the last leg. Otherwise use Hua Hin station and continue by taxi.' },
      { q: 'Is there parking at the park?', a: 'Yes, there is free on-site parking. Follow signs after turning off Phet Kasem Road.' },
      { q: 'What should I wear?', a: 'Cover shoulders and knees for the memorial and any temple stops, and wear shoes comfortable for walking across the plaza.' },
      { q: 'What should I do if heavy rain is forecast?', a: 'Keep an indoor stop in central Hua Hin as a backup and leave the open plaza or viewpoint for a drier window.' },
      { q: 'Can I limit walking with children or older visitors?', a: 'Ask park staff where the closest permitted drop-off is, keep the first stop to the main viewing area, and allow breaks before moving on.' },
      { q: 'Does the Viator tour include lunch and transport?', a: 'The listing includes lunch and hotel pickup and drop-off. Confirm that your hotel is served and check the pickup instructions for your date.' },
      { q: 'How long does the Viator tour stop at the park?', a: 'The listed stop is about 30 minutes. Plan an independent visit if you want extra time to read or photograph the statues.' },
      { q: 'Where do I check tour prices or cancellation terms?', a: 'Select your date and group size on Viator to see the current total. Read the cancellation terms shown for your booking before paying.' },
    ],
    related: [
      { title: 'Visitor Guide', slug: 'visitor-guide', desc: 'Hours, free entry and facilities.' },
      { title: 'Photography Guide', slug: 'photos', desc: 'Where to stand and when to visit for softer light.' },
      { title: 'Historic Hua Hin Railway Station', slug: 'nearby-hua-hin-railway-station', desc: 'A separate stop in central Hua Hin.' },
    ],
  },
  th: {
    home: 'หน้าแรก',
    crumb: 'วิธีเดินทาง',
    title: 'วิธีเดินทางจากหัวหินไปอุทยานราชภักดิ์ | รถยนต์ รถสองแถว และรถไฟ',
    description: 'วางแผนไปอุทยานราชภักดิ์จากหัวหินด้วยรถยนต์ แท็กซี่ รถสองแถว หรือรถไฟ เข้าชมฟรีและจัดทริปเที่ยวชายฝั่งได้เอง หรือเลือกทัวร์ครึ่งวัน',
    h1: 'วิธีเดินทางไปอุทยานราชภักดิ์',
    intro: 'อุทยานราชภักดิ์อยู่บนถนนเพชรเกษม (ทางหลวงหมายเลข 4) ห่างจากตัวเมืองหัวหินไปทางใต้ประมาณ 8 กม. เข้าชมเองได้ฟรี ถ้าตั้งใจมาดูพระบรมราชานุสาวรีย์ทั้งเจ็ดพระองค์ให้ตรงมาที่อุทยานได้เลย หรือเผื่อครึ่งวันถ้าอยากเที่ยวชายฝั่งตอนใต้ด้วย',
    transportTour: {
      heading: 'ตัวเลือกทัวร์ครึ่งวันจากหัวหินแบบมีค่าใช้จ่าย',
      description: 'ทัวร์กลุ่มเล็กใช้เวลาประมาณ 5 ชั่วโมง รวมอาหารกลางวันและรถรับส่งโรงแรม แวะอุทยานราชภักดิ์ประมาณ 30 นาที และไปเขาเต่า บ้านศิลปินหัวหิน และจุดชมวิวเขาหินเหล็กไฟ',
      disclosure: 'เว็บไซต์อาจได้รับค่าคอมมิชชันหากคุณจองผ่านลิงก์ Viator นี้ อุทยานราชภักดิ์เข้าชมฟรี',
      cta: 'ดูวันว่างบน Viator',
      directions: 'ข้ามไปดูวิธีเดินทางด้วยตัวเอง',
    },
    sections: [
      { heading: 'ทำไมจึงน่าออกจากตัวเมืองมาเที่ยว', body: ['พระบรมราชานุสาวรีย์สำริดทั้งเจ็ดพระองค์ตั้งเรียงกันบนลานกว้างโดยมีแนวเขาเป็นฉากหลัง เหมาะเป็นจุดแรกสำหรับทำความรู้จักประวัติศาสตร์ไทยหลายยุค แล้วค่อยใช้เวลาที่เหลือช่วงเช้าริมทะเลหรืออ่างเก็บน้ำ'] },
      { heading: 'จุดน่าแวะตามเส้นทางหัวหินตอนใต้', body: [], items: [
        { heading: '1. พระบรมราชานุสาวรีย์เจ็ดพระองค์', text: 'เข้าจากถนนเพชรเกษมแล้วเริ่มที่ลานหลัก ลองถอยออกมาให้เห็นทั้งเจ็ดพระองค์พร้อมกัน ก่อนเข้าไปอ่านเรื่องราวของแต่ละพระองค์', link: { label: 'อ่านลำดับเหตุการณ์ประวัติศาสตร์', href: '/th/seven-kings-history-timeline/' } },
        { heading: '2. หาดสวนสนประดิพัทธ์', text: 'ปักหมุดทางเข้าหาดแยกจากอุทยาน แล้วหาเวลาเดินเล่นริมทะเลตามแนวต้นสน ควรเผื่อเวลาเดินทางระหว่างสองจุด', link: { label: 'ดูทางเข้าหาดสวนสนประดิพัทธ์', href: '/th/nearby-suan-son-pradiphat-beach/' } },
        { heading: '3. ชุมชนและอ่างเก็บน้ำเขาเต่า', text: 'เดินทางต่อไปทางใต้ หากอยากเดินเล่นสั้น ๆ ริมน้ำ ให้ใช้หมุดอ่างเก็บน้ำเขาเต่าโดยตรง', link: { label: 'วางแผนแวะอ่างเก็บน้ำเขาเต่า', href: '/th/nearby-khao-tao-reservoir/' } },
      ] },
      { heading: 'แวะกินมื้อกลางวันในชุมชน', body: ['ถ้าไปต่อที่เขาเต่า ลองเผื่อเวลากินข้าวในชุมชนและถามร้านว่ามีเมนูหรืออาหารทะเลอะไรในวันนั้น หากกลับขึ้นเหนือหลังชมอุทยาน ก็เก็บมื้อนี้ไว้กินในตัวเมืองหัวหินได้'] },
      { heading: 'เส้นทางครึ่งวันและเต็มวัน', body: [], items: [
        { heading: 'ครึ่งวัน: อุทยานกับชายฝั่งหนึ่งจุด', text: 'เริ่มที่ลานพระบรมราชานุสาวรีย์ แล้วเลือกหาดสวนสนประดิพัทธ์หรืออ่างเก็บน้ำเขาเต่าก่อนกลับหัวหิน หากมาด้วยรถสาธารณะ ควรจัดการรถขากลับก่อนออกไปจุดต่อไป' },
        { heading: 'เต็มวัน: ชายฝั่งตอนใต้และตัวเมืองหัวหิน', text: 'ช่วงเช้าเที่ยวอุทยานกับเขาเต่า หลังอาหารกลางวันมุ่งกลับเข้าเมือง แล้วเลือกเขาตะเกียบสำหรับชมชายฝั่ง หรือสถานีรถไฟหัวหินสำหรับชมสถาปัตยกรรม เผื่อเวลาช่วงบ่ายไว้ให้ปรับตามอากาศและการเดินทาง' },
      ] },
      { heading: 'ช่วงเวลาที่เหมาะ', body: ['ลานหลักอยู่กลางแจ้ง มาแต่เช้าเพื่อเลี่ยงแดดช่วงเที่ยง หรือเลือกช่วงบ่ายแก่ ๆ หากอยากได้แสงนุ่ม โดยเผื่อเวลาให้ทันก่อนปิด ตรวจพยากรณ์อากาศหัวหินก่อนเลือกแวะหาดหรือจุดชมวิว'], links: [{ label: 'พยากรณ์อากาศหัวหินจากกรมอุตุนิยมวิทยา', href: 'https://www.tmd.go.th/weather/province/hua-hin' }] },
      { id: 'independent-travel', heading: 'วิธีเดินทางด้วยตัวเอง', body: [], items: [
        { heading: 'รถยนต์ แท็กซี่ หรือรถผ่านแอป', text: 'ใช้ถนนเพชรเกษมมุ่งลงใต้ตามหมุดทางเข้าอุทยานราชภักดิ์ มีที่จอดรถฟรีในพื้นที่ หากเรียกรถ ให้เลือกอุทยานเป็นจุดส่งและวางแผนรถขากลับไว้ด้วย' },
        { heading: 'รถสองแถวและรถตู้โดยสาร', text: 'รถสองแถวสีเขียววิ่งระหว่างหัวหินกับเขาตะเกียบ สอบถามจุดลงแล้วต่อแท็กซี่ไปอุทยาน หากจะขึ้นรถตู้สายปราณบุรี ให้ถามคนขับก่อนขึ้นว่ามีจุดจอดที่ปลอดภัยใกล้อุทยานหรือไม่' },
        { heading: 'รถไฟ', text: 'ตรวจว่าขบวนจอดที่สวนสนประดิพัทธ์ทางตะวันออกของอุทยานหรือไม่ และดูเที่ยวกลับด้วย ควรวางแผนการเดินทางช่วงสุดท้ายถึงประตูอุทยานล่วงหน้า ถ้าขบวนจอดเฉพาะที่สถานีหัวหิน ให้ต่อแท็กซี่จากตัวเมือง', link: { label: 'ค้นหาขบวนรถกับการรถไฟแห่งประเทศไทย', href: railwayUrl } },
        { heading: 'จากสนามบินหัวหิน', text: 'เรียกแท็กซี่หรือจองรถรับส่งจากสนามบินล่วงหน้า แล้วส่งหมุดประตูอุทยานให้คนขับ' },
      ] },
      { heading: 'เตรียมตัวก่อนออกเดินทาง', body: ['พกน้ำดื่มและอุปกรณ์กันแดด แต่งกายสุภาพ ตรวจเวลาเปิดก่อนออกเดินทาง หากมีพิธีให้ปฏิบัติตามประกาศหน้าประตู บันทึกหมุดอุทยาน หาด และสถานีรถไฟแยกกัน'], links: [{ label: 'ข้อมูลอุทยานจากการท่องเที่ยวแห่งประเทศไทย (ภาษาญี่ปุ่น)', href: siteConfig.govtTourismUrl }] },
      { heading: 'ควรเผื่อเวลาเท่าไร', body: ['เผื่อเวลาเดินชมอุทยานประมาณ 45–60 นาทีหากอยากอ่านป้ายและถ่ายรูปตามสบาย หากแวะชายฝั่งอีกหนึ่งจุด ให้เผื่อเวลารวมครึ่งวันพร้อมการเดินทางกลับหัวหิน'] },
      { heading: 'เลือกเที่ยวเองหรือไปกับทัวร์', body: ['เที่ยวเองเหมาะกับคนที่อยากใช้เวลาชมพระบรมราชานุสาวรีย์นานขึ้น อยากพักระหว่างทาง หรือมาเพียงจุดเดียว ทัวร์เหมาะกับคนที่ต้องการไกด์และรถพาเที่ยวทั้งชายฝั่งและจุดในแผ่นดิน หากต้องการความช่วยเหลือด้านการเดินทาง ให้สอบถามผู้จัดทัวร์และตรวจพื้นที่รับส่งก่อนจอง'] },
    ],
    faq: [
      { q: 'ต้องซื้อตั๋วหรือจองก่อนเข้าอุทยานราชภักดิ์ไหม?', a: 'เที่ยวเองเข้าชมฟรี ตรวจประกาศของอุทยานว่ามีการปรับการเข้าชมในวันที่จะไปหรือไม่' },
      { q: 'อุทยานอยู่ห่างจากตัวเมืองหัวหินแค่ไหน?', a: 'ประมาณ 8 กม. ไปทางใต้ตามทางหลวงหมายเลข 4 ควรเผื่อเวลาเดินทางจากจุดขึ้นรถจริง' },
      { q: 'ควรบอกแท็กซี่ให้ไปส่งที่ไหน?', a: 'ให้คนขับดูหมุดประตูอุทยานและชื่ออุทยานราชภักดิ์ ตกลงจุดนัดหมายสำหรับขากลับให้เรียบร้อย' },
      { q: 'ขึ้นรถสองแถวสีเขียวไปได้ไหม?', a: 'ขึ้นรถที่ไปเขาตะเกียบ แล้วสอบถามจุดลงเพื่อต่อแท็กซี่ช่วงสุดท้ายไปอุทยาน' },
      { q: 'ควรลงรถไฟที่สถานีไหน?', a: 'เลือกสวนสนประดิพัทธ์หากขบวนจอดและจัดรถต่อไว้แล้ว หรือเลือกสถานีหัวหินแล้วต่อแท็กซี่' },
      { q: 'มีที่จอดรถในอุทยานหรือไม่?', a: 'มีที่จอดรถฟรี ขับตามป้ายหลังเลี้ยวออกจากถนนเพชรเกษม' },
      { q: 'ควรแต่งกายอย่างไร?', a: 'สวมเสื้อปิดไหล่และกางเกงหรือกระโปรงคลุมเข่าเมื่อเข้าชมอนุสรณ์สถานหรือวัด เลือกรองเท้าที่เดินบนลานได้สบาย' },
      { q: 'ถ้าพยากรณ์ว่าฝนตกหนัก ควรปรับแผนอย่างไร?', a: 'เก็บสถานที่ในร่มในตัวเมืองหัวหินไว้เป็นแผนสำรอง แล้วเลื่อนไปลานอุทยานหรือจุดชมวิวเมื่อฝนซา' },
      { q: 'ถ้าพาเด็กหรือผู้สูงอายุ จะลดระยะเดินได้อย่างไร?', a: 'ถามเจ้าหน้าที่ว่าจุดส่งที่ได้รับอนุญาตตรงไหนใกล้ที่สุด เริ่มจากจุดชมหลักและเผื่อเวลาพักก่อนเดินทางต่อ' },
      { q: 'ทัวร์ Viator รวมอาหารกลางวันและรถรับส่งไหม?', a: 'รายการทัวร์รวมอาหารกลางวันและรถรับส่งโรงแรม ตรวจว่าโรงแรมอยู่ในพื้นที่บริการและดูรายละเอียดนัดรับสำหรับวันที่จอง' },
      { q: 'ทัวร์แวะอุทยานนานเท่าไร?', a: 'รายการทัวร์ระบุประมาณ 30 นาที ถ้าอยากใช้เวลาอ่านป้ายหรือถ่ายรูปเพิ่ม ควรจัดเวลาเดินทางเอง' },
      { q: 'ดูราคาและเงื่อนไขยกเลิกทัวร์ที่ไหน?', a: 'เลือกวันและจำนวนคนบน Viator เพื่อดูราคารวมปัจจุบัน และอ่านเงื่อนไขการยกเลิกของรายการจองก่อนชำระเงิน' },
    ],
    related: [
      { title: 'กติกาการเข้าชมอุทยาน', slug: 'park-management-and-etiquette', desc: 'ข้อควรรู้เรื่องการแต่งกายและพื้นที่ที่เข้าชมได้' },
      { title: 'แสงและการถ่ายภาพ', slug: 'sunrise-sunset-photography', desc: 'วางแผนถ่ายภาพพระบรมราชานุสาวรีย์' },
      { title: 'สถานีรถไฟหัวหิน', slug: 'nearby-hua-hin-railway-station', desc: 'จุดแวะชมสถาปัตยกรรมในตัวเมือง' },
    ],
  },
  zh: {
    home: '首页',
    crumb: '交通指南',
    title: '从华欣怎么去拉差帕迪公园｜自驾、双条车与火车指南',
    description: '从华欣乘出租车、双条车、火车或自驾前往拉差帕迪公园。了解免费入园、南部海岸路线及可选的华欣半日小团。',
    h1: '怎么去拉差帕迪公园',
    intro: '拉差帕迪公园位于华欣市中心以南约 8 公里，就在碧甲盛路（4 号公路）旁，游客可以自行免费参观。只想看七位泰王的雕像，可以直达公园。想顺道逛南部海岸，建议预留半天。',
    transportTour: {
      heading: '可选的华欣半日付费小团',
      description: '全程约 5 小时，含午餐和酒店接送，在拉差帕迪公园停留约 30 分钟，另游览考陶、华欣艺术家村和考欣叻飞观景台。',
      disclosure: '若通过此 Viator 链接预订，本站可能获得佣金。拉差帕迪公园免费入园。',
      cta: '在 Viator 查看可订日期',
      directions: '跳转到自由行交通方式',
    },
    sections: [
      { heading: '为什么值得从华欣往南走', body: ['七位泰王的青铜雕像并列在开阔的纪念广场上，背后是山丘。可以先在这里了解泰国历史的几个时期，再把上午剩下的时间留给海岸或水库。'] },
      { heading: '华欣南线值得停留的三处', body: [], items: [
        { heading: '1. 拉差帕迪公园的七王雕像', text: '从 4 号公路进入园区，先到主广场。退后几步看完整的一排雕像，再走近阅读各位泰王的介绍。', link: { label: '阅读七位泰王的历史时间线', href: '/zh/seven-kings-history-timeline/' } },
        { heading: '2. 松园海滩（Suan Son Pradiphat）', text: '单独导航到海滩入口，沿木麻黄树荫下的海岸走一段。公园到海滩要另留转场时间。', link: { label: '查看松园海滩入口', href: '/zh/nearby-suan-son-pradiphat-beach/' } },
        { heading: '3. 考陶村与考陶水库', text: '继续往南到考陶。想轻松走一段水边路，可直接导航到考陶水库。', link: { label: '查看考陶水库攻略', href: '/zh/nearby-khao-tao-reservoir/' } },
      ] },
      { heading: '在当地吃顿午饭', body: ['往南到考陶，可以留时间在村里吃午饭，进店前问问当天供应的菜式或海鲜。如果参观公园后便往北返程，也可以把午饭留到华欣市中心。'] },
      { heading: '半日与一日路线', body: [], items: [
        { heading: '半日：公园加一个海岸停留点', text: '先参观纪念广场，再从松园海滩和考陶水库中选一个，然后返回华欣。乘公共交通来时，转场前先安排好回程。' },
        { heading: '一日：南部海岸加华欣市区', text: '上午游览公园和考陶，午饭后往市区走。想继续看海可选筷子山，想看历史建筑可选华欣火车站。下午的时间留些弹性，方便按天气和车程调整。' },
      ] },
      { heading: '什么时候去更合适', body: ['广场露天，早上到能少晒些午间太阳，想拍光线柔和的照片可选傍晚，但要留意闭园时间。决定去海滩还是观景台前，先查看华欣天气预报。'], links: [{ label: '泰国气象局华欣预报（英文）', href: weatherUrl }] },
      { id: 'independent-travel', heading: '自由行怎么到公园', body: [], items: [
        { heading: '自驾、出租车或网约车', text: '从市区沿碧甲盛路南行，导航到拉差帕迪公园入口。园内有免费停车位。乘出租车或网约车时，把下车点设在公园，并提前安排返程车辆。' },
        { heading: '双条车与小巴', text: '从华欣坐绿色双条车往筷子山，问清下车点后换出租车去公园。若选往攀武里的小巴，上车前请司机确认公园附近是否有合适、安全的下车点。' },
        { heading: '火车', text: '公园东侧有松园站（Suan Son Pradiphat）。先确认去程列车停靠该站，核对回程班次，并安排好到公园大门的最后一段。若列车只在华欣停靠，可从华欣站换出租车。', link: { label: '在泰国国家铁路网站查车次', href: railwayUrl } },
        { heading: '从华欣机场出发', text: '在机场打车或提前约好接送车辆，把公园入口的定位发给司机。' },
      ] },
      { heading: '出发前准备', body: ['带水和防晒用品，参观纪念园时衣着得体。出发前核对开放时间，遇到仪式调整参观安排时留意入口公告。分别保存公园、海滩和车站的地图定位。'], links: [{ label: '泰国国家旅游局公园资料（日文）', href: siteConfig.govtTourismUrl }] },
      { heading: '要留多久', body: ['想从容看说明牌和拍照，建议给公园留 45–60 分钟。若再加一个海岸停留点，把返回华欣的时间也算进去，总共留半天。'] },
      { heading: '自由行还是跟团', body: ['只看公园、想在雕像前多留一会儿，或希望自行安排休息，可以自由行。如果希望有人讲解，并安排海岸和内陆各站之间的车辆，可以选小团。有行动辅助需求时，预订前向运营方核对接送范围和安排。'] },
    ],
    faq: [
      { q: '参观拉差帕迪公园要买票或预约吗？', a: '自行参观免费。出发前可查园区公告，看当天的公众参观安排是否有调整。' },
      { q: '公园离华欣市中心有多远？', a: '从市中心沿 4 号公路向南约 8 公里。请按实际上车地点预留车程。' },
      { q: '应该让出租车在哪里下客？', a: '向司机出示公园入口的定位及泰文名称 อุทยานราชภักดิ์，并约好回程集合位置。' },
      { q: '可以搭绿色双条车吗？', a: '可以先坐开往筷子山的绿色双条车，问清在哪一站换出租车去公园。' },
      { q: '坐火车应在哪一站下？', a: '若列车停靠松园站，且已安排好接驳，可在该站下车。其他情况下可在华欣站换出租车。' },
      { q: '公园有停车位吗？', a: '园内有免费停车位，从碧甲盛路拐入后按现场指示行驶。' },
      { q: '去公园穿什么比较合适？', a: '去纪念园和寺院时可选择遮住肩膀与膝盖的衣物，并穿适合走过广场的鞋。' },
      { q: '预报有大雨怎么调整？', a: '可在华欣市区准备一个室内备选，等雨势缓和再去纪念广场或观景台。' },
      { q: '带孩子或长者怎样少走路？', a: '先问工作人员最近的允许下客点，首站只安排主观景区，并在转场前预留休息时间。' },
      { q: 'Viator 小团包含午餐和接送吗？', a: '行程包含午餐和酒店接送。请确认酒店是否在接送范围内，并查看所选日期的接人说明。' },
      { q: '小团在公园会停多久？', a: '产品行程列出约 30 分钟。想慢慢读说明或多拍照片，可以自行安排公园行程。' },
      { q: '哪里看小团价格和取消条件？', a: '在 Viator 选择日期和人数后查看当时的总价，付款前阅读该笔预订的取消条款。' },
    ],
    related: [
      { title: '公园参观礼仪', slug: 'park-management-and-etiquette', desc: '了解着装和可参观区域。' },
      { title: '光线与拍照攻略', slug: 'sunrise-sunset-photography', desc: '安排拍摄七王雕像的时间。' },
      { title: '华欣火车站', slug: 'nearby-hua-hin-railway-station', desc: '市区另一处值得停留的历史建筑。' },
    ],
  },
};

export const transportTopics: TopicContent[] = (Object.keys(guides) as Lang[]).map((lang) => {
  const { home, crumb, related, ...guide } = guides[lang];
  return {
    ...guide,
    lang,
    slug,
    breadcrumb: [
      { name: home, url: `/${lang}/` },
      { name: crumb, url: `/${lang}/${slug}/` },
    ],
    related: related.map(({ slug: relatedSlug, ...item }) => ({
      ...item,
      url: `/${lang}/${relatedSlug}/`,
    })),
  };
});
