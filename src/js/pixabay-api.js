import axios from "axios";

export const getImagesByQuery = query => {
    return axios.get("https://pixabay.com/api/", {
        params: {
            key: "53600015-5f1ba847ab2f19cbbd3287585",
            q: query,
            image_type: "photo",
            orientation: "horizontal",
            safesearch: true,
        }
    })
        .then(response => {
            return response.data.hits;
        })
        .catch(error => {
            console.log("Error:", error);
            return [];
        });
}