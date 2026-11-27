import axios from "axios";
import * as cheerio from "cheerio";
import type { Element, AnyNode } from "domhandler";
import { arrayParser, rangeParser } from "@/lib/parsers";
import slugify from "@/lib/slugify";
import { linkSocialAccount } from "better-auth/api";
const headers = {
  //   "User-Agent":
  // "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
};
const yakimaChiefUrl =
  "https://www.yakimachief.com/varieties?page=1&hitsPerPage=24";
const fetchHopData = async (path: string) =>
  axios(path, { headers })
    .then((res) => {
      const $ = cheerio.load(res.data);
      return path;
    })
    .catch((e) => console.error(e));

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const getYakimaChiefLinks = async (url: string) => {
  await delay(100);
  return axios(url, { headers }).then((res) => {
    const html = res.data;
    const $ = cheerio.load(html);
    const hopLinks = $("a");
    const links: string[] = [];
    hopLinks.each((index, el) => {
      const text = $(el).text();
      if (text === "See Details") {
        const href = $(el).attr("href");
        if (href) links.push(href);
      }
    });
    return links;
  });
};

export const getYakimaChiefPageLinks = async () =>
  axios(yakimaChiefUrl, { headers }).then((res) => {
    const html = res.data;
    const $ = cheerio.load(html);
    const pageLinks = $('[data-slot="pagination-link"]');
    const links: string[] = [];
    pageLinks.each((index, value) => {
      if (index === 0) return;
      const href = $(value).attr("href");
      if (href) links.push(href);
    });
    // // console.log(links);
    const hopLinks = Promise.all(
      links,
      //   links.map(async (link) => await getYakimaChiefLinks(link)).flat(),
    );
    return hopLinks;
    // return [...new Set(links)].slice(1);
  });

const scrapeHops = async () => {
  const links = await getYakimaChiefPageLinks();
  console.log(links);
  const data = await Promise.all(
    links.map(
      (hopLinks) => hopLinks, //hopLinks.map((link) => link), //.catch((e) => console.error(e))),
    ),
  );
  //   const data = await Promise.all(
  // links.map((link) => fetchHopData(link).catch((e) => console.log(e))),
  //   );
  console.log(data);
  return data.filter((d) => !!d);
};

// scrapeHops();
export default scrapeHops;
