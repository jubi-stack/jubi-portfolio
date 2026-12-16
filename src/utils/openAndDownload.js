// Downloads the file and also opens it in a new tab.
export function openAndDownload(url, filename) {
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.open(url, "_blank", "noopener");
}