function run(command, args, ye) {
  const s = args.trim();
  if (!s) throw Error("Укажите аргумент команды");
  const { Arithmetic, Decimal, dayjs, Fuse, Papa, Base64, HTML, TextEncoder, URL, URLSearchParams } = ye.libs;
  switch (command) {
    case "calc":
      return String(Arithmetic.evaluate(s));
    case "sum":
      return s.split(/\s+/).reduce((a,b) => a.plus(b), new Decimal(0)).toString();
    case "tomorrow": {
      const d = dayjs.utc(s);
      if (!d.isValid() || d.format("YYYY-MM-DD") !== s) throw Error("Укажите дату в формате ГГГГ-ММ-ДД");
      return d.add(1, "day").format("YYYY-MM-DD");
    }
    case "city": {
      const matches = new Fuse(["Москва", "Омск", "Пермь", "Казань"]).search(s);
      return matches.length ? matches[0].item : "Нет совпадений";
    }
    case "csv":
      return Papa.parse(s, {delimiter: ","}).data[0].join(ye.settings.pretty ? " · " : "|");
    case "encode":
      return Base64.fromUint8Array(new TextEncoder().encode(s));
    case "plain":
      return HTML.text(s) || "Нет текста";
    case "query": {
      const url = new URL("https://ru.wikipedia.org/w/index.php");
      url.search = new URLSearchParams({search: s}).toString();
      return url.href;
    }
    default:
      throw Error("Неизвестная команда");
  }
}
