"""Read-only local checks for Living Boston and the Living City Pages exporter."""
import argparse
import gzip
import hashlib
import io
import json
import math
import re
import struct
import sys
import zlib
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
from zoneinfo import ZoneInfo


def require(condition, message):
    if not condition:
        raise ValueError(message)


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def point(lat, lon):
    require(-90 <= lat <= 90 and -180 <= lon <= 180, "Координаты вне диапазона")


def check_meta(meta, city):
    require(meta["city"] == city["id"], "meta.json относится к другому городу")
    require((meta["lat0"], meta["lon0"]) == (city["center"]["lat"], city["center"]["lon"]),
            "Центр meta.json не совпадает с city.json")


def checked_file(folder, name, pattern):
    match = re.fullmatch(pattern, name)
    require(match, "Неожиданный формат пути ресурса")
    file = (folder / name).resolve()
    require(folder.resolve() in file.parents, "Ресурс за пределами сборки")
    data = file.read_bytes()
    require(hashlib.sha256(data).hexdigest()[:16] == match[1], f"Неверная сумма SHA-256 у {name}")
    return data


class SiteTags(HTMLParser):
    def __init__(self):
        super().__init__()
        self.values = {"canonical": [], "og:url": [], "og:image": []}

    def handle_starttag(self, tag, attrs):
        fields = dict(attrs)
        if tag == "link" and "canonical" in (fields.get("rel") or "").lower().split():
            self.values["canonical"].append(fields.get("href"))
        prop = fields.get("property")
        if tag == "meta" and prop in ("og:url", "og:image"):
            self.values[prop].append(fields.get("content"))


def check_site(html, folder, url):
    parsed = urlsplit(url)
    require(parsed.scheme == "https" and parsed.hostname and parsed.username is None
            and not parsed.query and not parsed.fragment and parsed.path.endswith("/")
            and not re.search(r"\s", url), "Ожидается HTTPS-адрес каталога со слешем в конце")
    tags = SiteTags()
    tags.feed(html)
    tags.close()
    for name, values in tags.values.items():
        expected = url + "social.jpg" if name == "og:image" else url
        require(values == [expected], f"Проверь {name} — ожидается {expected}, получено {values}")
    require((folder / "social.jpg").is_file(), "Нет обложки social.jpg")
    print("Адрес страницы и обложки OK —", url)


def check_shore(stream, samples):
    header = stream.read(24)
    require(len(header) == 24, "Неполный заголовок shore.bin")
    x0, z0, width, height, nx, nz = struct.unpack("<6f", header)
    require(all(math.isfinite(v) for v in (x0, z0, width, height, nx, nz))
            and min(width, height, nx, nz) > 0 and nx.is_integer() and nz.is_integer()
            and nx * nz <= 128 * 1024 * 1024, "Некорректные размеры shore.bin")
    cols, rows = int(nx), int(nz)
    mask = stream.read(cols * rows + 1)
    require(len(mask) == cols * rows, "Размер shore.bin не совпадает с заголовком")
    for a, b, x, z, sea in samples:
        col = math.floor((x - x0) * cols / width)
        row = math.floor((z - z0) * rows / height)
        require(0 <= col < cols and 0 <= row < rows, f"Точка {a}, {b} вне shore.bin")
        value = mask[row * cols + col]
        expected = "море" if sea else "суша"
        require((value > 0) == sea,
                f"Точка {a}, {b} — ожидается {expected}, значение shore.bin = {value}")
    print(f"Морская маска OK — проверено точек {len(samples)}")


