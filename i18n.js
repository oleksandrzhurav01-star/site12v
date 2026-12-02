// ===== Англійський переклад: словник + правила для описів і характеристик =====
(function(){
const W={ // цілі фрази (точний збіг після trim)
// категорії
'Автоакустика':'Car speakers','Магнітоли та мультимедіа':'Head units & multimedia','Сигналізації':'Car alarms','Сабвуфери':'Subwoofers',
'Сабвуфери (динаміки)':'Subwoofer drivers','Підсилювачі':'Amplifiers','Відеореєстратори':'Dash cams','Дзеркала-реєстратори':'Mirror dash cams',
'Камери та монітори':'Cameras & monitors','Ксенон і LED':'Xenon & LED','Парктроніки':'Parking sensors','Навігатори':'GPS navigators',
'Антирадари':'Radar detectors','Шумоізоляція':'Sound deadening','Кабелі та аксесуари':'Cables & accessories','Рамки та перехідники':'Dash kits & adapters',
// підкатегорії
'Компонентна':'Component','Інша акустика':'Other speakers','Овальна 6×9″':'Oval 6×9″','Інші пристрої':'Other devices','Магнітоли 2 DIN':'2 DIN head units',
'Монітори':'Monitors','Android-магнітоли':'Android head units','Інше':'Other','RCA-кабелі':'RCA cables','Акустичні кабелі':'Speaker cables',
'Живлення та клеми':'Power & terminals','Антени та перехідники':'Antennas & adapters','Двосторонні':'Two-way','Аксесуари та модулі':'Accessories & modules',
'Охоронні системи':'Security systems','Односторонні':'One-way','Мотосигналізації':'Motorcycle alarms',
// характеристики
'Потужність пікова':'Peak power','Потужність номінальна (RMS)':'Rated power (RMS)','Тип':'Type','Розмір':'Size','Формат':'Format','Диск':'Disc',
'Екран':'Screen','Система':'System','Пам’ять':'Memory','Оперативна пам’ять':'RAM','Вбудована пам’ять':'Storage','FM-модулятор':'FM modulator',
'Кут огляду':'Viewing angle','Запис':'Recording','Карта пам’яті':'Memory card','Друга (задня) камера':'Second (rear) camera','Діагональ':'Diagonal',
'Роздільна здатність':'Resolution','Нічний режим':'Night mode','Телевізійні лінії':'TV lines','Потужність':'Power','Цоколь / тип':'Base / type',
'Колірна температура':'Color temperature','Світловий потік':'Luminous flux','Кількість датчиків':'Number of sensors','Діаметр датчика':'Sensor diameter',
'Датчики':'Sensors','Дисплей':'Display','Сумісність / призначення':'Compatibility / purpose','Виконання':'Design','Канали':'Channels',
'Потужність (за прайсом)':'Power (per price list)','Особливість':'Feature',
'компонентна (розділена) система':'component (separate) system','є':'yes','немає':'no','є (за позначкою в назві)':'yes (per model name)',
'програє диски':'plays discs','матові':'matte','корпус-«кубик»':'cube enclosure','прямокутний корпус':'rectangular enclosure','корпус-труба':'tube enclosure',
'активний — зі вбудованим підсилювачем':'active — with built-in amplifier','встановлюється під заднє скло':'mounts under the rear window',
'високовольтний':'high-voltage','корпус-трапеція':'trapezoid enclosure','WAG + інакші':'WAG + others',
// головна, каталог, товар
'Знайти':'Search','Часто шукають:':'Popular searches:','LED лампи':'LED bulbs','Сабвуфер':'Subwoofer','🔥 Топ пропозиції':'🔥 Top deals','ТОП':'TOP',
'Усі товари з ціною →':'All priced products →','Показати ще':'Show more','Порівняти':'Compare','Швидкий перегляд':'Quick view',
'✅ В наявності':'✅ In stock','В наявності':'In stock','під замовлення':'on order','Під замовлення':'On order','Подзвонити':'Call','💬 Viber':'💬 Viber',
'Тема':'Theme','Мова':'Language','Ціна за запитом':'Price on request','ціна за запитом':'price on request','за запитом':'on request',
'Пошук':'Search','Про компанію':'About us','Про магазин':'About the store','Графік роботи уточнюйте за телефоном':'Opening hours: please ask by phone','Магазин':'Store','Адреса':'Address','Телефон':'Phone','Графік роботи':'Opening hours',
'Як нас знайти':'How to find us','Написати':'Message us','Напишіть нам':'Write to us','Ми на карті':'Find us on the map',
'⏳ Завантажуємо товари…':'⏳ Loading products…','Оплата і доставка':'Payment & delivery','Інше':'Other',
// кошик і оформлення
'✅ Оформити замовлення':'✅ Checkout','💬 Замовити через Viber':'💬 Order via Viber','✈ Замовити через Telegram':'✈ Order via Telegram',
'Або замовте через месенджер — список товарів скопіюється автоматично.':'Or order via messenger — your cart list will be copied automatically.',
'💬 Надіслати замовлення у Viber':'💬 Send order via Viber','Додано в кошик':'Added to cart',
'Оформлення замовлення':'Checkout','1. Контактні дані':'1. Contact details','2. Доставка':'2. Delivery','3. Оплата':'3. Payment','Коментар':'Comment',
'Ім’я та прізвище *':'Full name *','Телефон *':'Phone *','Email':'Email','(необов’язково)':'(optional)','Нова Пошта':'Nova Poshta','Укрпошта':'Ukrposhta',
'Самовивіз':'Pickup','Відділення або поштомат, 1–3 дні':'Branch or parcel locker, 1–3 days','Доставка у ваше відділення':'Delivery to your post office',
'вул. Гетьмана Мазепи, 27А, Івано-Франківськ':'27A Hetmana Mazepy St, Ivano-Frankivsk','Місто *':'City *','Відділення / поштомат *':'Branch / parcel locker *',
'Індекс *':'Postcode *','Адреса *':'Address *','💳 Карткою онлайн':'💳 Card online','Visa / Mastercard, Apple Pay, Google Pay через monobank':'Visa / Mastercard, Apple Pay, Google Pay via monobank',
'Накладений платіж':'Cash on delivery','Оплата при отриманні на пошті':'Pay when you collect at the post office','Оплата в магазині':'Pay in store',
'Готівкою або карткою при отриманні':'Cash or card on pickup','Ваше замовлення':'Your order','Погоджуюсь з':'I agree to the',
'умовами оплати, доставки та повернення':'payment, delivery and return terms','Підтвердити замовлення':'Confirm order','Надсилаємо…':'Sending…',
'Після підтвердження менеджер зателефонує вам для уточнення деталей.':'After you confirm, our manager will call you to finalize the details.',
'Оплата карткою недоступна: у кошику є товари з ціною за запитом. Ми зателефонуємо й уточнимо ціну.':'Card payment is unavailable: your cart has items with price on request. We will call you to confirm the price.',
'Кошик порожній.':'Your cart is empty.','Перейти до каталогу →':'Go to catalog →','+ товари з ціною за запитом':'+ items with price on request',
'Дякуємо за замовлення!':'Thank you for your order!','Продовжити покупки':'Continue shopping','На головну':'Home page','Перевіряємо оплату…':'Checking payment…',
'Оплата пройшла успішно!':'Payment successful!','Оплата не пройшла':'Payment failed',
// сторінка «Оплата і доставка»
'Оплата, доставка та повернення':'Payment, delivery and returns','Доставка':'Delivery','Оплата':'Payment','Повернення та обмін':'Returns and exchanges','Продавець':'Seller',
'Карткою онлайн':'Card online','У магазині':'In store','Нова Пошта':'Nova Poshta',
'Разом:':'Total:','Карта':'Map','12 Вольт':'12 Volt','Магазин на вул. Гетьмана Мазепи, 27А':'Store at 27A Hetmana Mazepy St','Обране':'Favorites','Порівняння':'Compare','Подзвонити':'Call',
'вул. Гетьмана Мазепи, 27А, Івано-Франківськ, 76018':'27A Hetmana Mazepy St, Ivano-Frankivsk, 76018','© 12 Вольт, Івано-Франківськ. Ціни та наявність уточнюйте за телефоном.':'© 12 Volt, Ivano-Frankivsk. Please confirm prices and availability by phone.',
'12 Вольт, Івано-Франківськ. Ціни та наявність уточнюйте за телефоном.':'12 Volt, Ivano-Frankivsk. Please confirm prices and availability by phone.',
'Відгуки про товар':'Product reviews','Відгуки про магазин':'Store reviews','✍️ Залишити відгук':'✍️ Write a review','Ваше ім’я *':'Your name *',
'Телефон або email':'Phone or email','(не публікується)':'(not published)','Відгук *':'Review *','Надіслати відгук':'Submit review','Надсилаємо…':'Sending…',
'Про цей товар ще немає відгуків. Будьте першим!':'No reviews for this product yet. Be the first!','Відгуків на сайті ще немає — залиште перший!':'No reviews on the site yet — leave the first one!',
'✅ Дякуємо! Відгук з’явиться на сайті після перевірки.':'✅ Thank you! Your review will appear after moderation.','Вкажіть ім’я':'Please enter your name','Напишіть кілька слів у відгуку':'Please write a few words',
'Не вдалося надіслати. Спробуйте пізніше або напишіть нам у Viber.':'Could not send. Please try later or message us on Viber.',
'Що сподобалось у товарі, як працює, чи рекомендуєте?':'What did you like, how does it work, would you recommend it?','Як вас обслужили, що сподобалось у магазині?':'How was the service, what did you like about the store?',
// плитки, описи категорій
'Акція':'Sale','Новинка':'New',
};
const S={ // речення в описах (без назви товару)
'— автомобільна акустика.':'— car speakers.','— охоронний або допоміжний пристрій для автомобіля.':'— a car security or auxiliary device.',
'— пристрій для автомобільної аудіо- та мультимедіасистеми.':'— a device for the car audio and multimedia system.','— аксесуар для монтажу автозвуку.':'— an accessory for car audio installation.',
'— камера або монітор для автомобіля.':'— a car camera or monitor.','— комплектуючі для головного світла.':'— headlight components.',
'— рамка або перехідник для встановлення магнітоли.':'— a dash kit or adapter for head unit installation.','— автомобільний сабвуфер.':'— a car subwoofer.',
'— автомобільний підсилювач.':'— a car amplifier.','— автомобільний відеореєстратор.':'— a car dash cam.','— головка (динамік) для сабвуфера.':'— a subwoofer driver.',
'— парктронік (система допомоги при паркуванні).':'— a parking sensor system.','— матеріал для шумо- та віброізоляції.':'— sound and vibration deadening material.',
'— антирадар.':'— a radar detector.','— дзеркало заднього виду з відеореєстратором.':'— a rear-view mirror with a built-in dash cam.','— автомобільний навігатор.':'— a car GPS navigator.',
'Наявність і комплектацію уточнюйте в консультанта.':'Please check availability and package contents with our consultant.',
'Призначена для заміни штатних динаміків і покращення звучання в салоні.':'Designed to replace factory speakers and improve in-car sound.',
'Перед покупкою перевірте посадковий розмір під ваш автомобіль.':'Before buying, check the mounting size for your car.',
'Перед встановленням звірте сумісність із вашим автомобілем і способом підключення; монтаж краще довірити фахівцям.':'Before installing, check compatibility with your car and wiring; professional installation is recommended.',
'Підходить для заміни штатної магнітоли.':'Suitable for replacing the factory head unit.','Для встановлення можуть знадобитися рамка та роз’єм під ваш автомобіль.':'A dash kit and connector for your car may be needed for installation.',
'Використовується при встановленні та підключенні автозвуку.':'Used when installing and connecting car audio.','Допомагає при русі заднім ходом і паркуванні.':'Helps when reversing and parking.',
'Перед купівлею перевірте тип цоколя та сумісність із вашим автомобілем.':'Before buying, check the bulb base type and compatibility with your car.',
'Дозволяє акуратно й без переробок встановити магнітолу в штатне місце.':'Lets you install a head unit neatly in the factory slot without modifications.',
'Додає глибокі низькі частоти.':'Adds deep bass.','Для кращого результату підбирайте під потужність підсилювача та обсяг багажника.':'For best results, match it to your amplifier power and trunk space.',
'Забезпечує потужність для акустики або сабвуфера.':'Powers your speakers or subwoofer.','Підбирайте за кількістю каналів і потужністю підключених динаміків.':'Choose by the number of channels and the power of the connected speakers.',
'Записує дорожню обстановку, що допомагає в спірних ситуаціях на дорозі.':'Records the road, which helps in disputes on the road.',
'Головка підбирається під короб і підсилювач за потужністю та опором.':'The driver is matched to the enclosure and amplifier by power and impedance.',
'Попереджає звуковим сигналом про близькість перешкод під час паркування.':'Beeps to warn about nearby obstacles while parking.',
'Знижує шум і вібрації в салоні, покращує якість звуку.':'Reduces cabin noise and vibration and improves sound quality.',
'Попереджає водія про можливі засоби контролю швидкості.':'Warns the driver about possible speed enforcement.',
'Поєднує дзеркало заднього виду та відеореєстратор в одному корпусі.':'Combines a rear-view mirror and a dash cam in one housing.',
'Допомагає прокладати маршрути та орієнтуватися в дорозі.':'Helps plan routes and navigate on the road.',
'Автомобільна охоронна система.':'Car security system.','Одностороння сигналізація.':'One-way alarm.','Іммобілайзер.':'Immobilizer.',
'Охоронна система з Dialog Code.':'Security system with Dialog Code.','Обхідник.':'Immobilizer bypass module.','Реле блокування.':'Blocking relay.',
'Перетворювач рівня.':'Level converter.','FM антена.':'FM antenna.','Комплект ц.з.':'Central locking kit.','Плюсовий кабель.':'Power cable.',
'Фільтр живлення.':'Power filter.','Лінійний шумоподавлювач.':'Line noise filter.','Тримач запобіжника.':'Fuse holder.','Тримач без запобіжника.':'Fuse holder (without fuse).',
'Дистриб’ютор живлення.':'Power distribution block.','Антенний перехідник.':'Antenna adapter.','Євро-фішка.':'Euro connector.',
'Розгалужувач прикурювача.':'Cigarette lighter splitter.','Міжблочний кабель папка.':'Interconnect cable (male).','Міжблочний кабель мамка.':'Interconnect cable (female).',
'— у відділення або поштомат по всій Україні, зазвичай 1–3 дні.':'— to a branch or parcel locker anywhere in Ukraine, usually 1–3 days.','Вартість — за тарифами перевізника.':'Cost — according to the carrier’s rates.',
'— у ваше відділення, вартість за тарифами перевізника.':'— to your post office, cost according to the carrier’s rates.',
'— з магазину за адресою вул. Гетьмана Мазепи, 27А, Івано-Франківськ.':'— from our store at 27A Hetmana Mazepy St, Ivano-Frankivsk.',
'— Visa, Mastercard, Apple Pay, Google Pay.':'— Visa, Mastercard, Apple Pay, Google Pay.','Платіж проходить на захищеній сторінці monobank, дані картки не передаються магазину.':'Payment is made on a secure monobank page; card details are not shared with the store.',
'— оплата при отриманні у відділенні (перевізник бере комісію за переказ).':'— pay when you collect at the post office (the carrier charges a transfer fee).',
'— готівкою або карткою при самовивозі.':'— cash or card on pickup.',
'Повернення й обмін товару належної якості — протягом 14 днів відповідно до Закону України «Про захист прав споживачів», якщо товар не був у використанні та збережено його товарний вигляд і упаковку.':'Goods of proper quality can be returned or exchanged within 14 days under the Law of Ukraine “On Consumer Rights Protection”, provided they were not used and their appearance and packaging are preserved.',
'Гарантійні випадки — за гарантійними умовами виробника.':'Warranty cases follow the manufacturer’s warranty terms.',
'Кошти за оплачений онлайн товар повертаються на ту саму картку.':'Refunds for goods paid online are made to the same card.',
'Телефон: +380 50 710 88 42.':'Phone: +380 50 710 88 42.',
'Повні характеристики, комплектацію та наявність уточнюйте в консультанта за телефоном або у Viber.':'Please ask our consultant by phone or Viber for full specifications, package contents and availability.',
};
// частини значень: одиниці та слова
const U=[[/(\d)\s*Вт(?![А-Яа-яіїєґ])/g,'$1 W'],[/(\d)\s*лм(?![А-Яа-яіїєґ])/g,'$1 lm'],[/(\d)\s*мм(?![А-Яа-яіїєґ])/g,'$1 mm'],[/(\d)\s*см(?![А-Яа-яіїєґ])/g,'$1 cm'],[/(\d)\s*м(?![А-Яа-яіїєґ])/g,'$1 m'],[/(\d)\s*ГБ(?![А-Яа-яіїєґ])/g,'$1 GB'],[/(\d)\s*МБ(?![А-Яа-яіїєґ])/g,'$1 MB'],
  [/ОЗП/g,'RAM'],[/(\d+) відгук(ів|и)? у Google →/,'$1 Google reviews →'],[/^1 відгук$/,'1 review'],[/^(\d+) відгук(ів|и)?$/,'$1 reviews'],[/^Блок/,'Control unit'],[/^Лампа/,'Bulb'],[/^Комплект/,'Kit'],[/^Переходник/,'Adapter'],[/^Реле/,'Relay'],[/^Монитор/,'Monitor'],[/биксенон/,'bi-xenon'],[/простая/,'standard'],[/(\d)\s*шт\./g,'$1 pcs'],[/ціна за запитом/g,'price on request'],[/\+ товари без ціни/g,'+ items without price'],[/овальна/g,'oval'],[/до (\d)/g,'up to $1'],[/(\d)-канальний/g,'$1-channel'],[/(\d)-канальна/g,'$1-channel'],[/метр(а|ів)?(?![А-Яа-яіїєґ])/g,'m'],
  [/(\d[\d\s]*)\s*грн/g,'$1 UAH'],[/^від /,'from '],[/(\d+) товар(ів|и|а)?$/,'$1 products'],[/корпус-«кубик»/g,'cube enclosure'],[/корпус-труба/g,'tube enclosure'],
  [/корпус-трапеція/g,'trapezoid enclosure'],[/активний — зі вбудованим підсилювачем/g,'active — with built-in amplifier'],[/Лінійка/g,'RCA cable'],[/Комплект для/g,'Wiring kit for'],
  [/підсилювача/g,'amplifier'],[/Розгалужувач/g,'Splitter'],[/провода/g,'wire'],[/На (\d) USB/g,'For $1 USB'],[/на (\d)/g,'for $1'],[/бухта/g,'roll'],[/Акустичний кабель/g,'Speaker cable'],[/клеми/g,'terminals'],[/Термінал для сабвуфера/g,'Subwoofer terminal'],[/під кутом/g,'angled']];
const unit=s=>U.reduce((a,[r,b])=>a.replace(r,b),s);
const cyr=/[А-Яа-яІіЇїЄєҐґ]/;

function sentence(s){
  if(S[s])return S[s];
  const m=s.match(/^(.*?)(— .*)$/);if(m&&S[m[2]])return m[1]+S[m[2]];
  const p=s.match(/^Основні параметри — (.*)\.$/);
  if(p)return 'Key specs — '+p[1].split(/;\s*/).map(kv=>{const i=kv.indexOf(':');if(i<0)return unit(kv);const k=kv.slice(0,i).trim(),v=kv.slice(i+1).trim();
    const K=W[k]||W[k[0].toUpperCase()+k.slice(1)]||k;return (/^.[A-Z]/.test(K)?K:K.charAt(0).toLowerCase()+K.slice(1))+': '+(W[v]||unit(v))}).join('; ')+'.';
  return unit(s);
}
// головна функція: повертає англійський текст або null
const core=function(t){
  if(W[t])return W[t];if(S[t])return S[t];
  let m;
  if(m=t.match(/^Разом: (.*)$/))return 'Total: '+unit(m[1]);
  if(m=t.match(/^([^:]{2,40}): (.+)$/))if(W[m[1]])return W[m[1]]+': '+(W[m[2]]||unit(m[2]));
  if(m=t.match(/^(.*) Товарів у розділі: (\d+)\. Наявність і ціни уточнюйте в консультанта\.$/))return (core(m[1])||m[1])+` Products in this section: ${m[2]}. Please check availability and prices with our consultant.`;
  if(m=t.match(/^Ми отримали ваше замовлення і скоро зателефонуємо\.(.*)$/))return 'We have received your order and will call you soon.'+(m[1]?m[1].replace('Номер замовлення:','Order number:'):'');
  if(m=t.match(/^Номер замовлення:\s*$/))return 'Order number: ';
  if(/[.!?]\s/.test(t)||/[.!?]$/.test(t)){const parts=t.split(/(?<=[.!?])\s+(?=[A-ZА-ЯІЇЄҐ«"“0-9])/);const out=parts.map(sentence).join(' ');return out!==t?out:null}
  if(cyr.test(t)){const u=unit(t);return u!==t?u:null}
  return null;
};
// відокремлюємо емодзі / стрілки / крапки на краях і перекладаємо середину
window.trEN=function(t){
  const r=core(t);if(r)return r;
  const m=t.match(/^([^A-Za-zА-Яа-яІіЇїЄєҐґ0-9«]*)(.*?)([\s·]*)$/);
  if(m&&(m[1]||m[3])&&m[2]){const c=core(m[2]);if(c)return m[1]+c+m[3]}
  return null;
};
})();
