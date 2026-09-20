/* empty css                      */import{a as p,S as d,i as l}from"./assets/vendor-B4VkUtbg.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))s(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const a of t.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function i(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function s(e){if(e.ep)return;e.ep=!0;const t=i(e);fetch(e.href,t)}})();const m="https://pixabay.com/api/",g="57667249-14f1ef6221ae19d0d12b03187";function y(o){const r={key:g,q:o,image_type:"photo",orientation:"horizontal",safesearch:!0};return p.get(m,{params:r}).then(i=>i.data)}const n=document.querySelector(".gallery"),c=document.querySelector(".loader"),h=new d(".gallery a",{captionsData:"alt",captionDelay:250});function L(o){const r=o.map(({webformatURL:i,largeImageURL:s,tags:e,likes:t,views:a,comments:u,downloads:f})=>`
      <li class="gallery-item">
        <a class="gallery-link" href="${s}">
          <img
            class="gallery-image"
            src="${i}"
            alt="${e}"
            loading="lazy"
          />
        </a>
        <ul class="gallery-info">
          <li>
            <p class="info-label">Likes</p>
            <p class="info-value">${t}</p>
          </li>
          <li>
            <p class="info-label">Views</p>
            <p class="info-value">${a}</p>
          </li>
          <li>
            <p class="info-label">Comments</p>
            <p class="info-value">${u}</p>
          </li>
          <li>
            <p class="info-label">Downloads</p>
            <p class="info-value">${f}</p>
          </li>
        </ul>
      </li>
    `).join("");n.insertAdjacentHTML("beforeend",r),h.refresh()}function b(){n.innerHTML=""}function S(){c.classList.remove("is-hidden")}function q(){c.classList.add("is-hidden")}const v=document.querySelector(".form");v.addEventListener("submit",w);function w(o){o.preventDefault();const r=o.target.elements["search-text"].value.trim();if(!r){l.warning({title:"Warning",message:"Please enter a search query.",position:"topRight"});return}b(),S(),y(r).then(i=>{const s=i.hits;if(s.length===0){l.info({title:"No results",message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}L(s)}).catch(()=>{l.error({title:"Error",message:"Something went wrong. Please try again later.",position:"topRight"})}).finally(()=>{q(),o.target.reset()})}
//# sourceMappingURL=index.js.map
