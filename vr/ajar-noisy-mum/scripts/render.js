import { html, render } from "lighterhtml";
import { renderMeta } from "../templates/meta.js";
import { renderHeader } from "../templates/header.js";
import { renderLinks } from "../templates/links.js";
import { renderFooter } from "../templates/footer.js";
import { renderSocialIcons } from "../templates/social.js";

const head = document.getElementsByTagName("head")[0];
head.appendChild(renderMeta);

const contentDiv = document.getElementById("content");

const sections = [renderHeader, renderLinks, renderSocialIcons, renderFooter];

sections.forEach((section) => contentDiv.appendChild(section));
