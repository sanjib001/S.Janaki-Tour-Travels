// Text is written as [Nepali, English].
// PACKAGES ARE SAMPLES FOR THE DEMO: replace names, days, prices and plans with the office's real ones.
const PLACES = [
  { id: 'janakpur', type: 'pilgrimage', size: 'big', name: ['जनकपुरधाम', 'Janakpurdham'], line: ['जानकी मन्दिर र पवित्र सरोवरहरू, हाम्रै सहरमा', 'Janaki Mandir and the sacred ponds, right here at home'],
    altitude: '70 m', season: ['असोजदेखि चैत', 'October to March'], days: ['१ देखि २ दिन', '1 to 2 days'],
    see: [['जानकी मन्दिर', 'Janaki Mandir'], ['राम जानकी विवाह मण्डप', 'Ram Janaki Vivah Mandap'], ['गंगासागर र धनुषसागर', 'Ganga Sagar and Dhanush Sagar'], ['धनुषाधाम', 'Dhanushadham']] },
  { id: 'pokhara', type: 'mountains', name: ['पोखरा', 'Pokhara'], line: ['फेवाताल र हिमालको दृश्य', 'Phewa Lake and mountain views'],
    altitude: '822 m', season: ['असोज–मंसिर, फागुन–वैशाख', 'October to November, March to April'], days: ['३ देखि ४ दिन', '3 to 4 days'],
    see: [['फेवाताल र तालबाराही', 'Phewa Lake and Tal Barahi'], ['सराङकोटको सूर्योदय', 'Sunrise from Sarangkot'], ['विश्व शान्ति स्तूप', 'World Peace Pagoda'], ['डेभिड फल', 'Davis Falls']] },
  { id: 'kathmandu', type: 'heritage', name: ['काठमाडौं', 'Kathmandu'], line: ['पशुपतिनाथ, बौद्ध र पुराना दरबार', 'Pashupatinath, Boudha and the old palaces'],
    altitude: '1,400 m', season: ['असोज–मंसिर, फागुन–वैशाख', 'October to November, March to April'], days: ['२ देखि ३ दिन', '2 to 3 days'],
    see: [['पशुपतिनाथ मन्दिर', 'Pashupatinath Temple'], ['बौद्धनाथ स्तूप', 'Boudhanath Stupa'], ['स्वयम्भूनाथ', 'Swayambhunath'], ['भक्तपुर दरबार क्षेत्र', 'Bhaktapur Durbar Square']] },
  { id: 'muktinath', type: 'pilgrimage', name: ['मुक्तिनाथ', 'Muktinath'], line: ['मुस्ताङको तीर्थयात्रा', 'A pilgrimage to Mustang'],
    altitude: '3,710 m', season: ['असोज–मंसिर, फागुन–जेठ', 'October to November, March to May'], days: ['५ देखि ६ दिन', '5 to 6 days'],
    see: [['मुक्तिनाथ मन्दिर र १०८ धारा', 'Muktinath Temple and its 108 spouts'], ['जोमसोम', 'Jomsom'], ['कागबेनी', 'Kagbeni'], ['मार्फा गाउँ', 'Marpha village']] },
  { id: 'lumbini', type: 'pilgrimage', name: ['लुम्बिनी', 'Lumbini'], line: ['बुद्धको जन्मस्थल', 'Birthplace of the Buddha'],
    altitude: '150 m', season: ['असोजदेखि चैत', 'October to March'], days: ['१ देखि २ दिन', '1 to 2 days'],
    see: [['मायादेवी मन्दिर', 'Maya Devi Temple'], ['अशोक स्तम्भ', 'Ashoka Pillar'], ['विभिन्न देशका विहार', 'Monasteries built by many countries']] },
  { id: 'everest', type: 'mountains', size: 'wide', name: ['सगरमाथा आधार शिविर', 'Everest Base Camp'], line: ['खुम्बुको पदयात्रा', 'The trek through Khumbu'],
    altitude: '5,364 m', season: ['असोज–मंसिर, चैत–जेठ', 'October to November, March to May'], days: ['१२ देखि १४ दिन', '12 to 14 days'],
    see: [['नाम्चे बजार', 'Namche Bazaar'], ['तेङ्बोचे गुम्बा', 'Tengboche Monastery'], ['कालापत्थर', 'Kala Patthar']] },
  { id: 'chitwan', type: 'wildlife', name: ['चितवन', 'Chitwan'], line: ['गैँडा, हात्ती र थारु संस्कृति', 'Rhinos, elephants and Tharu culture'],
    altitude: '150–815 m', season: ['असोजदेखि चैत', 'October to March'], days: ['२ देखि ३ दिन', '2 to 3 days'],
    see: [['जंगल सफारी', 'Jungle safari'], ['राप्तीमा डुंगा सयर', 'Canoe ride on the Rapti'], ['थारु सांस्कृतिक नाच', 'Tharu dance show']] },
  { id: 'rara', type: 'mountains', name: ['रारा ताल', 'Rara Lake'], line: ['नेपालको सबैभन्दा ठूलो ताल', 'The largest lake in Nepal'],
    altitude: '2,990 m', season: ['असोज–कात्तिक, चैत–जेठ', 'October, April to May'], days: ['५ देखि ७ दिन', '5 to 7 days'],
    see: [['रारा तालको किनार', 'The lake shore'], ['मुर्मा टप', 'Murma Top'], ['रारा राष्ट्रिय निकुञ्ज', 'Rara National Park']] },
];

