import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";

import { getImagesByQuery } from './js/pixabay-api';
import { createGallery } from './js/render-functions';
import { clearGallery } from "./js/render-functions";
import { showLoader, hideLoader } from "./js/render-functions";

const form = document.querySelector("form");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearGallery();
    showLoader();

    const query = form.elements['search-text'].value;
    if (!query.trim()) {
        iziToast.show({ message: "Type something!" });
        return;
    }

    getImagesByQuery(query)
        .then(images => {
            if (!images.length) {
                iziToast.show({ message: "Sorry, there are no images matching your search query. Please try again!" });
                return;
            }
            createGallery(images);
        })
        .catch(() => {
            iziToast.show({ message: "Something went wrong. Try again!" });
        })
        .finally(() => {
            hideLoader();
        });
});