const axios = require("axios");
const cheerio = require("cheerio");
const dayjs = require("dayjs");

const MAPLE_URL = "https://www.mapleleafbar.com/calendar";

exports.handler = async function(event, context) {
  try {
    const { data } = await axios.get(MAPLE_URL);
    const $ = cheerio.load(data);

    const events = [];

    // NOTE: Update these selectors if the website HTML differs
    $(".event").each((_, el) => {
      const date = $(el).find(".date").text().trim();
      const artist = $(el).find(".artist").text().trim();
      const time = $(el).find(".time").text().trim();

      if (date && artist) {
        events.push({
          date: dayjs(date).format("YYYY-MM-DD"),
          artist,
          time
        });
      }
    });

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(events, null, 2)
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Failed to fetch events", details: err.message })
    };
  }
};
