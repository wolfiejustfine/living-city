import {preference} from './language.js';
import {englishName} from './places.js';
export const en=()=>document.documentElement.lang==='en';
export const tr=(ru,eng)=>en()?eng:ru;
export const place=n=>en()?englishName(n):n;
export const words={
tour:['Экскурсия','Tour'],endTour:['Завершить','End tour'],stops:['Остановки','Stops'],
backStop:['Предыдущая остановка','Previous stop'],nextStop:['Следующая остановка','Next stop'],
autoplay:['Автопоказ','Play tour'],replay:['Сначала','Replay'],resumeTour:['Продолжить','Resume'],
tourHelp:['Экскурсия ведёт от Рыбной деревни к порту. Для паузы перетащи карту. Нажми «Продолжить», чтобы вернуться к остановке. Стрелки переключают виды, Esc завершает экскурсию.','The tour runs from the Fishing Village to the port. Drag to pause, then choose Resume to return to the stop. Use the arrow keys to navigate or Esc to exit.'],
illumination:['Освещение и погода','Light and weather'],now:['Сейчас','Now'],day:['День','Day'],sunset:['Закат','Sunset'],night:['Ночь','Night'],fog:['Туман','Fog'],
clear:['Ясно','Clear'],cloudy:['Облачно','Cloudy'],overcast:['Пасмурно','Overcast'],snow:['Снег','Snow'],rain:['Дождь','Rain'],storm:['Гроза','Storm'],drizzle:['Морось','Drizzle'],unknown:['Нет описания','No description'],
noWeather:['Нет данных о погоде','Weather unavailable'],loadingWeather:['Загрузка погоды…','Loading weather…'],preset:['Летняя сцена','Summer scene'],weatherDetails:['О времени и погоде','Time and weather details'],
forecast:['«Сейчас» использует часы устройства и часовой пояс Калининграда (UTC+2). Погода рассчитана для одной точки в районе центра. Карта запрашивает её раз в 10 минут и скрывает сведения старше 45 минут.','Now uses the device clock in Kaliningrad time (UTC+2). Weather is modelled at a single point near the city centre, refreshed every 10 minutes and removed after 45 minutes.'],
fallbackInfo:['Местное время и положение солнца актуальны. Пока свежей модели погоды нет, облачность и ветер заданы условно.','Local time and sun position are current. Cloud cover and wind use defaults while weather data is unavailable.'],
presetInfo:['Режимы «День», «Закат» и «Ночь» показывают 12 июля. Часы относятся к выбранной сцене. Погода условная.','Presets depict light on 12 July. The clock shows the time in the selected scene. Weather is illustrative.'],

world:['Часть проекта Living World','Part of Living World'],built:['На основе Living Boston','Built on Living Boston'],source:['Репозиторий проекта','Project repository'],

motion:['Движение','Motion'],sim:['Симуляция','Simulation'],follow:['Следовать за объектом','Follow a subject'],
hint:['Выбери маршрут. Чтобы отпустить камеру, перетащи карту.','Choose a route. Drag the map to release the camera.'],
pause:['Пауза','Pause'],play:['Пуск','Play'],unfollow:['Выйти из слежения','Stop following'],
boats:['Суда','Vessels'],cars:['Машины','Cars'],trains:['Поезда','Trains'],walkers:['Пешеходы','Walkers'],bikes:['Велосипеды','Bikes'],
resumeMotion:['Запустить движение','Start motion'],pauseMotion:['Приостановить движение','Pause motion'],
ride_launch:['Вокруг острова Канта','Around Kant Island'],ride_harbour:['Катер в порту','Harbour boat'],
ride_island:['Аллея на острове','Island path'],ride_quay:['Рыбная деревня','Fishing Village'],
ride_bike:['Велодорожка','Cycle path'],ride_avenue:['Эстакадный мост','Trestle Bridge'],ride_station:['К Южному вокзалу','Towards South Station'],
river:['Преголя','River'],island:['Остров Канта','Kant Island'],port:['Порт','Port'],all:['Все места','All places'],
title:['Живой Калининград','Living Kaliningrad'],canvas:['Трёхмерная карта Калининграда','3D map of Kaliningrad'],
language:['Язык','Language'],north:['Север сверху','Face north'],plus:['Приблизить','Zoom in'],minus:['Отдалить','Zoom out'],home:['Начальный вид','Opening view'],labels:['Подписи на карте','Map labels'],
places:['Места','Places'],about:['О карте','About'],close:['Закрыть','Close'],find:['Улица или место','Street or place'],
osm:['© Участники OpenStreetMap','© OpenStreetMap contributors'],
controls:['Перетаскивай карту левой кнопкой, поворачивай и наклоняй правой. Колесо меняет масштаб. На телефоне используй два пальца. Нажми на здание, чтобы узнать его высоту в модели.','Drag to pan, right-drag to rotate and tilt, and scroll to zoom. On touchscreens, use two fingers. Select a building to see its height in the model.'],

scope:['Карта охватывает 14 × 14 км вокруг центра Калининграда. Освещение собора, мостов и порта смоделировано. Движение людей и транспорта смоделировано без GPS, AIS и расписаний.','The map covers 14 × 14 km around central Kaliningrad. Lighting at the cathedral, bridges and port is illustrative. Pedestrians and traffic are simulated without GPS, AIS or timetable feeds.'],
accuracy:['Берега, улицы, пути и контуры зданий взяты из OpenStreetMap. Рельеф сглажен. Высоты, фасады, силуэт собора, пролёты мостов и портовые краны показаны приближённо. Карта не предназначена для навигации.','Banks, streets, railways and building footprints come from OpenStreetMap. Terrain is smoothed. Heights, façades, the cathedral, bridge spans and cranes are approximate. For exploration only.'],
author:['Алан Кодзаев','Alan Kodzaev'],licenses:['Лицензии на код','Software licences'],terrain:['Загружаем рельеф…','Loading terrain…'],blocks:['Собираем кварталы…','Building the city…'],error:['Не удалось открыть карту. Проверь файл и поддержку WebGL 2.','Could not open the map. Check the file and WebGL 2 support.'],lost:['Браузер освободил видеопамять. Закрой лишние вкладки и обнови страницу.','Graphics memory was released. Close unused tabs and reload.'],slow:['Загрузка занимает больше времени, чем обычно…','Loading is taking longer than usual…'],retry:['Повторить','Try again'],city:['Калининград','Kaliningrad'],empty:['Ничего не найдено. Попробуй часть названия.','No matches. Try part of the name.'],building:['Здание','Building'],unnamed:['Здание без названия','Unnamed building'],view:['Вид на город','City view']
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
