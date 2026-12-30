function run(command, args, ye) {
  const { labels, language, caption } = ye.settings;
  const query = args.trim();
  if (command === "sqrt") {
    const n = Number(query.replace(",", "."));
    if (!query || !Number.isFinite(n) || n < 0) throw Error("Пример: /sqrt 144");
    return (labels ? "√" + n + " = " : "") + Math.sqrt(n);
  }
  if (command === "count") {
    const count = query === "reset" ? 0 : (ye.storage.get("count") || 0) + 1;
    ye.storage.set("count", count);
    return (labels ? caption + ": " : "") + count;
  }
  if (command === "wiki") {
    if (!query) throw Error("Пример: /wiki Москва");
    const lang = language === 1 ? "en" : "ru";
    const url = "https://" + lang + ".wikipedia.org/w/api.php?action=opensearch&format=json&limit=3&search=";
    const [, titles, , links] = JSON.parse(ye.http.get(url + encodeURIComponent(query)));
    return titles.map((title, i) => title + "\n" + links[i]).join("\n\n") || "Ничего не найдено";
  }
  throw Error("Неизвестная команда");
}