// Places offered in the From and To lists. Country ids match the arch pictures in index.html.
const CITIES = [
  ['janakpur', ['जनकपुर', 'Janakpur']],
  ['kathmandu', ['काठमाडौं', 'Kathmandu']],
  ['pokhara', ['पोखरा', 'Pokhara']],
  ['biratnagar', ['विराटनगर', 'Biratnagar']],
  ['bhadrapur', ['भद्रपुर', 'Bhadrapur']],
  ['bharatpur', ['भरतपुर (चितवन)', 'Bharatpur (Chitwan)']],
  ['bhairahawa', ['भैरहवा (लुम्बिनी)', 'Bhairahawa (Lumbini)']],
  ['nepalgunj', ['नेपालगञ्ज', 'Nepalgunj']],
  ['surkhet', ['सुर्खेत', 'Surkhet']],
  ['dhangadhi', ['धनगढी', 'Dhangadhi']],
  ['other-city', ['नेपालको अर्को सहर', 'Another city in Nepal']],
];
const COUNTRIES = [
  ['saudi', ['साउदी', 'Saudi']],
  ['qatar', ['कतार', 'Qatar']],
  ['dubai', ['दुबई', 'Dubai']],
  ['kuwait', ['कुवेत', 'Kuwait']],
  ['oman', ['ओमान', 'Oman']],
  ['malaysia', ['मलेसिया', 'Malaysia']],
  ['australia', ['अस्ट्रेलिया', 'Australia']],
  ['other-country', ['अर्को देश', 'Another country']],
];

const TYPES = [
  ['all', ['सबै', 'All']],
  ['pilgrimage', ['तीर्थयात्रा', 'Pilgrimage']],
  ['mountains', ['हिमाल र ताल', 'Mountains and lakes']],
  ['heritage', ['सम्पदा', 'Heritage']],
  ['wildlife', ['वन्यजन्तु', 'Wildlife']],
];

const PACKAGES = [
  { image: 'janakpur', name: ['जनकपुरधाम दर्शन', 'Janakpurdham darshan'], days: ['२ दिन, १ रात', '2 days, 1 night'], price: 4500,
    plan: [['जानकी मन्दिर, विवाह मण्डप र साँझको गंगा आरती', 'Janaki Mandir, Vivah Mandap and the evening Ganga aarti'], ['धनुषाधाम दर्शन र फिर्ती', 'Dhanushadham, then return']] },
  { image: 'kathmandu', name: ['काठमाडौं र पशुपतिनाथ', 'Kathmandu and Pashupatinath'], days: ['४ दिन, ३ रात', '4 days, 3 nights'], price: 14500,
    plan: [['जनकपुरबाट काठमाडौं', 'Janakpur to Kathmandu'], ['पशुपतिनाथ, गुह्येश्वरी र बौद्ध', 'Pashupatinath, Guhyeshwari and Boudha'], ['स्वयम्भू र भक्तपुर', 'Swayambhu and Bhaktapur'], ['जनकपुर फिर्ती', 'Return to Janakpur']] },
  { image: 'muktinath', name: ['पोखरा र मुक्तिनाथ', 'Pokhara and Muktinath'], days: ['६ दिन, ५ रात', '6 days, 5 nights'], price: 28500,
    plan: [['जनकपुरबाट पोखरा', 'Janakpur to Pokhara'], ['फेवाताल र सराङकोट', 'Phewa Lake and Sarangkot'], ['पोखराबाट जोमसोम', 'Pokhara to Jomsom'], ['मुक्तिनाथ दर्शन', 'Muktinath darshan'], ['पोखरा फिर्ती', 'Back to Pokhara'], ['जनकपुर फिर्ती', 'Return to Janakpur']] },
  { image: 'chitwan', name: ['चितवन जंगल सफारी', 'Chitwan jungle safari'], days: ['३ दिन, २ रात', '3 days, 2 nights'], price: 12500,
    plan: [['जनकपुरबाट सौराहा, साँझ थारु नाच', 'Janakpur to Sauraha, Tharu dance in the evening'], ['डुंगा सयर र जंगल सफारी', 'Canoe ride and jungle safari'], ['जनकपुर फिर्ती', 'Return to Janakpur']] },
  { image: 'lumbini', name: ['लुम्बिनी यात्रा', 'Lumbini visit'], days: ['३ दिन, २ रात', '3 days, 2 nights'], price: 11000,
    plan: [['जनकपुरबाट लुम्बिनी', 'Janakpur to Lumbini'], ['मायादेवी मन्दिर र विहारहरू', 'Maya Devi Temple and the monasteries'], ['जनकपुर फिर्ती', 'Return to Janakpur']] },
  { image: 'dubai', name: ['दुबई भ्रमण', 'Dubai holiday'], days: ['५ दिन, ४ रात', '5 days, 4 nights'], price: 105000,
    plan: [['काठमाडौंबाट दुबई', 'Kathmandu to Dubai'], ['सहर भ्रमण र बुर्ज खलिफा', 'City tour and Burj Khalifa'], ['मरुभूमि सफारी', 'Desert safari'], ['किनमेलका लागि खाली दिन', 'Free day for shopping'], ['काठमाडौं फिर्ती', 'Return to Kathmandu']] },
];
