import axios from "axios";
import * as cheerio from "cheerio";
import type { Element, AnyNode } from "domhandler";
import { arrayParser, rangeParser } from "@/lib/parsers";
import slugify from "@/lib/slugify";
const headers = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
};
const brandWords = ["YQH", "HBC", "YCR"];
const parseNameString = (nameString: string) => {
  const regex = new RegExp(`\\b(${brandWords.join("|")})\\b`, "i");
  const brandIndex = nameString.search(regex);
  const brandID = brandIndex >= 0 ? nameString.slice(brandIndex) : null;
  const name =
    brandIndex >= 0 ? nameString.slice(0, brandIndex).trim() : nameString; //.replace("®", "");
  const slug = slugify(name);

  return { brandID, name, slug };
};
const fieldNames: Record<
  string,
  { name: string; parse: (v: string) => unknown } | string
> = {
  "Alpha Acids": { name: "alphaRange", parse: rangeParser },
  "Beta Acids": { name: "betaRange", parse: rangeParser },
  Humulene: { name: "humuleneRange", parse: rangeParser },
  Myrcene: { name: "myrceneRange", parse: rangeParser },
  Caryophyline: { name: "caryophylleneRange", parse: rangeParser },
  Farnesene: { name: "farneseneRange", parse: rangeParser },
  "Total Oils": { name: "totalOilRange", parse: rangeParser },
};
const crosbyUrl = "https://www.crosbyhops.com/hops/varieties/";
const fetchHopData = async (path: string) =>
  axios(path, { headers })
    .then((res) => {
      const $ = cheerio.load(res.data);
      const nameString = $("h1").text();
      const r = parseNameString(nameString);
      const spans = $("span");
      const values = new Map<string, unknown>();
      const vs = new Map<
        number,
        { name: string; parse?: (s: string) => unknown } | string
      >();
      spans.each((index, el) => {
        const text = $(el).text();
        Object.entries(fieldNames).forEach(([key, field]) => {
          if (text.includes(key)) {
            vs.set(index + 1, field);
          }
        });
        if (vs.has(index)) {
          const v = vs.get(index)!;
          if (typeof v === "string") {
            values.set(v, text);
          } else {
            values.set(v.name, v.parse ? v.parse(text) : text);
          }
        }

        if (text.includes("Beer Styles")) {
          values.set(
            "styles",
            $(el).parent().text().replace("Beer Styles", "").trim().split(", "),
          );
        }
        if (text.includes("Profile")) {
          values.set(
            "profile",
            $(el).parent().text().replace("Profile", "").trim(),
          );
        }
        if (text.includes("Pairings")) {
          values.set(
            "pairings",
            $(el).parent().text().replace("Pairings", "").trim().split(", "),
          );
        }
      });
      const aromaData = JSON.parse(
        $(".chart-pro").attr("cp-data-options") ??
          `{"categories": [], "data": {}}`,
      );
      const aroma = aromaData.categories.reduce(
        (acc: Record<string, number>, category: string, index: number) => {
          acc[category] = aromaData.data[index];
          return acc;
        },
        {},
      );
      const hopData: Record<string, unknown> = {
        // type: "HopIngredient",
        ...Object.fromEntries(values.entries()),
        ...r,
        aroma,
      };
      return hopData;
    })
    .catch((e) => console.error(e));
export const getCrosbyLinks = async () =>
  axios(crosbyUrl, { headers }).then((res) => {
    const html = res.data;
    const $ = cheerio.load(html);
    const hopLinks = $(".product-tout  .action-buttons > a:last-child");
    const links: string[] = [];
    hopLinks.each((index, value) => {
      if ($(value).attr("rel") === "prefetch") return;
      const href = $(value).attr("href");
      if (href && href.includes("https://www.crosbyhops.com/hops/varieties/"))
        links.push(href);
    });
    const uniqLinks = [...new Set(links)].slice(1);
    console.log(uniqLinks);
    return uniqLinks;
  });

const scrapeHops = async () => {
  const links = await getCrosbyLinks();
  const data = await Promise.all(links.map((link) => fetchHopData(link)));
  //   const data = await Promise.all(
  // links.map((link) => fetchHopData(link).catch((e) => console.log(e))),
  //   );
  // console.log(data);
  return data.filter((d) => !!d);
};

// scrapeHops();
export default scrapeHops;
