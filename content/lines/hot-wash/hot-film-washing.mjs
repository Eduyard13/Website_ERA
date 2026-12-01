import assets from './hot-wash-assets.json' with {type:'json'};
import specification from './hot-wash-specification.json' with {type:'json'};
import power from './hot-wash-power.json' with {type:'json'};

export {specification as hotWashSpecification,power as hotWashPower};
export const hotWashDocument={
 id:'moyka-plenki-technical',slug:'moyka-plenki',category:'technical',
 title:'Техническое описание — Линия горячей мойки плёнок и пакетов',type:'Техническое описание линии',
 description:'37 проектных позиций, технологические потоки, водооборот, мощности, качество, размещение и управление горячей мойкой.',
 file:'technical/era-moyka-plenki-technical-description.pdf',downloadName:'ЭРА — Линия горячей мойки плёнок и пакетов.pdf',
 sourceName:"ТО Линия Горячей Мойки Пленок — ЭРА.pdf",pages:22,bytes:5175887,
 sha256:'a2097df78eebe947f3a2b4b9d1e34fb3003ef97db4170cc168596636ae30c10b',revision:'18.11.2026',
};
export const hotFilmWashing={
 status:'source-checked',
 description:'Горячая мойка подготовленной плёнки после сухой сепарации: мокрая резка, фрикционная мойка, флотация, ополаскивание и обезвоживание. Тюк, капсулят или гранула.',
 cardTitle:'Линия горячей мойки плёнок и пакетов',cardDescription:'Глубокая очистка после сухой сепарации',
 cardFeature:'Три вида готовой продукции',cardEyebrow:'ГОРЯЧАЯ МОЙКА / ГОТОВАЯ ЛИНИЯ',
 cardFile:'lines/moyka-plenki/catalog-cover-navy.webp',cardSmallFile:'lines/moyka-plenki/catalog-cover-navy-768.webp',
 catalogCardFile:'lines/moyka-plenki/catalog-cover-detailed.webp',catalogCardSmallFile:'lines/moyka-plenki/catalog-cover-detailed-768.webp',
 cardImageAlt:'Проектная компоновка линии горячей мойки плёнок и пакетов ЭРА',
 cardMetrics:[
  // ТО: вход и гранула, стр. 2, 16; мощности, стр. 17; персонал, стр. 21; продукция, стр. 2, 14–15.
  {value:'1 500',unit:'кг/ч',label:'Входной поток',note:'До 1,5 т/ч подготовленной плёнки'},
  {value:'750',unit:'кг/ч',label:'Выпуск гранулы',note:'Номинально, один гранулятор'},
  {value:'1 271,70',unit:'кВт',label:'Установленная мощность',note:'Сводная ведомость комплектации'},
  {value:'890,19',unit:'кВт',label:'Потребляемая мощность',note:'Расчётная, 70% от установленной'},
  {value:'3',unit:'чел./смена',label:'Рабочий персонал',note:'1 оператор, 2 водителя погрузчика'},
  {value:'3',unit:'вида',label:'Готовая продукция',note:'Тюки, капсулят, гранула'},
 ],
 equipment:[...new Set(specification.map(p=>p.catalogSlug).filter(Boolean))],optionalEquipment:[],documents:[hotWashDocument],
};
const descriptions={
 'catalog-cover-navy':['visualization','Проектная компоновка линии горячей мойки','Линия целиком'],
 overview:['visualization','Общая компоновка горячей мойки','Линия целиком'],
 'raw-film-01':['photo','Подготовленная плёнка после сухой стадии, партия 1','Входное сырьё'],
 'raw-film-02':['photo','Подготовленная плёнка после сухой стадии, партия 2','Входное сырьё'],
 'material-flow':['scheme','Движение подготовленной плёнки через горячую мойку','Технологическая схема'],
 'layout-numbered':['scheme','Компоновка горячей мойки, позиции 1–36','Состав линии'],
 preparation:['visualization','Раскрытие тюков и защитная сепарация','Подготовка'],
 'buffer-feed':['visualization','Буфер и поочерёдная подача в мокрую резку','Подготовка'],
 'wet-mill':['visualization','Вертикально-роторный измельчитель в жидкой среде','Мокрое измельчение'],
 centrifuge:['photo','Роторная центрифуга: отдельный узел','Обезвоживание'],
 flotator:['photo','Плёночный флотатор: отдельный узел','Мойка'],
 'flotator-flow':['scheme','Флотация, фрикционная мойка и отвод осадка','Технологическая схема'],
 'wet-section':['visualization','Мойка, ополаскивание и последовательный отжим','Мойка'],
 'water-loop':['scheme','Местные контуры и общий водооборот мойки','Водооборот'],
 'product-flow':['scheme','Альтернативные маршруты: тюк, капсулят, гранула','Готовая продукция'],
 'product-bale':['photo','Тюк чистой плёнки: форма готовой продукции','Результат'],
 'product-capsulate':['photo','Капсулят: форма готовой продукции','Результат'],
 'product-granule':['photo','Вторичная гранула: форма готовой продукции','Результат'],
 'kair-overview':['photo','Панель оператора Siemens, общий вид','Управление'],
 'kair-parameters':['photo','Панель оператора, параметры процесса','Управление'],
 'placement-isometric':['scheme','Пример размещения горячей мойки в цехе','Размещение'],
 'placement-top':['scheme','План размещения горячей мойки, вид сверху','Размещение'],
};
export const hotWashMedia=Object.fromEntries(assets.map(asset=>{
 const [type,title,topic]=descriptions[asset.id];
 return [asset.id,{...asset,id:'moyka-plenki-'+asset.id,type,title,topic,page:asset.sourcePage,thumbnail:asset.smallFile,
  product:'/catalog/lines/moyka-plenki',productTitle:hotFilmWashing.cardTitle,
  caption:asset.sourcePage?'Техническое описание горячей мойки':'Утверждённая обложка владельца · проектная визуализация',
  source:asset.sourcePage?'Техническое описание горячей мойки':'Предоставленная владельцем обложка линии',
 }];
}));
// The same photographs already exist in the media registry. Add line membership, not a second photo.
const sharedPhotos={
 'raw-film-02':['project-home/products/clean_film_bale.webp','project-home/products/clean_film_bale-480.webp'],
 centrifuge:['photos/rotornaya-tsentrifuga/01.webp','photos/rotornaya-tsentrifuga/01-thumb.webp'],
 flotator:['photos/plenochnyy-flotator/02.webp','photos/plenochnyy-flotator/02-thumb.webp'],
 'kair-overview':['kair/11.webp','kair/11-768.webp'],
 'kair-parameters':['kair/09.webp','kair/09-768.webp'],
};
export const hotWashGalleryMedia=Object.entries(hotWashMedia).filter(([key])=>key!=='catalog-cover-navy').map(([key,item])=>{
 const shared=sharedPhotos[key];if(!shared)return item;
 const {width,height,...entry}=item;
 return {...entry,file:shared[0],thumbnail:shared[1]};
});

export const hotWashProducts=[
 ['product-bale','Тюки чистой плёнки','Пресс автоматически формирует и увязывает тюки около 700 кг. Тюки удобно хранить, перевозить и подавать на собственную грануляцию.','22 → 24 → 25'],
 ['product-capsulate','Капсулят','Винтовой пресс механически обезвоживает и термомеханически уплотняет плёнку. Капсулят отгружают в биг-бэгах для дальнейшей переработки. Влажность 5–7% указана в спецификации отдельного исполнения капсулятора.','22 → 23 → 26 → 27 → 9'],
 ['product-granule','Полиэтиленовая гранула','Двухстадийная экструзия, фильтрация расплава и двузонная дегазация. Номинальный выпуск одного гранулятора — 750 кг/ч. Марку и ПТР подбирают под требования к полиэтиленовым изделиям.','22 → 23 → 28 → 29 → 9'],
];
export function hotWashEnergy(hours){return 890.19*hours/1000;}
