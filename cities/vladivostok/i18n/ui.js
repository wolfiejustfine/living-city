import {preference} from './language.js';
import {englishName} from './places.js';
export const en=()=>document.documentElement.lang==='en';
export const tr=(ru,eng)=>en()?eng:ru;
export const place=n=>en()?englishName(n):n;
export const words={
world:['Часть Living World','Part of Living World'],built:['На основе Living Boston','Built on Living Boston'],source:['Исходный код','Source code'],
autoplay:['Автопоказ','Play tour'],replay:['Сначала','Replay'],
motion:['Движение','Motion'],sim:['Симуляция','Simulation'],follow:['Следовать за объектом','Follow a subject'],
hint:['Выбери маршрут. Чтобы отпустить камеру, перетащи карту.','Choose a route. Drag the map to release the camera.'],
pause:['Пауза','Pause'],play:['Пуск','Play'],unfollow:['Выйти из слежения','Stop following'],
boats:['Суда','Vessels'],cars:['Машины','Cars'],trains:['Поезда','Trains'],walkers:['Пешеходы','Walkers'],bikes:['Велосипеды','Bikes'],
ride_ferry:['Паром в Золотом Роге','Golden Horn ferry'],ride_container:['Контейнеровоз под Русским мостом','Cargo ship at Russky Bridge'],
ride_golden:['На машине по Золотому мосту','Drive across Golden Bridge'],ride_russky:['На машине по Русскому мосту','Drive across Russky Bridge'],
ride_station:['Поезд у вокзала','Train at the station'],ride_quay:['Набережная Цесаревича','Tsesarevich Embankment'],ride_island:['На велосипеде по Русскому','Cycling on Russky Island'],
light:['Освещение и погода','Light and weather'],now:['Сейчас','Now'],day:['День','Day'],sunset:['Закат','Sunset'],night:['Ночь','Night'],fog:['Туман','Fog'],
clear:['Ясно','Clear'],cloudy:['Облачно','Cloudy'],overcast:['Пасмурно','Overcast'],snow:['Снег','Snow'],rain:['Дождь','Rain'],storm:['Гроза','Storm'],drizzle:['Морось','Drizzle'],unknown:['Нет описания','No description'],
noWeather:['Нет данных о погоде','Weather unavailable'],loadingWeather:['Загрузка погоды…','Loading weather…'],preset:['Ручной режим','Preset'],weatherDetails:['О времени и погоде','Time and weather details'],
forecast:['«Сейчас» использует часы устройства и часовой пояс Владивостока (UTC+10). Погода рассчитана для одной точки в районе центра. Карта запрашивает её раз в 10 минут и скрывает сведения старше 45 минут.','Now uses the device clock in Vladivostok time (UTC+10). Weather is modelled at a single point near the city centre, refreshed every 10 minutes and removed after 45 minutes.'],
fallbackInfo:['Местное время и положение солнца актуальны. Пока свежей модели погоды нет, облачность и ветер заданы условно.','Local time and sun position are current. Cloud cover and wind use defaults while weather data is unavailable.'],
presetInfo:['Ручные режимы показывают летнее освещение. Часы относятся к выбранной сцене. Погода задана вручную.','Presets depict summer light. The clock shows the time in the selected scene. Weather is illustrative.'],
title:['Живой Владивосток','Living Vladivostok'],canvas:['Трёхмерная карта Владивостока','3D map of Vladivostok'],
language:['Язык','Language'],north:['Север сверху','Face north'],plus:['Приблизить','Zoom in'],minus:['Отдалить','Zoom out'],home:['Начальный вид','Opening view'],labels:['Подписи на карте','Map labels'],
places:['Места','Places'],tour:['Экскурсия','Tour'],about:['О карте','About'],close:['Закрыть','Close'],stop:['Остановка','Tour stop'],find:['Улица или место','Street or place'],
osm:['© Участники OpenStreetMap','© OpenStreetMap contributors'],back:['Назад','Back'],next:['Далее →','Next →'],end:['Завершить','Finish'],
controls:['Перетаскивай карту левой кнопкой, поворачивай и наклоняй правой. Колесо меняет масштаб. На телефоне используй два пальца. Нажми на здание, чтобы узнать его высоту в модели.','Drag to pan, right-drag to rotate and tilt, and scroll to zoom. On touchscreens, use two fingers. Select a building to see its height in the model.'],
architecture:['Архитектура','Architecture'],approx:['Условная 3D-модель','Approximate 3D model'],scope:['Карта охватывает центр, полуостров и север острова Русский. За границей участка рельеф обрывается. Подсветка и отражения смоделированы. Движение людей и транспорта смоделировано. Данные GPS и AIS не подключены.','The map covers the city centre, the peninsula and northern Russky Island. Terrain ends at the edge of this area. Lighting and reflections are illustrative. Traffic and people are simulated. No live GPS or AIS feeds are connected.'],
accuracy:['Берега, улицы и контуры зданий взяты из OpenStreetMap. Если высота неизвестна, она оценена по этажности или типу здания. Мосты, вокзалы, театр, арка и С-56 стилизованы. Их высота и детали фасадов приблизительны. Карта не предназначена для навигации.','Shorelines, streets and building footprints come from OpenStreetMap. Missing heights are estimated from floor counts or building type. Bridges, stations, the theatre, arch and S-56 are stylised. Heights and façade details are approximate. For exploration only.'],
author:['Алан Кодзаев','Alan Kodzaev'],licenses:['Лицензии на код','Software licences'],terrain:['Загружаем рельеф…','Loading terrain…'],blocks:['Собираем кварталы…','Building the city…'],error:['Не удалось открыть карту. Проверь файл и поддержку WebGL 2.','Could not open the map. Check the file and WebGL 2 support.'],lost:['Браузер освободил видеопамять. Закрой лишние вкладки и обнови страницу.','Graphics memory was released. Close unused tabs and reload.'],slow:['Загрузка занимает больше времени, чем обычно…','Loading is taking longer than usual…'],retry:['Повторить','Try again'],city:['Владивосток','Vladivostok'],empty:['Ничего не найдено. Попробуй часть названия.','No matches. Try part of the name.'],building:['Здание','Building'],unnamed:['Здание без названия','Unnamed building'],view:['Вид на город','City view'],route:['От вокзала к острову','From the station to the island']
};
export const t=k=>tr(...words[k]);
export function localize(){
 document.title=t('title')+' · Living City';
 for(const el of document.querySelectorAll('[data-i]'))el.textContent=t(el.dataset.i);
 for(const el of document.querySelectorAll('[data-label]')){
   el.title=t(el.dataset.label);el.setAttribute('aria-label',el.title);
 }
 document.querySelector('input').placeholder=t('find');
 for(const lang of ['ru','en'])document.getElementById(lang).setAttribute('aria-pressed',String(document.documentElement.lang===lang));
}
export function language(lang){
 document.documentElement.lang=lang;
 try{localStorage.setItem(preference,lang)}catch{}
 localize();
}
