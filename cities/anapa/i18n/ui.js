import {preference} from './language.js';
import {englishName} from './places.js';
export const en=()=>document.documentElement.lang==='en';
export const tr=(ru,eng)=>en()?eng:ru;
export const place=n=>en()?englishName(n):n;
export const words={
tour:['Экскурсия','Tour'],endTour:['Завершить','End tour'],stops:['Остановки','Stops'],
backStop:['Предыдущая остановка','Previous stop'],nextStop:['Следующая остановка','Next stop'],
autoplay:['Автопоказ','Play tour'],replay:['Сначала','Replay'],resumeTour:['Продолжить','Resume'],
tourHelp:['Экскурсия ведёт от маяка к бухте. Для паузы перетащи карту. Нажми «Продолжить», чтобы вернуться к остановке. Стрелки переключают виды, Esc завершает экскурсию.','The tour runs from the lighthouse to the bay. Drag to pause, then choose Resume to return to the stop. Use the arrow keys to navigate or Esc to exit.'],
allPlaces:['Все','All'],architecture:['Архитектура','Architecture'],approx:['Модель приближённая','Approximate model'],
motion:['Движение','Motion'],sim:['Симуляция','Simulation'],follow:['Следовать за объектом','Follow a subject'],
hint:['Выбери маршрут. Чтобы отпустить камеру, перетащи карту.','Choose a route. Drag the map to release the camera.'],
pause:['Пауза','Pause'],play:['Пуск','Play'],unfollow:['Выйти из слежения','Stop following'],
boats:['Суда','Vessels'],cars:['Машины','Cars'],trains:['Поезда','Trains'],walkers:['Пешеходы','Walkers'],bikes:['Велосипеды','Bikes'],
resumeMotion:['Запустить движение','Start motion'],pauseMotion:['Приостановить движение','Pause motion'],
ride_launch:['Теплоход в бухте','Boat in Anapa Bay'],ride_sail:['Яхта у Высокого берега','Sailboat off the cliffs'],
ride_station:['Поезд у вокзала','Train at Anapa station'],ride_quay:['Пешком по набережной','Walk along the waterfront'],
ride_cape:['Прогулка у маяка','Walk by the lighthouse'],ride_bike:['Велодорожка у проспекта','Pionersky cycleway'],
ride_avenue:['На машине через Анапку','Drive across the Anapka'],

illumination:['Освещение и погода','Light and weather'],now:['Сейчас','Now'],day:['День','Day'],sunset:['Закат','Sunset'],night:['Ночь','Night'],fog:['Туман','Fog'],
clear:['Ясно','Clear'],cloudy:['Облачно','Cloudy'],overcast:['Пасмурно','Overcast'],snow:['Снег','Snow'],rain:['Дождь','Rain'],storm:['Гроза','Storm'],drizzle:['Морось','Drizzle'],unknown:['Нет описания','No description'],
noWeather:['Нет данных о погоде','Weather unavailable'],loadingWeather:['Загрузка погоды…','Loading weather…'],preset:['Летняя сцена','Summer scene'],weatherDetails:['О времени и погоде','Time and weather details'],
forecast:['«Сейчас» использует часы устройства и часовой пояс Анапы (UTC+3). Погода рассчитана для одной точки в районе центра. Карта запрашивает её раз в 10 минут и скрывает сведения старше 45 минут.','Now uses the device clock in Anapa time (UTC+3). Weather is modelled at a single point near the city centre, refreshed every 10 minutes and removed after 45 minutes.'],
fallbackInfo:['Местное время и положение солнца актуальны. Пока свежей модели погоды нет, облачность и ветер заданы условно.','Local time and sun position are current. Cloud cover and wind use defaults while weather data is unavailable.'],
presetInfo:['Режимы «День», «Закат» и «Ночь» показывают 12 июля. Часы относятся к выбранной сцене. Погода условная.','Presets depict light on 12 July. The clock shows the time in the selected scene. Weather is illustrative.'],

horizon:['К морю','Sea view'],goSea:['Посмотреть на море от маяка','Look out to sea from the lighthouse'],

world:['Часть проекта Living World','Part of Living World'],built:['На основе Living Boston','Built on Living Boston'],source:['Репозиторий проекта','Project repository'],

bay:['Бухта','Bay'],light:['Маяк','Lighthouse'],river:['Анапка','Anapka'],all:['Все места','All places'],
title:['Живая Анапа','Living Anapa'],canvas:['Трёхмерная карта Анапы','3D map of Anapa'],
language:['Язык','Language'],north:['Север сверху','Face north'],plus:['Приблизить','Zoom in'],minus:['Отдалить','Zoom out'],home:['Начальный вид','Opening view'],labels:['Подписи на карте','Map labels'],
places:['Места','Places'],about:['О карте','About'],close:['Закрыть','Close'],find:['Улица или место','Street or place'],
osm:['© Участники OpenStreetMap','© OpenStreetMap contributors'],
controls:['Перетаскивай карту левой кнопкой, поворачивай и наклоняй правой. Колесо меняет масштаб. На телефоне используй два пальца. Нажми на здание, чтобы узнать его высоту в модели.','Drag to pan, right-drag to rotate and tilt, and scroll to zoom. On touchscreens, use two fingers. Select a building to see its height in the model.'],

scope:['Карта охватывает побережье от Супсеха до Витязево и станицу Анапскую. Огни города, маяк и отражения смоделированы. Движение людей и транспорта смоделировано с учётом времени и сезона. Позиции условные.','The map covers the coast from Supsekh to Vityazevo and extends inland to Anapskaya. City lights, the beacon and reflections are simulated. People and vehicles are simulated according to time and season. Positions are illustrative.'],
accuracy:['Берег, улицы и контуры зданий взяты из OpenStreetMap. Рельеф сглажен. Если высота неизвестна, она оценена по типу здания или числу этажей. Фасады, маяк и часть деревьев смоделированы приближённо. Карта не предназначена для навигации.','Coastline, roads and building footprints come from OpenStreetMap. The terrain is smoothed. Missing heights are estimated from building type or floor count. Façades, the lighthouse and some trees are illustrative. For exploration only.'],
author:['Алан Кодзаев','Alan Kodzaev'],licenses:['Лицензии на код','Software licences'],terrain:['Загружаем рельеф…','Loading terrain…'],blocks:['Собираем кварталы…','Building the city…'],error:['Не удалось открыть карту. Проверь файл и поддержку WebGL 2.','Could not open the map. Check the file and WebGL 2 support.'],lost:['Браузер освободил видеопамять. Закрой лишние вкладки и обнови страницу.','Graphics memory was released. Close unused tabs and reload.'],slow:['Загрузка занимает больше времени, чем обычно…','Loading is taking longer than usual…'],retry:['Повторить','Try again'],city:['Анапа','Anapa'],empty:['Ничего не найдено. Попробуй часть названия.','No matches. Try part of the name.'],building:['Здание','Building'],unnamed:['Здание без названия','Unnamed building'],view:['Вид на город','City view']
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
