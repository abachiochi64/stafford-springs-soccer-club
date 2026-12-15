
"use strict";

const SANITY_PROJECT_ID = "ax4vaofv";
const SANITY_DATASET = "production";
const SANITY_API_VERSION = "2026-01-01";

const SANITY_API_URL =
  `https://${SANITY_PROJECT_ID}.api.sanity.io/v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}`;


/**
 * Send a reusable query request to Sanity.
 */
async function fetchSanity(
  query,
  params = {},
  options = {}
) {
  const searchParams = new URLSearchParams({
    query,
    perspective: "published"
  });

  Object.entries(params).forEach(([key, value]) => {
    searchParams.set(
      `$${key}`,
      JSON.stringify(value)
    );
  });

  const url = `${SANITY_API_URL}?${searchParams.toString()}`;

  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(
      `Sanity request failed: ${response.status}`
    );
  }

  const data = await response.json();

  return data.result;
}


/**
 * Retrieve and sort club events.
 */
async function getSanityEvents() {
  const query = `*[_type == "event"] {
    title,
    category,
    date,
    time,
    location,
    description,
    "image": image.asset->url,
    link
  }`;

  const result = await fetchSanity(query);

  // Get today's date in Connecticut.
  const dateParts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());

  const { year, month, day } = Object.fromEntries(
    dateParts.map(({ type, value }) => [type, value])
  );

  const today = `${year}-${month}-${day}`;

  const events = result.map((event) => ({
    ...event,
    isPast: event.date ? event.date < today : false
  }));

  const upcomingEvents = events
    .filter((event) => !event.isPast)
    .sort((a, b) =>
      (a.date || "9999-12-31").localeCompare(
        b.date || "9999-12-31"
      )
    );

  const pastEvents = events
    .filter((event) => event.isPast)
    .sort((a, b) => b.date.localeCompare(a.date));

  return [...upcomingEvents, ...pastEvents];
}


/**
 * Retrieve published news articles.
 */
async function getSanityNews(limit = null) {
  const slice =
    Number.isInteger(limit) && limit > 0
      ? `[0...${limit}]`
      : "";

  const query = `*[_type == "news"]
    | order(publishedAt desc, _createdAt desc)${slice} {
      title,
      "slug": slug.current,
      category,
      publishedAt,
      summary,
      "image": image.asset->url,
      "imageAlt": image.alt
    }`;

  return fetchSanity(query);
}


/**
 * Retrieve one news article by its slug.
 */
async function getSanityArticle(slug) {
  const query = `*[_type == "news" && slug.current == $slug][0] {
    title,
    "slug": slug.current,
    category,
    publishedAt,
    summary,
    "image": image.asset->url,
    "imageAlt": image.alt,
    body
  }`;

  return fetchSanity(query, { slug });
}


/**
 * Retrieve current field statuses.
 */
async function getSanityFieldStatuses() {
  const query = `*[_type == "fieldStatus"]
    | order(displayOrder asc, name asc) {
      _id,
      name,
      status,
      message,
      displayOrder,
      _updatedAt
    }`;

  return fetchSanity(query, {}, {
    cache: "no-store"
  });
}


/**
 * Retrieve newsletters from newest to oldest.
 */
async function getSanityNewsletters() {
  const query = `*[_type == "newsletter"]
    | order(publishedAt desc, _createdAt desc) {
      _id,
      title,
      publishedAt,
      subtitle,
      body
    }`;

  return fetchSanity(query);
}


/**
 * Retrieve enabled website alerts.
 */
async function getSanityAlerts() {
  const query = `*[_type == "websiteAlert" && enabled == true]
    | order(_createdAt desc) {
      _id,
      message,
      alertType,
      startsAt,
      endsAt,
      linkText,
      linkUrl
    }`;

  return fetchSanity(query, {}, {
    cache: "no-store"
  });
}
