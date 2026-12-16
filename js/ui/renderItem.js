import { load } from "../storage/load.js";
import { deleteListing } from "../api/auctions.js";
import { displayMessage } from "./displayMessage.js";
import { confirmModal } from "./confirmModal.js";
import { isLoggedIn } from "../storage/loggedIn.js";

export function insertItemImage(item) {
  const container =
    document.getElementById("item-image") ||
    document.getElementById("image-container");
  if (!container) return;
  const thumbnailsContainer = document.getElementById("thumbnail-images");
  if (thumbnailsContainer) thumbnailsContainer.innerHTML = "";
  // Remove all children except the thumbnails div
  Array.from(container.childNodes).forEach((child) => {
    if (!(child.id && child.id === "thumbnail-images")) {
      container.removeChild(child);
    }
  });
  const hasMedia =
    item && Array.isArray(item.data.media) && item.data.media.length > 0;
  if (hasMedia) {
    // Show image 0 by default in the main image area
    const mainImg = document.createElement("img");
    mainImg.addEventListener("error", () => {
      const fallback = document.createElement("div");
      fallback.className = "no-image";
      fallback.textContent = "Image unavailable";

      mainImg.replaceWith(fallback);

      if (thumbnailsContainer) {
        thumbnailsContainer.innerHTML = "";
      }
    });
    mainImg.src = item.data.media[0].url;
    mainImg.alt = item.data.media[0].alt || item.data.title || "Item image";
    mainImg.className = "w-full h-full object-cover";
    mainImg.id = "main-item-image";
    if (thumbnailsContainer) {
      container.insertBefore(mainImg, thumbnailsContainer);
    } else {
      container.appendChild(mainImg);
    }
    // Render all images as thumbnails (including image 0)
    if (thumbnailsContainer) {
      item.data.media.forEach((media, i) => {
        const thumb = document.createElement("img");
        thumb.addEventListener("error", () => {
          thumb.remove();
        });
        thumb.src = media.url;
        thumb.alt = media.alt || item.data.title || `Thumbnail ${i}`;
        thumb.className =
          "h-20 w-20 object-cover rounded cursor-pointer border border-gray-300 hover:border-blue-500" +
          (i === 0 ? " border-blue-500" : "");
        thumb.dataset.index = i;
        // Highlight the selected thumbnail
        thumb.addEventListener("click", () => {
          // Update main image
          mainImg.src = media.url;
          mainImg.alt = media.alt || item.data.title || `Item image`;
          // Update thumbnail highlight
          Array.from(thumbnailsContainer.children).forEach((el) => {
            if (el.tagName === "IMG") {
              if (Number(el.dataset.index) === i) {
                el.classList.add("border-blue-500");
              } else {
                el.classList.remove("border-blue-500");
              }
            }
          });
        });
        thumbnailsContainer.appendChild(thumb);
      });
    }
  } else {
    // No image
    if (thumbnailsContainer) thumbnailsContainer.innerHTML = "";
    const noImgDiv = document.createElement("div");
    noImgDiv.className = "no-image";
    noImgDiv.textContent = "No Image";
    if (thumbnailsContainer) {
      container.insertBefore(noImgDiv, thumbnailsContainer);
    } else {
      container.appendChild(noImgDiv);
    }
  }
}

