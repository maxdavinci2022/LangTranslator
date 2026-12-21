// ==UserScript==
// @name         LangTranslator — Page & Selection Translator
// @name:ru      LangTranslator — перевод страницы и выделенного текста
// @name:zh-CN  LangTranslator — 网页与划词翻译
// @name:de      LangTranslator — Seiten- und Auswahlübersetzer
// @name:fr      LangTranslator — traducteur de page et de sélection
// @name:es      LangTranslator — traductor de página y selección
// @namespace    https://github.com/maxdavinci2022/langtranslator
// @version      1.1.0
// @description  Tap the round button to translate the page progressively, hold it to open the menu. Auto-translate selection in a resizable window, replace text inside input fields, read aloud with voice, speed, pitch and volume control. Engines are speed-tested at startup and every 20 minutes. Six interface languages, dark and light menu, import and export of settings.
// @description:ru Тап по круглой кнопке переводит страницу по мере готовности, удержание открывает меню. Автоперевод выделения в окне с изменяемым размером, замена текста в полях ввода, озвучивание с выбором голоса, скорости, тона и громкости. Движки проверяются при запуске и каждые 20 минут. Шесть языков интерфейса, тёмное и светлое меню, импорт и экспорт настроек.
// @description:zh-CN 点击圆钮按块渐进翻译整页，长按打开菜单。划词自动翻译窗口可调整大小，替换输入框文字，朗读可选择语音、语速、音调和音量。启动时及每20分钟自动测试翻译引擎。六种界面语言，深浅色菜单，设置导入导出。
// @description:de Tippen übersetzt die Seite schrittweise, Halten öffnet das Menü. Auswahlübersetzung in einem größenveränderbaren Fenster, Text in Eingabefeldern ersetzen, Vorlesen mit Stimme, Geschwindigkeit, Tonhöhe und Lautstärke. Dienste werden beim Start und alle 20 Minuten getestet. Sechs Oberflächensprachen, dunkles und helles Menü, Import und Export.
// @description:fr Un appui traduit la page progressivement, un appui long ouvre le menu. Traduction de la sélection dans une fenêtre redimensionnable, remplacement dans les champs, lecture vocale avec voix, vitesse, tonalité et volume. Les moteurs sont testés au démarrage et toutes les 20 minutes. Six langues d’interface, menu sombre ou clair, import et export.
// @description:es Un toque traduce la página de forma progresiva, mantenerlo abre el menú. Traducción de la selección en una ventana redimensionable, reemplazo en campos, lectura en voz alta con voz, velocidad, tono y volumen. Los motores se prueban al inicio y cada 20 minutos. Seis idiomas de interfaz, menú oscuro o claro, importación y exportación.
// @author       maxdavinci
// @license      MIT
// @homepageURL  https://github.com/maxdavinci2022/langtranslator
// @supportURL   https://github.com/maxdavinci2022/langtranslator/issues
// @icon         https://raw.githubusercontent.com/maxdavinci2022/langtranslator/main/assets/icon.svg
// @match        *://*/*
// @run-at       document-idle
// @noframes
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @grant        GM_registerMenuCommand
// @connect      translate.googleapis.com
// @connect      translate.google.com
// @connect      api.mymemory.translated.net
// @connect      www.bing.com
// @downloadURL  https://raw.githubusercontent.com/maxdavinci2022/langtranslator/main/langtranslator.user.js
// @updateURL    https://raw.githubusercontent.com/maxdavinci2022/langtranslator/main/langtranslator.meta.js
// ==/UserScript==
