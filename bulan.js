/* =========================================================
   きせかえ部屋の背景（本棚にはさまれた、月の見える窓辺）
   Bulan 本人の絵は img/bulan/*.webp。ここは背景だけ。
   絵は img/room/dress-room.webp（作り方は tools/room-art/README.md）。
   ========================================================= */
window.BulanArt = {
  stage: () => `<img src="img/room/dress-room.webp?v=${ROOM_VER}" alt="" decoding="async">`
};
