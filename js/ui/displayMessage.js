import { createBaseModal } from "./baseModal.js";

/**
 * Displays a modal message using the base modal system.
 * @param {string} title - The title of the message.
 * @param {string} message - The message content.
 */
export function displayMessage(title, message) {
  return new Promise((resolve) => {
    const modal = createBaseModal({ onClose: resolve }, (onSubmit, close) => {
      const wrapper = document.createElement("div");
      const titleEl = document.createElement("h2");
      titleEl.textContent = title;
      titleEl.className = "text-lg font-semibold mb-2 text-center";
      const msgEl = document.createElement("p");
      msgEl.className = "mb-4 text-center whitespace-pre-line";
      msgEl.textContent = message;
      const okBtn = document.createElement("button");
      okBtn.textContent = "OK";
      okBtn.className =
        "px-4 py-2 rounded btn-primary text-sm hover:btn-primary:hover mx-auto block";
      okBtn.addEventListener("click", close);
      wrapper.appendChild(titleEl);
      wrapper.appendChild(msgEl);
      wrapper.appendChild(okBtn);
      return [wrapper];
    });
    modal.openModal();
  });
}
