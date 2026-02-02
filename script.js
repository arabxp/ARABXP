function openImage(src) {
  const win = window.open();
  win.document.write('<img src="' + src + '" style="width:100%">');
}