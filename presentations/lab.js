/* Original, responsive vector and text diagrams. No source deck images are rewritten. */
window.QA_LAB = (() => {
const specs = {
'11/4':['flow','Контур агента',[['Контекст','Спецификация и разрешённые источники.'],['Выбор шага','Модель выбирает следующий инструмент.'],['Наблюдение','Результат шага возвращается в контекст.'],['Стоп','Условия выполнены либо требуется человек.']]],
'11/5':['compare','Команда и агенты: кто отвечает за результат',[['Люди','Критерии, архитектура, риски, независимое ревью и выпуск.'],['Агенты','Ограниченные черновики, отдельные изменения, прогоны и сводки.']]],
'11/7':['flow','Как движется спецификация',[['Spec','Что нужно и как проверить.'],['Plan','Как реализовать и где проверить.'],['Tasks','Какие небольшие изменения нужно сделать.'],['Implement','Код, тесты, запуск.'],['Сверка','Критерии сопоставлены с наблюдаемым результатом.']]],
'11/9':['pairs','Доказательства привязаны к требованиям',[['Правило','Проверка'],['Ожидаемое','Наблюдаемое'],['Результат проверки','Ссылка на артефакт']]],
'11/12':['flow','Одна задача для агента',[['Ограничить','Один сценарий, ветка, набор файлов.'],['Проверить','Прочитать diff и assertions.'],['Подтвердить','Увидеть реальный запуск, а не ответ модели.']]],
'11/14':['compare','Права по этапам',[['Чтение','Только разрешённые источники и выбранные данные.'],['Черновик','Изменения в изолированной ветке и локальные прогоны.'],['Запись наружу','Публикация, merge и deploy требуют отдельного согласования.']]],
'11/18':['compare','До и после пилота',[['До','Замерить время и качество вручную.'],['После','Учесть AI-время, ревью и исправления.'],['Решение','Масштабировать, только если результат лучше, а не просто объёмнее.']]],
'11/21':['flow','Первые четыре недели',[['01','Выбрать задачу и замерить базу.'],['02','Делать черновики и мерить ревью.'],['03','Дать агенту одну ограниченную задачу.'],['04','Сопоставить пользу и цену ошибок.']]],
'11/22':['flow','Лабораторная работа',[['План','Связать проверки с критериями.'],['Стенд','Снять наблюдаемые результаты.'],['Тест','Запустить один UI и один API smoke.'],['Разбор','Сопоставить выводы человека и ИИ.']]],

'01/8':['quality','Три разных вопроса',[['QA','Обеспечение качества','Как не допустить дефект?', 'compass'],['QC','Контроль качества','Соответствует ли продукт требованиям?', 'gauge'],['TEST','Тестирование','Что происходит при проверке?', 'check']]],
'02/26':['architecture','Путь запроса к данным',[['01 · UI','Браузер','Показывает корзину','screen',''],['02 · API','Сервер','Применяет правила','server','HTTP'],['03 · DATA','База данных','Хранит состояние','database','SQL']]],
'02/29':['market','Россия · ноябрь 2026',[]],
'02/30':['compat','Один сценарий, два способа показа',[['БАЗОВЫЙ','Без анимации','Следующий слайд открывается сразу.'],['УЛУЧШЕННЫЙ','С анимацией','Следующий слайд открывается с переходом.']]],
'01/13':['flow','Как выглядит проверка',[['Требование','Что должно происходить?'],['Проверка','Что происходит в заданных условиях?'],['Результат','Совпало ли ожидаемое с фактическим?']]],
'01/17':['compare','Из наблюдения в баг-репорт',[['Ожидание','Опиши правильный результат.'],['Факт','Запиши то, что увидел.'],['Воспроизведение','Приложи шаги, окружение и свидетельство.']]],
'01/20':['matrix','На что смотрим при оценке качества',[['Функциональность','Выполняет ли продукт нужные задачи?'],['Надёжность','Что происходит при сбоях?'],['Производительность','Как быстро работает и сколько ресурсов требует?'],['Удобство','Может ли человек выполнить задачу без лишних усилий?']]],
'01/21':['matrix','Продолжаем смотреть на качество',[['Совместимость','Работает ли вместе с другими системами?'],['Безопасность','Защищены ли данные и доступ?'],['Сопровождаемость','Легко ли изменить и проверить систему?'],['Переносимость','Можно ли развернуть её в другом окружении?']]],
'01/25':['compare','Слова, которые нельзя путать',[['Тестирование','Оцениваем качество и ищем несоответствия.'],['Отладка','Находим причину дефекта и исправляем её.'],['Повторная проверка','Проверяем, что исправление сработало.']]],
'01/34':['flow','Проверяем дверь',[['Контекст','Она установлена там, где должна быть?'],['Действие','Проверяем обычный сценарий и ограничения.'],['Доказательство','Сравниваем ожидаемое поведение с тем, что увидели.']]],
'03/4':['flow','Жизненный цикл ПО',[['План','Цели, требования, риски.'],['Проектирование','Архитектура и интерфейсы.'],['Разработка','Код и интеграция.'],['Проверка','Качество и готовность.'],['Эксплуатация','Выпуск, поддержка, обратная связь.']]],
'03/10':['flow','Каскадная последовательность',[['Требования','Что строим'],['Дизайн','Как строим'],['Реализация','Собираем решение'],['Проверка','Сверяем результат'],['Выпуск','Передаём в эксплуатацию']]],
'03/11':['compare','Условия и цена изменений',[['Подходит','Объём достаточно стабилен, этапы и результаты формализованы.'],['Ограничение','Поздняя обратная связь делает изменение дороже.']]],
'03/12':['pairs','Разработка и соответствующие проверки',[['Бизнес-потребность','Приёмочные проверки'],['Требования к системе','Системные проверки'],['Архитектура','Интеграционные проверки'],['Дизайн компонента','Компонентные проверки']]],
'03/13':['flow','Новый инкремент: больше возможностей',[['01','Каталог'],['02','Каталог + корзина'],['03','Каталог + корзина + оплата']]],
'03/14':['flow','Новая итерация: улучшаем результат',[['Версия 1','Первый рабочий вариант.'],['Обратная связь','Проверяем, что мешает пользователю.'],['Версия 2','Уточняем и улучшаем то же решение.']]],
'03/15':['compare','Две оси изменений',[['Инкремент','Добавляем новую часть продукта.'],['Итерация','Возвращаемся к решению и уточняем его.']]],
'03/19':['compare','Разная частота обратной связи',[['Каскадная модель','Основные стадии идут последовательно.'],['Гибкий подход','Короткие циклы дают возможность чаще проверить результат и уточнить план.']]],
'03/21':['flow','Зачем нужен короткий цикл',[['Цель спринта','Общая причина выполнить работу.'],['Работа команды','Планируем, проверяем и адаптируемся.'],['Инкремент','Используемый результат, отвечающий Definition of Done.']]],
'03/23':['compare','Зоны ответственности Scrum Team',[['Product Owner','Ценность продукта и управление Product Backlog.'],['Scrum Master','Помогает внедрять Scrum и повышать эффективность команды.'],['Developers','Создают пригодный к использованию инкремент.']]],
'03/27':['flow','События внутри спринта',[['Planning','Выбираем цель и планируем работу.'],['Daily Scrum','Проверяем прогресс к цели спринта.'],['Review','Обсуждаем результат и адаптируем план.'],['Retrospective','Улучшаем способ работы.']]],
'03/28':['chart','Burn-down: остаток работы',[['План','Пунктир: условный ориентир.'],['Факт','Сплошная: пример реального остатка.']]],
'03/30':['kanban','Смотрим на поток работы',[['Готово к работе','Фильтр каталога','История заказов'],['В работе · 2/2','Возврат товара','Проверка формы'],['Готово','Вход в аккаунт']]],
'04/4':['flow','От основания тестирования до итогов',[['Анализ','Что проверяем?'],['Проектирование','Какие проверки нужны?'],['Подготовка','Какие данные и окружение нужны?'],['Выполнение','Что произошло при проверке?'],['Завершение','Что известно о качестве и рисках?']]],
'04/5':['flow','Из требования в тест-кейс',[['Условие','Под какой ситуацией проверяем?'],['Данные','Что вводим и в каком состоянии?'],['Ожидание','Как поймём, что работает правильно?']]],
'04/6':['compare','Хороший набор проверок',[['Покрытие','Не пропускает важные условия.'],['Приоритет','Сначала проверяет рискованное.'],['Экономия','Не повторяет проверки без пользы.']]],
'04/9':['matrix','Техника зависит от формы задачи',[['Классы и границы','Есть диапазон или похожие группы значений.'],['Таблица решений','Результат зависит от комбинации условий.'],['Переходы состояний','Результат зависит от текущего состояния.'],['Pairwise','Много комбинаций параметров.']]],
'04/12':['compare','Одинаковая обработка — общий класс',[['До лимита','Файл меньше или равен разрешённому размеру.'],['Выше лимита','Файл больше разрешённого размера.'],['Проверка границы','Берём ближайшие значения по обе стороны лимита.']]],
'04/15':['table','Пример: когда показывать личный кабинет',[['Условие','Правило 1','Правило 2','Правило 3'],['Пользователь вошёл','Да','Да','Нет'],['Аккаунт активен','Да','Нет','—'],['Открыть кабинет','Да','Нет','Нет']]],
'04/16':['states','Состояния заказа',[['Новый','оплата принята'],['Оплачен','заказ передан в доставку'],['В доставке','заказ вручён'],['Доставлен','']]],
'04/18':['compare','Фильтр автомобиля: параметры',[['Коробка','Механика / автомат.'],['Кузов','Седан / универсал.'],['Пробег','До 50 тыс. / выше 50 тыс. км.']]],
'04/19':['compare','Все комбинации или покрытия пар?',[['Полный перебор','Для трёх независимых параметров с двумя значениями: 2 × 2 × 2 = 8.'],['Pairwise','Покрываем все пары значений разных параметров. Дефекты, зависящие от трёх факторов сразу, такой набор может пропустить.']]],
'04/20':['table','Пример покрытия для трёх параметров',[['№','Браузер','ОС','Язык'],['1','Chrome','Windows','RU'],['2','Chrome','Linux','EN'],['3','Opera','Windows','EN'],['4','Opera','Linux','RU']]],
'04/21':['form','Поля ввода · примеры',[['Текст','Имя','text'],['Дата','Укажите дату','date'],['Флажок','Согласие с условиями','check'],['Пароль','Введите пароль','password'],['Число','0','number']]],
'04/22':['form','Управление формой · примеры',[['Переключатель','Самовывоз / доставка','radio'],['Многострочное поле','Комментарий к заказу','area'],['Список','Выберите вариант','select'],['Загрузка','Файл не выбран','file'],['Кнопка','Отправить','button']]],
'06/8':['pairs','Обмен между клиентом и сервером',[['Клиент','Сервер'],['Запрос','GET /books/3 →'],['Ответ','← 200 OK + тело ответа']]],
'06/15':['json','Тело запроса · application/json',[]],
'07/6':['compare','Как организованы данные',[['Реляционная БД','Таблицы, схема, ключи. Пример: PostgreSQL.'],['Документная БД','Документы с полями и вложенными структурами. Пример: MongoDB.'],['Ключ — значение','Поиск значения по ключу. Пример: Redis.']]],
'07/16':['table','JOIN: какие строки остаются',[['Тип','Строки слева','Строки справа'],['INNER JOIN','Только совпавшие','Только совпавшие'],['LEFT JOIN','Все','Совпавшие'],['RIGHT JOIN','Совпавшие','Все'],['FULL OUTER JOIN','Все','Все']]],
'08/11':['flow','Упрощённая карта веток GitFlow',[['feature/*','Функциональность из develop возвращается в develop.'],['release/*','Подготовка выпуска; слияние в main и develop.'],['hotfix/*','Срочное исправление из main; перенос в обе основные ветки.']]],
'08/14':['flow','Конвейер доставки',[['Изменение','Коммит или pull request.'],['CI','Сборка и автоматические проверки.'],['Артефакт','Воспроизводимый результат сборки.'],['CD','Доставка в окружение; выпуск по правилам команды.']]],
'08/16':['flow','Непрерывная интеграция',[['Небольшое изменение','Чаще объединяем изменения.'],['Быстрая проверка','CI проверяет общее состояние кода.'],['Обратная связь','Исправляем проблему до накопления изменений.']]],
'08/19':['compare','Доставка и развёртывание',[['Continuous Delivery','Готовность выпустить прошедшее проверки изменение; решение о выкладке может быть ручным.'],['Continuous Deployment','Прошедшее проверки изменение разворачивается в production автоматически.']]],
};
const chapters=[['QA','Процессы → продукт → проверки'],['WEB','Платформы и окружения'],['SDLC','От идеи до сопровождения'],['DESIGN','От риска к набору проверок'],['NFR','Характеристики качества'],['API','Запрос → ответ → контракт'],['DATA','Связи, запросы и данные'],['CI/CD','Изменение → проверка → выпуск'],['PROJECT','Тестирование от начала до конца'],['CAREER','Работа, навыки и развитие'],['AI LAB','Спецификация → агент → доказательства']];
const svg = (body, cls='') => {
 const el=document.createElementNS('http://www.w3.org/2000/svg','svg');el.setAttribute('viewBox','0 0 640 246');el.setAttribute('aria-hidden','true');if(cls)el.setAttribute('class',cls);el.innerHTML=body;return el;
};
const artPaths=[
'M80 48H560V205H80ZM150 72H514V181H150ZM225 94H472V158H225Z',
'M133 56h265v141H133Zm287 49h75v119h-75ZM91 213h322M185 78h154M185 99h119M185 120h155',
'M104 170C104 80 183 55 320 55s216 45 216 112c0 34-31 52-79 52H183c-52 0-79-25-79-49ZM198 170l49-43 53 21 54-62 52 22 51-33',
'M93 200 180 45l88 155 90-155 88 155 95-155M92 173h460M92 100h460',
'M140 183a180 128 0 1 1 360 0m-304 0a124 83 0 1 1 248 0m-186 0a62 40 0 1 1 124 0m-62 0 100-83',
'M112 79h360m-42-36 42 36-42 36m98 55H168m42-36-42 36 42 36M120 126h401',
'M154 65h334v132H154Zm111 0v132m112-132v132M154 109h334m-334 44h334',
'M111 57v139h415V58H111m0 63h415M208 121V57m112 64V57m111 64V57M208 121v75m112-75v75m111-75v75',
'M118 185h82l45-90h80l48 74h60l86-99M118 208h404M118 40v168',
'M109 206h401M144 180h64v-38h60v-31h62V82h66V52h76m-22-22 22 22-22 22',
'M123 125h114m51-56h127m-127 109h127m-49-55h154M237 125l51-56m-51 56 51 53m127-109 105 54m-105 55 105-55M123 112v26m397-28v26',
];
function cover(n, card = false){
 const id=Number(n)-1,c=chapters[id];if(!c)return null;
 const el=document.createElement('div');el.className=card?'lab-card-signal':'lab-cover';
 const path=artPaths[id]; const grid=Array.from({length:16},(_,i)=>'<path d="M'+(28+i*39)+' 0v246" />').join('')+Array.from({length:7},(_,i)=>'<path d="M0 '+(8+i*39)+'h640" />').join('');
 const shapes='<g stroke="currentColor" opacity=".13" fill="none">'+grid+'</g><g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/><path d="M33 35v-15h20m546 0h20v15M33 213v15h20m546 0h20v-15" opacity=".45"/></g>';
 el.append(svg(shapes)); if(!card){const meta=document.createElement('div');meta.className='lab-cover-legend';const k=document.createElement('b');k.textContent=c[0];const v=document.createElement('span');v.textContent=c[1];meta.append(k,v);el.append(meta);}return el;
}
const browserSource='https://gs.statcounter.com/browser-market-share/';
const browserSets=[
 ['Все платформы','all',[['Chrome',49.04],['Яндекс Браузер',29.52],['Safari',6.31],['Opera',5.25],['Edge',4.74],['Firefox',4.00]]],
 ['Компьютеры','desktop',[['Chrome',46.25],['Яндекс Браузер',32.47],['Edge',6.87],['Opera',6.59],['Firefox',5.49],['Safari',1.73]]],
 ['Телефоны','mobile',[['Chrome',55.68],['Яндекс Браузер',22.69],['Safari',16.35],['Opera',2.27],['Samsung Internet',1.78],['Firefox',0.78]]],
];
const icons={
 screen:'<rect x="3" y="5" width="26" height="20" rx="3"/><path d="M3 11h26M8 8h.1m3 0h.1m3 0h.1M11 29h10m-5-4v4"/>',
 server:'<rect x="4" y="5" width="24" height="10" rx="2"/><rect x="4" y="17" width="24" height="10" rx="2"/><path d="M9 10h.1m0 12h.1m7-12h7m-7 12h7"/>',
 database:'<ellipse cx="16" cy="8" rx="11" ry="4"/><path d="M5 8v15c0 2.2 5 4 11 4s11-1.8 11-4V8M5 15.5c0 2.2 5 4 11 4s11-1.8 11-4"/>',
 arrows:'<path d="M4 11h23m-5-5 5 5-5 5m6 6H5m5-5-5 5 5 5"/>',
 compass:'<circle cx="16" cy="16" r="12"/><path d="m20 12-2 7-6 2 2-7 6-2ZM16 3v3m0 20v3M3 16h3m20 0h3"/>',
 gauge:'<path d="M6 25a12 12 0 1 1 20 0M9 25h14m-7-9 6-5M6 17h3m14 0h3M16 8v3"/><circle cx="16" cy="17" r="2"/>',
 check:'<rect x="5" y="5" width="22" height="22" rx="4"/><path d="m10 16 4 4 8-9"/>',
};
function labIcon(name){
 const el=document.createElementNS('http://www.w3.org/2000/svg','svg');el.setAttribute('viewBox','0 0 32 32');el.setAttribute('class','lesson-icon');el.setAttribute('aria-hidden','true');el.setAttribute('stroke','currentColor');el.setAttribute('fill','none');el.setAttribute('stroke-width','1.65');el.setAttribute('stroke-linecap','round');el.setAttribute('stroke-linejoin','round');el.innerHTML=icons[name]||'';return el;
}
function customDiagram(type,fig,items,make,adding){
 if(type==='quality'){
  const rack=make('ol','quality-rack');
  items.forEach(([codeName,title,detail,icon])=>{
   const symbol=adding(make('div','lesson-symbol'),labIcon(icon));
   const copy=adding(make('div','lesson-copy'),make('span','quality-code',codeName),make('strong','',title),make('p','',detail));
   rack.append(adding(make('li','quality-row'),symbol,copy));
  });
  return adding(fig,rack);
 }
 if(type==='architecture'){
  const chain=make('ol','architecture-chain');
  items.forEach(([codeName,title,detail,symbol,edge])=>{
   if(edge)chain.append(adding(make('li','architecture-edge'),labIcon('arrows'),make('span','',edge)));
   const node=make('li','arch-node');
   adding(node,adding(make('div','lesson-symbol'),labIcon(symbol)),make('span','quality-code',codeName),make('strong','',title),make('span','arch-detail',detail));
   chain.append(node);
  });
  return adding(fig,chain);
 }
 if(type==='market'){
  const toolbar=make('div','market-tabs');toolbar.setAttribute('role','group');toolbar.setAttribute('aria-label','Платформа статистики');
  const chart=make('div','market-chart');
  const source=make('a','chart-source','Источник: Statcounter Global Stats ↗');source.target='_blank';source.rel='noopener noreferrer';
  const status=make('p','sr-only');status.setAttribute('aria-live','polite');
  const buttons=browserSets.map(([label],i)=>{
   const b=make('button','market-tab',label);b.type='button';
   b.addEventListener('click',()=>draw(i));toolbar.append(b);return b;
  });
  const fmt=new Intl.NumberFormat('ru-RU',{minimumFractionDigits:2,maximumFractionDigits:2});
  function draw(i){
   const [name,path,rows]=browserSets[i];
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
   const labels=adding(make('div','market-axis'),...['0','20','40','60 %'].map(x=>make('span','',x)));
   labels.setAttribute('aria-hidden','true');chart.replaceChildren(labels);
   const list=make('ol','market-list');
   rows.forEach(([br,v],idx)=>{
    const value=fmt.format(v)+' %';const meter=make('span','market-fill');meter.style.setProperty('--share',(v/60*100)+'%');
    const track=adding(make('span','market-meter'+(idx<2?' top-share':'')),meter);track.setAttribute('aria-hidden','true');
    list.append(adding(make('li','market-row'),make('span','market-name',br),track,make('strong','market-val',value)));
   });
   chart.append(list);
   source.href=browserSource+path+'/russian-federation/#monthly-202611-202611-bar';
   source.setAttribute('aria-label','Источник: Statcounter Global Stats, '+name+' (новая вкладка)');
   status.textContent='Показаны данные: '+name;
  }
  draw(0);
  return adding(fig,toolbar,status,chart,source);
 }
 if(type==='compat'){
  const frames=make('div','compat-demo');
  items.forEach(([status,title,detail],i)=>{
   const frame=make('div','compat-frame '+(i?'compat-rich':'compat-basic'));
   const bar=adding(make('div','compat-bar'),make('b'),make('b'),make('b'),make('span', '',i?'enhanced':'default'));
   bar.setAttribute('aria-hidden','true');
   const screen=adding(make('div','compat-screen'),make('span','compat-screen-title','Слайд 08'),make('div','compat-strip'),make('span','compat-next','Далее →'));
   screen.setAttribute('aria-hidden','true');
   const copy=adding(make('div','compat-copy'),make('span','quality-code',status),make('strong','',title),make('p','',detail));
   adding(frame,bar,screen,copy);frames.append(frame);
  });
  return adding(fig,frames);
 }
 return null;
}

function diagram(def, {make, adding}){
 const [type,title,items]=def;
 const fig=make('figure','lab-figure lab-'+type);
 const caption=adding(make('figcaption','lab-caption'),make('span','lab-kicker','СХЕМА / '+({json:'JSON',table:'ТАБЛИЦА',form:'ИНТЕРФЕЙС',chart:'ГРАФИК',market:'ДАННЫЕ',architecture:'АРХИТЕКТУРА',compat:'СРАВНЕНИЕ'}[type]||'ПРАКТИКУМ')),make('h2','',title));
 fig.append(caption);
 const custom=customDiagram(type,fig,items,make,adding);if(custom)return custom;
 if(type==='chart'){
  const graph=svg('<g fill="none" stroke="currentColor" opacity=".3"><path d="M60 30V194h536M60 63h536m-536 44h536m-536 44h536"/></g><path d="M75 48 565 184" stroke="currentColor" fill="none" opacity=".6" stroke-dasharray="7 8" stroke-width="3"/><path d="M75 48H152L218 68H310L365 118H428L485 153 565 184" stroke="currentColor" fill="none" stroke-width="4"/><g fill="currentColor" font-size="18" font-family="sans-serif"><text x="62" y="22">Остаток работы</text><text x="527" y="226">Время</text></g>','lab-chart-svg');
  graph.setAttribute('aria-hidden','false'); graph.setAttribute('role','img'); graph.setAttribute('aria-label','Плановая и фактическая линии остатка работы по ходу спринта.');fig.append(graph);
 }
 if(type==='json'){
  const pre=make('pre','lab-code');const code=make('code');code.append('{\n  ',make('span','json-key','"title"'),': ',make('span','json-string','"Основы QA"'),',\n  ',make('span','json-key','"published"'),': ',make('span','json-value','true'),',\n  ',make('span','json-key','"tags"'),': [',make('span','json-string','"testing"'),', ',make('span','json-string','"api"'),']\n}');pre.append(code);fig.append(pre);return fig;
 }
 if(type==='table'){
  const region=make('div','lab-table-scroll');region.tabIndex=0;region.setAttribute('aria-label',title);
  const table=make('table','lab-table');
  const head=make('thead'),tbody=make('tbody');
  items.forEach((cells,i)=>{const tr=make('tr');cells.forEach((val,j)=>{const c=make(i===0||j===0?'th':'td','',val);if(i===0||j===0)c.scope=i===0?'col':'row';tr.append(c)});(i===0?head:tbody).append(tr)});
  table.append(head,tbody);fig.append(adding(region,table));return fig;
 }
 const rows=make(['flow','stack','states'].includes(type)?'ol':'div','lab-diagram-rows');
 items.forEach((item,i)=>{
  if(type==='form'){
   const [label,display,kind]=item;const node=make('div','lab-form-item');const mock=make('div','lab-input lab-input-'+kind,display);mock.setAttribute('aria-hidden','true');adding(node,make('span','lab-node-key',label),mock);rows.append(node);return;
  }
  if(type==='pairs'){
   const [a,b]=item;rows.append(adding(make('div','lab-pair'),make('strong','',a),make('span','lab-pair-line','⇄'),make('strong','',b)));return;
  }
  if(type==='kanban'){
   const [a,...cards]=item;rows.append(adding(make('div','lab-lane'),make('strong','',a),...cards.map(x=>make('span','lab-ticket',x))));return;
  }
  const [a,b,c]=item;
  const row=make(['flow','stack','states'].includes(type)?'li':'div','lab-node');
  if(type==='stack'){
   adding(row,make('span','lab-code-tag',a),adding(make('div','lab-node-info'),make('strong','',b),make('p','',c)));
  }else{
   if(['flow','states'].includes(type)) row.append(make('span','lab-node-n',String(i+1).padStart(2,'0')));
   adding(row,make('strong','',a),b?make('p','',b):null);
  }
  rows.append(row);
 });
 return adding(fig,rows);
}
return {specs,cover,diagram};
})();
