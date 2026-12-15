
"use strict";

const SANITY_PROJECT_ID = "ax4vaofv";
const SANITY_DATASET = "production";
const SANITY_API_VERSION = "2026-01-01";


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

  const url = `https://${SANITY_PROJECT_ID}.api.sanity.io/v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}?query=${encodeURIComponent(query)}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Sanity request failed: ${response.status}`);
  }

  const data = await response.json();

  // Get today's date in Connecticut.
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  // Identify whether each event has already passed.
  const events = data.result.map((event) => ({
    ...event,
    isPast: event.date ? event.date < today : false,
  }));

  // Separate upcoming and past events.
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

  // Upcoming events first, followed by recent past events.
  return [...upcomingEvents, ...pastEvents];
}




async function getSanityNews(limit = null) {
  const query = `*[_type == "news"] | order(publishedAt desc, _createdAt desc)${limit ? `[0...${limit}]` : ""} {
    title,
    "slug": slug.current,
    category,
    publishedAt,
    summary,
    "image": image.asset->url,
    "imageAlt": image.alt
  }`;

  const url = `https://${SANITY_PROJECT_ID}.api.sanity.io/v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}?query=${encodeURIComponent(query)}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Sanity news request failed: ${response.status}`);
  }

  const data = await response.json();

  return data.result;
}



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

  const params = new URLSearchParams({
    query: query,
    $slug: JSON.stringify(slug)
  });

  const url = `https://${SANITY_PROJECT_ID}.api.sanity.io/v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}?${params.toString()}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `Sanity article request failed: ${response.status}`
    );
  }

  const data = await response.json();

  return data.result;
}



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

  const url = `https://${SANITY_PROJECT_ID}.api.sanity.io/v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}?query=${encodeURIComponent(query)}`;

  const response = await fetch(url, {
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error(
      `Sanity field status request failed: ${response.status}`
    );
  }

  const data = await response.json();

  return data.result;
}



async function getSanityNewsletters() {
  const query = `*[_type == "newsletter"]
    | order(publishedAt desc, _createdAt desc) {
      _id,
      title,
      publishedAt,
      subtitle,
      body
    }`;

  const url = `https://${SANITY_PROJECT_ID}.api.sanity.io/v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}?query=${encodeURIComponent(query)}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `Sanity newsletter request failed: ${response.status}`
    );
  }

  const data = await response.json();

  return data.result;
}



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

  const url = `https://${SANITY_PROJECT_ID}.api.sanity.io/v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}?query=${encodeURIComponent(query)}`;

  const response = await fetch(url, {
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error(
      `Sanity alerts request failed: ${response.status}`
    );
  }

  const data = await response.json();

  return data.result;
}