def check_pages(folder, city, site_url=None, samples=()):
    html = (folder / "index.html").read_text(encoding="utf-8")
    if site_url:
        check_site(html, folder, site_url)
    scripts = re.findall(r'''src=["'](?:\./)?(map-[a-f0-9]{16}\.js)["']''', html)
    require(len(scripts) == 1, "Ожидается один относительный скрипт map-<hash>.js")
    js = checked_file(folder, scripts[0], r"map-([a-f0-9]{16})\.js")
    header = js.partition(b"\n")[0].decode("utf-8")
    require(header.startswith("const MAP_FILES="), "Формат упаковки отличается от pages/pack.mjs")
    manifest = json.loads(header.split("=", 1)[1].rstrip(";"))
    packs, index = manifest["packs"], manifest["index"]
    require(packs and "meta.json" in index, "Нет пакетов или meta.json")
    if samples:
        require("shore.bin" in index, "В сборке нет shore.bin")
    ranges = [[] for _ in packs]
    for key, entry in index.items():
        i, start, size = entry
        require(all(type(v) is int for v in entry) and 0 <= i < len(packs) and start >= 0 and size > 0,
                "Неверная запись индекса MAP_FILES")
        ranges[i].append((start, start + size, key))
    for name, spans in zip(packs, ranges):
        data = checked_file(folder, name, r"data/([a-f0-9]{16})\.bin")
        cursor = 0
        for start, end, key in sorted(spans):
            require(cursor == start and end <= len(data), f"Ошибка диапазонов в {name}")
            cursor = end
            if key == "meta.json":
                with gzip.GzipFile(fileobj=io.BytesIO(data[start:end])) as stream:
                    check_meta(json.loads(stream.read(16 * 1024 * 1024)), city)
            if samples and key == "shore.bin":
                with gzip.GzipFile(fileobj=io.BytesIO(data[start:end])) as stream:
                    check_shore(stream, samples)
        require(cursor == len(data) and spans, f"Неполный индекс {name}")
    for name in (".nojekyll", "social.jpg", "skyline.svg"):
        if not (folder / name).is_file():
            print("Внимание, проверь наличие", name, "в итоговом сайте")
    print(f"Pages OK — {len(packs)} пакетов, {len(index)} ресурсов, метаданные и хеши совпадают")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("root", type=Path)
    parser.add_argument("city_id")
    parser.add_argument("--tiles-dir", type=Path, help="TILES_DIR, родитель каталога city/")
    parser.add_argument("--pages", type=Path, help="Каталог с index.html и data/")
    parser.add_argument("--point", nargs=2, type=float, metavar=("LAT", "LON"))
    for flag, text in (("--land", "суше"), ("--sea", "море")):
        parser.add_argument(flag, action="append", default=[], nargs=2, type=float,
                            metavar=("LAT", "LON"), help=f"Точка на {text} вдали от берега, можно повторять")
    parser.add_argument("--site-url", help="Ожидаемый HTTPS-адрес каталога сайта для --pages")
    args = parser.parse_args()
    require(args.site_url is None or (args.site_url and args.pages), "Для --site-url нужны URL и --pages")
    require(not (args.land or args.sea) or args.tiles_dir or args.pages,
            "Для --land и --sea укажи --tiles-dir или --pages")
    require(re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", args.city_id), "Неверный id")
    directory = args.root / "cities" / args.city_id
    city = read(directory / "city.json")
    require(city["id"] == args.city_id and city["name"].strip(), "Проверь id и name")
    ZoneInfo(city["tz"])
    if city["tz"] == "UTC":
        print("Проверь UTC — генератор мог выбрать его по умолчанию")
    lat, lon = city["center"]["lat"], city["center"]["lon"]
    box = city["bounds"]
    s, w, n, e = (box[k] for k in ("south", "west", "north", "east"))
    point(s, w)
    point(n, e)
    require(-85 <= lat <= 85 and s < lat < n and w < lon < e, "Проверь центр и границы карты")
    p = math.radians(lat)
    ml = 111132.954 - 559.822 * math.cos(2*p) + 1.175 * math.cos(4*p)
    mo = 111412.84 * math.cos(p) - 93.5 * math.cos(3*p) + 0.118 * math.cos(5*p)
    samples = []
    for sea, coords in ((False, args.land), (True, args.sea)):
        for a, b in coords:
            point(a, b)
            samples.append((a, b, (b-lon)*mo, (lat-a)*ml, sea))
    if args.point:
        a, b = args.point
        point(a, b)
        print(f"X={(b-lon)*mo:.2f} м, Z={(lat-a)*ml:.2f} м")
    bake = directory / "bake.json"
    if bake.exists():
        osm = read(bake).get("osm", "")
        require(osm and "REGION-latest" not in osm, "Заполни osm в bake.json")
    else:
        require((directory / "bake.sh").is_file(), "Проверь наличие рецепта сборки")
    if not (city.get("by") or {}).get("url") or not city.get("repo"):
        print("Перед публикацией проверь ссылки на автора и исходники")
    if city.get("airport"):
        airport = city["airport"]
        point(airport["lat"], airport["lon"])
        if not airport.get("runways"):
            print("Аэропорт без данных о полосах")
    views = {}
    for name, camera in city.get("places", []):
        require(name.strip() and name not in views, "Пустое или повторное название вида")
        x, z = camera["x"], camera["z"]
        require(math.isfinite(x) and math.isfinite(z), "Некорректная камера")
        if not (s <= lat-z/ml <= n and w <= lon+x/mo <= e):
            print("Проверь цель камеры за границами карты —", name)
        views[name] = (x, z)
    tours = directory / "tours.json"
    if tours.exists():
        ids = set()
        for tour in read(tours)["tours"]:
            require(tour["id"] and tour["id"] not in ids and tour["stops"], "Проверь id и остановки")
            ids.add(tour["id"])
            for stop in tour["stops"]:
                if views.get(stop["n"]) != (stop["x"], stop["z"]):
                    print("Сверь точку остановки с сохранёнными видами —", stop["n"])
    print(f"Конфигурация OK — {city['id']}, {city['tz']}, видов {len(views)}")
    if args.tiles_dir:
        tile_dir = args.root / args.tiles_dir / "city"
        check_meta(read(tile_dir / "meta.json"), city)
        if samples:
            with gzip.open(tile_dir / "shore.bin.gz", "rb") as stream:
                check_shore(stream, samples)
        print("Тайлы — id и центр совпадают")
    if args.pages:
        check_pages(args.root / args.pages, city, args.site_url, samples)


if __name__ == "__main__":
    try:
        main()
    except (OSError, EOFError, ValueError, LookupError, TypeError, AttributeError, zlib.error) as exc:
        sys.exit(f"Проверка не пройдена — {exc}")
