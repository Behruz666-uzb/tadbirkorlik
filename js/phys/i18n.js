/* =========================================================
   Fizika sahifasi: interfeys matnlari (kalit — o‘zbekcha, qiymat — ruscha)
   Til iqtisod sahifasi bilan umumiy: localStorage "tb-lang"
   ========================================================= */
(function(){
"use strict";
var lang="uz";try{lang=localStorage.getItem("tb-lang")||"uz"}catch(e){}
var qm=/[?&]lang=(uz|ru)/.exec(location.search);if(qm)lang=qm[1];
if(lang!=="ru")lang="uz";
var RU={
"Internetsiz ishlash":"Работа без интернета","Darslikni kompyuterga bir marta yuklab oling — keyin 8, 9, 10-sinf fizika mavzulari, simulyatorlar, multfilmlar va testlar internetsiz ham ochiladi.":"Скачайте учебник на компьютер один раз — после этого темы физики 8, 9, 10 классов, симуляторы, мультфильмы и тесты будут открываться без интернета.","Tekshirilmoqda…":"Проверка…","Yuklab olish":"Скачать","Videolar internetsiz ko‘rinmaydi (ular YouTube’da).":"Видео без интернета не показываются (они на YouTube).","Brauzer tarixini tozalashda «Sayt ma’lumotlari»ni o‘chirmang.":"При очистке истории браузера не удаляйте «Данные сайтов».","Internet chiqqanda yangilanishlar o‘zi yuklanadi.":"При появлении интернета обновления загрузятся сами.","Bu brauzerda oflayn rejim ishlamaydi. Chrome yoki Edge’dan foydalaning.":"В этом браузере офлайн-режим не работает. Используйте Chrome или Edge.","Tayyor — internetsiz ishlaydi":"Готово — работает без интернета","fayl":"файлов","Qayta tekshirish":"Проверить снова","Internet yo‘q. ":"Нет интернета. ","Saqlangan":"Сохранено","Yuklanmoqda…":"Загрузка…","Yuklanmoqda":"Загрузка","Ba’zi fayllar yuklanmadi":"Некоторые файлы не загрузились","Internetni tekshirib, qayta bosing.":"Проверьте интернет и нажмите снова.","Xatolik. Sahifani yangilab, qayta urinib ko‘ring.":"Ошибка. Обновите страницу и попробуйте снова.","Videoni ko‘rish uchun internet kerak":"Для просмотра видео нужен интернет","Darsning qolgan qismlari internetsiz ham ishlaydi.":"Остальные разделы урока работают без интернета.","Internet yo‘q — oflayn rejimda ishlayapti":"Нет интернета — работает офлайн-режим","Internetga ulaning":"Подключитесь к интернету","Birinchi marta kirish uchun internet kerak. Keyin darslik internetsiz ham ochiladi.":"Для первого входа нужен интернет. Потом учебник откроется и без интернета.","Qayta urinish":"Повторить","Yangilanish o‘rnatildi":"Обновление установлено",
"Fizika":"Физика","Interaktiv darslik":"Интерактивный учебник","mavzu":"тем","Bob":"Глава","Mavzu":"Тема","tez kunda":"скоро",
"Mavzu qidirish…":"Поиск темы…","Yangi mavzu":"Новая тема","Masalalar yechish":"Решение задач","Laboratoriya":"Лабораторная","Amaliy mashg‘ulot":"Практическое занятие",
"Kutubxona":"Библиотека","Daftarga yozing":"Запишите в тетрадь","Asosiy qoidalarni daftarga yozib oling":"Запишите основные правила в тетрадь","Asosiy formulalar":"Основные формулы","Ta’rif":"Определение","Qonun":"Закон","Eslab qoling":"Запомните","EYK":"ЭДС","Tartibga sol":"Расставь по порядку","Rost yoki yolg‘on":"Правда или ложь","Formulani yig‘":"Собери формулу","qisqa tutashuv":"короткое замыкание","Fanlar":"Предметы","Fan tanlang":"Выберите предмет","Iqtisodiyot":"Экономика",
"Kirish":"Введение","Nazariya":"Теория","Simulyator":"Симулятор","Multfilm":"Мультфильм","Video dars":"Видеоурок","Masalalar":"Задачи","O‘yinlar":"Игры","Yakuniy test":"Итоговый тест","Laboratoriya ishi":"Лабораторная работа",
"Bu darsda":"На этом уроке","Savol":"Вопрос","Javobni ko‘rish":"Показать ответ","Javob":"Ответ","Keyingi":"Далее","Oldingi":"Назад","Boshlash":"Начать","Qayta":"Заново","Yopish":"Закрыть","Menyu":"Меню","Konspekt":"Конспект","Konspekt: daftarga yozing":"Конспект: запишите в тетрадь","Oldingi mavzu":"Предыдущая тема","Keyingi mavzu":"Следующая тема","qism":"часть","Asboblar":"Инструменты","Barcha mavzular":"Все темы",
"Berilgan":"Дано","Topish kerak":"Найти","Formula":"Формула","Yechish":"Решение","Keyingi qadam":"Следующий шаг","Hammasini ochish":"Показать всё","Yangi variant":"Новый вариант","Asl masala":"Исходная задача","Yechimni yashirish":"Скрыть решение",
"Taymer":"Таймер","Kim javob beradi?":"Кто отвечает?","Jamoalar":"Команды","Ovoz":"Звук","To‘liq ekran":"Полный экран","Til":"Язык","Rang":"Тема","Chiqish":"Выход",
"Sinf ro‘yxati":"Список класса","Har qatorga bitta ism":"По одному имени в строке","Saqlash":"Сохранить","Tanlash":"Выбрать","Ro‘yxat bo‘sh — raqam tanlanadi":"Список пуст — выбирается номер","O‘quvchilar soni":"Учеников",
"Start":"Старт","Pauza":"Пауза","Vaqt tugadi!":"Время вышло!",
"1-jamoa":"Команда 1","2-jamoa":"Команда 2","Nolga":"Сбросить","Jamoa rejimi":"Командный режим","navbat":"ход",
"To‘g‘ri!":"Верно!","Noto‘g‘ri":"Неверно","To‘g‘ri javob":"Правильный ответ","Natija":"Результат","Barakalla!":"Молодцы!","Yaxshi natija!":"Хороший результат!","Yana mashq qilamiz!":"Потренируемся ещё!",
"Xatolar ustida ishlash":"Работа над ошибками","Hammasi to‘g‘ri!":"Всё верно!","Testni qayta boshlash":"Пройти тест заново","savol":"вопросов","to‘g‘ri":"верно",
"Sizning javobingiz":"Ваш ответ","Izoh":"Пояснение",
"Video hali qo‘shilmagan":"Видео пока не добавлено","Administrator admin panelda havola qo‘sha oladi.":"Администратор может добавить ссылку в панели администратора.","YouTube’da ochish":"Открыть на YouTube",
"Bu mavzu tayyorlanmoqda":"Эта тема готовится","Tez orada shu yerda simulyator, masalalar va o‘yinlar paydo bo‘ladi.":"Скоро здесь появятся симулятор, задачи и игры.",
"Mavzuni yuklab bo‘lmadi":"Не удалось загрузить тему","Internetni tekshirib, qayta urining.":"Проверьте интернет и попробуйте снова.",
"Juftini top":"Найди пару","Saralash":"Сортировка","Oshadimi, kamayadimi?":"Увеличится или уменьшится?","Taxmin qil":"Оцени на глаз","Natijaviy kuchni top":"Найди равнодействующую",
"Oshadi":"Увеличится","Kamayadi":"Уменьшится","O‘zgarmaydi":"Не изменится","Yurishlar":"Ходов","Topildi":"Найдено","Ochko":"Очки","Raund":"Раунд","Taxminingiz":"Ваша оценка","Tekshirish":"Проверить","Haqiqiy qiymat":"Точное значение","Juda yaqin!":"Очень близко!","Yaqin":"Близко","Uzoq":"Далеко",
"Sudrab qo‘ying yoki kartani bosib, so‘ng qutini tanlang":"Перетащите или нажмите на карточку, затем на корзину",
"Musiqa":"Музыка","Ijro":"Играть","Ovozsiz":"Без звука",
"Muvozanat":"Равновесие","Natijaviy kuch":"Равнодействующая","Burchak":"Угол","kuch":"сила","Kuch qo‘shish":"Добавить силу","Kuchni olib tashlash":"Убрать силу","Parallelogramm":"Параллелограмм","Strelka uchini suring":"Тяните за концы стрелок",
"Bir yo‘nalishda":"В одном направлении","Qarama-qarshi":"Противоположно","Tik (90°)":"Перпендикулярно (90°)","Namuna masala":"Пример задачи","Uch kuch":"Три силы",
"Arqon tortish":"Перетягивание каната","Chap jamoa":"Левая команда","O‘ng jamoa":"Правая команда","O‘g‘il bola":"Мальчик","Qiz bola":"Девочка","Tortish":"Тянуть!","Durang":"Ничья","yutdi":"побеждает","O‘rin almashtirish":"Поменять местами",
"Matematik mayatnik":"Математический маятник","Prujinali mayatnik":"Пружинный маятник","Uzunlik":"Длина","Massa":"Масса","Bikrlik":"Жёсткость","Amplituda":"Амплитуда","Sayyora":"Планета","Yer":"Земля","Oy":"Луна","Mars":"Марс","Yupiter":"Юпитер",
"Davr":"Период","Chastota":"Частота","Siklik chastota":"Циклическая частота","Tebranishlar soni":"Число колебаний","Vaqt":"Время","Sekundomer":"Секундомер","Ikkinchi mayatnik":"Второй маятник","O‘lchash":"Измерить","To‘xtatish":"Стоп","Siljish grafigi":"График смещения",
"Kalit":"Ключ","Yoqish":"Замкнуть","O‘chirish":"Разомкнуть","Qisqa tutashuv":"Короткое замыкание","Tashqi qarshilik":"Внешнее сопротивление","Ichki qarshilik":"Внутреннее сопротивление","Tok kuchi":"Сила тока","Kuchlanish":"Напряжение","Quvvat":"Мощность","Lampochka":"Лампа","Ampermetr":"Амперметр","Voltmetr":"Вольтметр","Manba":"Источник","Kuchlanishlar yig‘indisi":"Сумма напряжений","Diqqat! Qisqa tutashuv — tok juda katta!":"Внимание! Короткое замыкание — ток очень большой!","Zanjir ochiq — tok yo‘q":"Цепь разомкнута — тока нет","Volt-amper grafik":"Вольт-амперный график","tashqi":"внешн.","ichki":"внутр.",
"Offlayn rejim tayyor":"Офлайн-режим готов","Internet yo‘q — saqlangan nusxa ko‘rsatilmoqda":"Нет интернета — показана сохранённая копия"
};
function tr(s){return lang==="ru"&&RU[s]?RU[s]:s}
window.PL={lang:lang,ru:lang==="ru",tr:tr,
 L:function(o){return o?(lang==="ru"?o.ru:o.uz)||o.uz||"":""},
 setLang:function(l){try{localStorage.setItem("tb-lang",l)}catch(e){}location.reload()}};
document.documentElement.lang=lang;
})();
