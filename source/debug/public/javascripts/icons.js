const favicon = document.querySelector("link.file-icon");
if (favicon) {
  favicon.type = "image/svg+xml";
  favicon.href = new URL(
    "../assets/images/test_file.svg",
    import.meta.url,
  ).href;
}
