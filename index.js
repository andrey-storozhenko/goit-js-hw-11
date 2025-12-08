import{a as m,S as d,i as l}from"./assets/vendor-Cq7ZUixy.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))n(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function s(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(e){if(e.ep)return;e.ep=!0;const r=s(e);fetch(e.href,r)}})();const f=a=>m.get("https://pixabay.com/api/",{params:{key:"53600015-5f1ba847ab2f19cbbd3287585",q:a,image_type:"photo",orientation:"horizontal",safesearch:!0}}).then(t=>t.data.hits).catch(t=>(console.log("Error:",t),[])),u=document.querySelector(".gallery"),o=document.querySelector(".loader");let p=new d(".gallery a",{captionsData:"alt"});const g=a=>{const t=a.map(s=>`<li class="item-gallery">
                    <a href=${s.largeImageURL}>
                        <img src=${s.webformatURL} alt=${s.tags} />
                    </a>
                    <ul class="stats">
                        <li class="item-stats">
                            <p class="text-stats">Likes</p>
                            <p class="info-stats">${s.likes}</p>
                        </li>
                        <li class="item-stats">
                            <p class="text-stats">Views</p>
                            <p class="info-stats">${s.views}</p>
                        </li>
                        <li class="item-stats">
                            <p class="text-stats">Comments</p>
                            <p class="info-stats">${s.comments}</p>
                        </li>
                        <li class="item-stats">
                            <p class="text-stats">Downloads</p>
                            <p class="info-stats">${s.downloads}</p>
                        </li>
                    </ul>
                </li>`).join("");u.insertAdjacentHTML("afterbegin",t),p.refresh()};function y(){u.innerHTML=""}function h(){o.classList.add("showLoader"),o.classList.remove("hideLoader")}function L(){o.classList.remove("showLoader"),o.classList.add("hideLoader")}const c=document.querySelector("form");c.addEventListener("submit",a=>{a.preventDefault(),y(),h();const t=c.elements["search-text"].value;if(!t.trim()){l.show({message:"Type something!"});return}f(t).then(s=>{if(!s.length){l.show({message:"Sorry, there are no images matching your search query. Please try again!"});return}g(s)}).catch(()=>{l.show({message:"Something went wrong. Try again!"})}).finally(()=>{L()})});
//# sourceMappingURL=index.js.map
