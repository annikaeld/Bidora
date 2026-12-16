import { escapeHtml } from "../utils/escapeHtml.js";
import { formatTimeLeft } from "./formatTimeLeft.js";
// Returns HTML string for a single listing
export function createListingHtml(listing) {
  const title = listing.title || "Untitled";
  const description = listing.description || "";
  const media =
    Array.isArray(listing.media) && listing.media.length > 0
      ? listing.media[0]
      : null;
  const imgUrl = media?.url || "";
  const imgAlt = media?.alt || title;
  const endsAt = listing.endsAt || "";
  // determine a sensible id property from possible API shapes
  const listingId =
    listing.id || listing._id || listing.uuid || listing._uuid || "";
  const detailsUrl = listingId
    ? `/auctions/listing.html?id=${encodeURIComponent(listingId)}`
    : "/auctions/listing.html";
  const imgTag = imgUrl
    ? `<div class="auction-image-wrap"><img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(imgAlt)}" class="auction-image"/></div>`
    : `<div class="no-image">No Image</div>`;

    return `
      <div class="auction-element">
        <a href="${detailsUrl}" class="block h-full no-underline text-inherit">
          ${imgTag}
          <h3 class="mt-2">${escapeHtml(title)}</h3>
          <div class="auction-meta">
            <p><small>${escapeHtml(description)}</small></p>
            <p><small>Ends in: ${endsAt ? formatTimeLeft(endsAt) : "-"}</small></p>
          </div>
        </a>
      </div>
    `;
}