export function insertItemText(item) {
  const container =
    document.getElementById("item-details") ||
    document.getElementById("details-container");
  if (!container) return;
  container.innerHTML = "";
  const title = item?.data.title || "Untitled";

  const description = item?.data.description || "";
  const avatarUrl = item?.data.seller.avatar.url || "";
  const avatarAlt = item?.data.seller.avatar.alt || "";
  const seller = item?.data.seller.name || "";
  const endsAt = item?.data.endsAt || "";
  const endsIn = endsAt ? formatRemaining(endsAt) : "";
  const bids = Array.isArray(item?.data?.bids) ? item.data.bids : [];
  const sorted = [...bids].sort((a, b) => {
    const ta = a?.created ? new Date(a.created).getTime() : 0;
    const tb = b?.created ? new Date(b.created).getTime() : 0;
    return tb - ta; // tb - ta => newest first
  });
  const html = `
    <h1>${escapeHtml(title)}</h1>
    <p class="mt-2">${escapeHtml(description)}</p>
    <img src="${escapeHtml(avatarUrl)}" alt="${escapeHtml(avatarAlt)}" class="w-10 h-10 rounded-full mt-4" />
    <p>${escapeHtml(seller)}</p>
    
  `;
  const bidsHtml = sorted
    .map((b) => {
      const bidder = b?.bidder?.name || b?.bidder?.email || "Anonymous";
      const amount = b?.amount ?? b?.value ?? "";
      const created = b?.created ? formatAge(b.created) : "";
      const timePart = created
        ? ` <small class="text-gray-500">• ${escapeHtml(created)}</small>`
        : "";
      const bidderAvatar = b?.bidder?.avatar?.url || "";
      const bidderInitials =
        (bidder.split &&
          bidder
            .split(" ")
            .map((s) => s[0])
            .slice(0, 2)
            .join("")) ||
        "";

      const bidderLeft = bidderAvatar
        ? `<img src="${escapeHtml(bidderAvatar)}" alt="${escapeHtml(bidder)}" class="w-6 h-6 rounded-full mr-2 object-cover" />`
        : `<div class="w-6 h-6 rounded-full mr-2 flex items-center justify-center text-xs">${escapeHtml(bidderInitials)}</div>`;

      return `<li class="flex justify-between items-center py-1">
      <div class="flex items-center"><span class="inline-block">${bidderLeft}</span><span>${escapeHtml(bidder)}${timePart}</span></div>
      <span>${escapeHtml(String(amount))}</span>
    </li>`;
    })
    .join("");

  const highestBid = bids.reduce(
    (best, bid) => (!best || bid.amount > best.amount ? bid : best),
    null,
  );

  const minimumBid = Number(highestBid?.amount ?? 0) + 1;
  const isOpen = Date.parse(endsAt) > Date.now();
  const canBid = isOpen && isLoggedIn() && !isSellerCurrentUser(seller);
  const bidder = highestBid?.bidder?.name;
  const isLeading = canBid && bidder && bidder === load("profile")?.name;
  const hasWon =
    !isOpen && isLoggedIn() && bidder && bidder === load("profile")?.name;

  const bidsSection = `
  <p>${isOpen ? "Auction ends in " + escapeHtml(endsIn) : "Auction closed"}</p>

  <h2 class="mt-4">
    ${
      highestBid
        ? `Highest bid: ${escapeHtml(highestBid.amount)} ${Number(highestBid.amount) === 1 ? "token" : "tokens"}`
        : "No bids yet"
    }
  </h2>

 ${
   hasWon
     ? '<p class="mt-2 font-semibold text-green-700">You won this auction!</p>'
     : isLeading
       ? '<p class="mt-2 font-semibold text-green-700">You are currently the highest bidder.</p>'
       : ""
 }

  ${
    canBid && !isLeading
      ? `
    <form id="place-bid-form" class="mt-4" aria-label="Place a bid">
      <label for="bid-amount" class="block font-semibold">
        Your bid
      </label>

      <p id="bid-hint" class="mb-2 text-sm">
        Minimum bid: ${minimumBid} ${minimumBid === 1 ? "token" : "tokens"}
      </p>

      <div class="flex flex-wrap gap-2">
        <input
          id="bid-amount"
          name="amount"
          type="number"
          required
          min="${minimumBid}"
          step="1"
          aria-describedby="bid-hint"
          class="w-32 px-3 py-2 border rounded-md"
        />

        <button
          id="place-bid-btn"
          type="submit"
          class="px-3 py-2 rounded-md bg-[var(--color-cta)] text-white hover:bg-[var(--color-cta-hover)] disabled:opacity-60"
        >
          Place bid
        </button>
      </div>
    </form>`
      : ""
  }

  ${
    bidsHtml
      ? `<h3 class="mt-4">Bids</h3>
         <ul class="mt-2">${bidsHtml}</ul>`
      : ""
  }
`;

  // Render main item html.
  container.innerHTML = html;
  const biddingContainer = document.getElementById("bidding-container");
  const deleteItemContainer = document.getElementById("delete-item-container");
  if (biddingContainer) {
    renderBiddingContainer();
  }
  if (deleteItemContainer && isSellerCurrentUser(seller)) {
    renderDeleteItemContainer();
  }

  /**
   * Renders the bids section and sets up the bid form event listener.
   */
  function renderBiddingContainer() {
    biddingContainer.innerHTML = bidsSection;

    const form = document.getElementById("place-bid-form");
    if (!form) return;

    const input = document.getElementById("bid-amount");
    const button = document.getElementById("place-bid-btn");

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (button.disabled || !form.reportValidity()) return;

      if (Date.parse(endsAt) <= Date.now()) {
        form.textContent = "This auction has ended.";
        return;
      }

      const amount = input.valueAsNumber;

      button.disabled = true;
      button.textContent = "Placing bid…";
      input.readOnly = true;

      try {
        const { placeBid } = await import("../api/item.js");
        const result = await placeBid(item.data.id, amount);

        if (result) {
          window.location.reload();
          return;
        }
      } catch (error) {
        console.error(error);
        displayMessage("Error", "Could not place your bid. Please try again.");
      }

      button.disabled = false;
      button.textContent = "Place bid";
      input.readOnly = false;
    });
  }

  /**
   * Renders a container with a 'Delete listing' button.
   * @param {HTMLElement} container - The container to render the button in.
   */
  async function renderDeleteItemContainer() {
    let id = item.data.id;
    if (!deleteItemContainer) return;
    deleteItemContainer.innerHTML = `<button id="delete-listing-btn" class="bg-cta border-2 border-cta hover:bg-cta-hover text-white px-3 py-2 rounded">Delete listing</button>`;
    const editItemContainer = document.getElementById("edit-item-container");
    if (editItemContainer) {
      // Use an anchor so navigation works without extra JS; include the listing id as a query param.
      const editHref = `/auctions/edit.html?id=${encodeURIComponent(id)}`;
      editItemContainer.innerHTML = `<a id="edit-listing-btn" href="${escapeHtml(editHref)}" class="border-2 border-cta text-text-primary bg-transparent px-3 py-2 rounded hover:bg-cta hover:text-white focus:outline-none focus:ring-2 focus:ring-cta">Edit listing</a>`;
    }
    const btn = deleteItemContainer.querySelector("#delete-listing-btn");
    if (btn) {
      btn.addEventListener("click", async () => {
        const confirmed = await confirmModal(
          "Confirm delete",
          "Are you sure you want to delete this listing?\nThis action cannot be undone.",
        );
        if (!confirmed) return;
        try {
          const response = await deleteListing(id);
          if (response) {
            window.location.href = "/auctions/";
          } else {
            displayMessage("Error", "Failed to delete listing.");
          }
        } catch (err) {
          console.error(err);
          displayMessage(
            "Error",
            "Error deleting listing. See console for details.",
          );
        }
      });
    }
  }
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatAge(isoDate) {
  if (!isoDate) return "";
  const then = new Date(isoDate).getTime();
  if (Number.isNaN(then)) return "";
  const now = Date.now();
  const diffSec = Math.floor((now - then) / 1000);
  if (diffSec < 60) return "just now";
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} minute${diffMin === 1 ? "" : "s"} ago`;
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24)
    return `${diffHours} hour${diffHours === 1 ? "" : "s"} ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays} day${diffDays === 1 ? "" : "s"} ago`;
}

function formatRemaining(isoDate) {
  if (!isoDate) return "";
  const then = new Date(isoDate).getTime();
  if (Number.isNaN(then)) return "";
  const now = Date.now();
  let diffSec = Math.floor((then - now) / 1000);
  if (diffSec <= 0) return "ended";
  const days = Math.floor(diffSec / 86400);
  diffSec -= days * 86400;
  const hours = Math.floor(diffSec / 3600);
  diffSec -= hours * 3600;
  const minutes = Math.floor(diffSec / 60);
  return `${days} day${days === 1 ? "" : "s"}  ${hours} hour${hours === 1 ? "" : "s"}  ${minutes} minute${minutes === 1 ? "" : "s"}`;
}

function isSellerCurrentUser(seller) {
  try {
    const profile = load("profile");
    const currentProfileName = profile?.name || null;
    return seller && currentProfileName && seller === currentProfileName;
  } catch {
    return false;
  }
}
