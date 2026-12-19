import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { renderToString } from "react-dom/server";
import { useLocation, Link, useSearchParams, NavLink, useNavigationType, StaticRouter } from "react-router-dom";
import { useEffect, Children, useRef, useSyncExternalStore, useState, useCallback } from "react";
import { X, ArrowUpRight, List, ArrowDown, ArrowLeft, SquaresFour, Rows, ArrowRight, Pause, Play, Printer, Check, Copy, ArrowUp } from "@phosphor-icons/react";
const base = "/portfolio/";
const origin = "https://albertoscalia.github.io";
const indexable = true;
const email = "albscalia@gmail.com";
const cv = "Alberto-Scalia-CV.pdf";
const social = [{ "name": "LinkedIn", "href": "https://www.linkedin.com/in/alberto-scalia/" }, { "name": "Behance", "href": "https://www.behance.net/albescalia" }, { "name": "GitHub", "href": "https://github.com/AlbertoScalia" }];
const emailjs = null;
const year = 2026;
const media = /* @__PURE__ */ JSON.parse('{"cover-project1.webp":{"src":"/portfolio/assets/images/cover-project1.webp","width":4000,"height":2250,"webp":"/portfolio/generated/cover-project1-400.webp 400w, /portfolio/generated/cover-project1-800.webp 800w, /portfolio/generated/cover-project1-1280.webp 1280w, /portfolio/generated/cover-project1-1920.webp 1920w, /portfolio/generated/cover-project1-2048.webp 2048w","avif":"/portfolio/generated/cover-project1-400.avif 400w, /portfolio/generated/cover-project1-800.avif 800w, /portfolio/generated/cover-project1-1280.avif 1280w, /portfolio/generated/cover-project1-1920.avif 1920w, /portfolio/generated/cover-project1-2048.avif 2048w","alt":"Isola Bio logo over a field of wheat."},"cover-project2.webp":{"src":"/portfolio/assets/images/cover-project2.webp","width":4000,"height":2250,"webp":"/portfolio/generated/cover-project2-400.webp 400w, /portfolio/generated/cover-project2-800.webp 800w, /portfolio/generated/cover-project2-1280.webp 1280w, /portfolio/generated/cover-project2-1920.webp 1920w, /portfolio/generated/cover-project2-2048.webp 2048w","avif":"/portfolio/generated/cover-project2-400.avif 400w, /portfolio/generated/cover-project2-800.avif 800w, /portfolio/generated/cover-project2-1280.avif 1280w, /portfolio/generated/cover-project2-1920.avif 1920w, /portfolio/generated/cover-project2-2048.avif 2048w","alt":"Glacier travel app screens under a teal title treatment."},"cover-project3.webp":{"src":"/portfolio/assets/images/cover-project3.webp","width":4000,"height":2250,"webp":"/portfolio/generated/cover-project3-400.webp 400w, /portfolio/generated/cover-project3-800.webp 800w, /portfolio/generated/cover-project3-1280.webp 1280w, /portfolio/generated/cover-project3-1920.webp 1920w, /portfolio/generated/cover-project3-2048.webp 2048w","avif":"/portfolio/generated/cover-project3-400.avif 400w, /portfolio/generated/cover-project3-800.avif 800w, /portfolio/generated/cover-project3-1280.avif 1280w, /portfolio/generated/cover-project3-1920.avif 1920w, /portfolio/generated/cover-project3-2048.avif 2048w","alt":"White Forward masthead on a textured orange field."},"cover-project4.webp":{"src":"/portfolio/assets/images/cover-project4.webp","width":4000,"height":2500,"webp":"/portfolio/generated/cover-project4-400.webp 400w, /portfolio/generated/cover-project4-800.webp 800w, /portfolio/generated/cover-project4-1280.webp 1280w, /portfolio/generated/cover-project4-1920.webp 1920w, /portfolio/generated/cover-project4-2048.webp 2048w","avif":"/portfolio/generated/cover-project4-400.avif 400w, /portfolio/generated/cover-project4-800.avif 800w, /portfolio/generated/cover-project4-1280.avif 1280w, /portfolio/generated/cover-project4-1920.avif 1920w, /portfolio/generated/cover-project4-2048.avif 2048w","alt":"White lay0ut magazine wordmark on a blue photographic background."},"cover-project5.webp":{"src":"/portfolio/assets/images/cover-project5.webp","width":4000,"height":2500,"webp":"/portfolio/generated/cover-project5-400.webp 400w, /portfolio/generated/cover-project5-800.webp 800w, /portfolio/generated/cover-project5-1280.webp 1280w, /portfolio/generated/cover-project5-1920.webp 1920w, /portfolio/generated/cover-project5-2048.webp 2048w","avif":"/portfolio/generated/cover-project5-400.avif 400w, /portfolio/generated/cover-project5-800.avif 800w, /portfolio/generated/cover-project5-1280.avif 1280w, /portfolio/generated/cover-project5-1920.avif 1920w, /portfolio/generated/cover-project5-2048.avif 2048w","alt":"Bilingual title of Le chitarre del Pedrollo over the wood grain of a guitar."},"cover-project6.webp":{"src":"/portfolio/assets/images/cover-project6.webp","width":4000,"height":2500,"webp":"/portfolio/generated/cover-project6-400.webp 400w, /portfolio/generated/cover-project6-800.webp 800w, /portfolio/generated/cover-project6-1280.webp 1280w, /portfolio/generated/cover-project6-1920.webp 1920w, /portfolio/generated/cover-project6-2048.webp 2048w","avif":"/portfolio/generated/cover-project6-400.avif 400w, /portfolio/generated/cover-project6-800.avif 800w, /portfolio/generated/cover-project6-1280.avif 1280w, /portfolio/generated/cover-project6-1920.avif 1920w, /portfolio/generated/cover-project6-2048.avif 2048w","alt":"Flacowski wordmark over a diagonal grid of book covers."},"cover-project7.webp":{"src":"/portfolio/assets/images/cover-project7.webp","width":4000,"height":2250,"webp":"/portfolio/generated/cover-project7-400.webp 400w, /portfolio/generated/cover-project7-800.webp 800w, /portfolio/generated/cover-project7-1280.webp 1280w, /portfolio/generated/cover-project7-1920.webp 1920w, /portfolio/generated/cover-project7-2048.webp 2048w","avif":"/portfolio/generated/cover-project7-400.avif 400w, /portfolio/generated/cover-project7-800.avif 800w, /portfolio/generated/cover-project7-1280.avif 1280w, /portfolio/generated/cover-project7-1920.avif 1920w, /portfolio/generated/cover-project7-2048.avif 2048w","alt":"Cassandra lettering superimposed on a dark installation photograph."},"cover-project8.webp":{"src":"/portfolio/assets/images/cover-project8.webp","width":4000,"height":2500,"webp":"/portfolio/generated/cover-project8-400.webp 400w, /portfolio/generated/cover-project8-800.webp 800w, /portfolio/generated/cover-project8-1280.webp 1280w, /portfolio/generated/cover-project8-1920.webp 1920w, /portfolio/generated/cover-project8-2048.webp 2048w","avif":"/portfolio/generated/cover-project8-400.avif 400w, /portfolio/generated/cover-project8-800.avif 800w, /portfolio/generated/cover-project8-1280.avif 1280w, /portfolio/generated/cover-project8-1920.avif 1920w, /portfolio/generated/cover-project8-2048.avif 2048w","alt":"Teal Sócrates festival identity with a football motif on yellow."},"cover-project9.webp":{"src":"/portfolio/assets/images/cover-project9.webp","width":4000,"height":2500,"webp":"/portfolio/generated/cover-project9-400.webp 400w, /portfolio/generated/cover-project9-800.webp 800w, /portfolio/generated/cover-project9-1280.webp 1280w, /portfolio/generated/cover-project9-1920.webp 1920w, /portfolio/generated/cover-project9-2048.webp 2048w","avif":"/portfolio/generated/cover-project9-400.avif 400w, /portfolio/generated/cover-project9-800.avif 800w, /portfolio/generated/cover-project9-1280.avif 1280w, /portfolio/generated/cover-project9-1920.avif 1920w, /portfolio/generated/cover-project9-2048.avif 2048w","alt":"Life Electronics lettering over red and white catalogue spreads."},"cover-project10.webp":{"src":"/portfolio/assets/images/cover-project10.webp","width":4000,"height":2500,"webp":"/portfolio/generated/cover-project10-400.webp 400w, /portfolio/generated/cover-project10-800.webp 800w, /portfolio/generated/cover-project10-1280.webp 1280w, /portfolio/generated/cover-project10-1920.webp 1920w, /portfolio/generated/cover-project10-2048.webp 2048w","avif":"/portfolio/generated/cover-project10-400.avif 400w, /portfolio/generated/cover-project10-800.avif 800w, /portfolio/generated/cover-project10-1280.avif 1280w, /portfolio/generated/cover-project10-1920.avif 1920w, /portfolio/generated/cover-project10-2048.avif 2048w","alt":"Exhibition title in white over a dark halftone portrait."},"detail1.webp":{"src":"/portfolio/assets/images/detail1.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail1-400.webp 400w, /portfolio/generated/detail1-800.webp 800w, /portfolio/generated/detail1-1280.webp 1280w, /portfolio/generated/detail1-1920.webp 1920w, /portfolio/generated/detail1-2048.webp 2048w","avif":"/portfolio/generated/detail1-400.avif 400w, /portfolio/generated/detail1-800.avif 800w, /portfolio/generated/detail1-1280.avif 1280w, /portfolio/generated/detail1-1920.avif 1920w, /portfolio/generated/detail1-2048.avif 2048w","alt":"Isola Bio discovery board with survey charts and a competitor comparison."},"detail2.webp":{"src":"/portfolio/assets/images/detail2.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail2-400.webp 400w, /portfolio/generated/detail2-800.webp 800w, /portfolio/generated/detail2-1280.webp 1280w, /portfolio/generated/detail2-1920.webp 1920w, /portfolio/generated/detail2-2048.webp 2048w","avif":"/portfolio/generated/detail2-400.avif 400w, /portfolio/generated/detail2-800.avif 800w, /portfolio/generated/detail2-1280.avif 1280w, /portfolio/generated/detail2-1920.avif 1920w, /portfolio/generated/detail2-2048.avif 2048w","alt":"Navigation hierarchy and wireframe sequences for the online shop."},"detail3.webp":{"src":"/portfolio/assets/images/detail3.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail3-400.webp 400w, /portfolio/generated/detail3-800.webp 800w, /portfolio/generated/detail3-1280.webp 1280w, /portfolio/generated/detail3-1920.webp 1920w, /portfolio/generated/detail3-2048.webp 2048w","avif":"/portfolio/generated/detail3-400.avif 400w, /portfolio/generated/detail3-800.avif 800w, /portfolio/generated/detail3-1280.avif 1280w, /portfolio/generated/detail3-1920.avif 1920w, /portfolio/generated/detail3-2048.avif 2048w","alt":"Design system reference with type samples, colour scales and reusable components."},"detail4.webp":{"src":"/portfolio/assets/images/detail4.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail4-400.webp 400w, /portfolio/generated/detail4-800.webp 800w, /portfolio/generated/detail4-1280.webp 1280w, /portfolio/generated/detail4-1920.webp 1920w, /portfolio/generated/detail4-2048.webp 2048w","avif":"/portfolio/generated/detail4-400.avif 400w, /portfolio/generated/detail4-800.avif 800w, /portfolio/generated/detail4-1280.avif 1280w, /portfolio/generated/detail4-1920.avif 1920w, /portfolio/generated/detail4-2048.avif 2048w","alt":"Annotated shopping flow and summary of the moderated usability tests."},"detail5.webp":{"src":"/portfolio/assets/images/detail5.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail5-400.webp 400w, /portfolio/generated/detail5-800.webp 800w, /portfolio/generated/detail5-1280.webp 1280w, /portfolio/generated/detail5-1920.webp 1920w, /portfolio/generated/detail5-2048.webp 2048w","avif":"/portfolio/generated/detail5-400.avif 400w, /portfolio/generated/detail5-800.avif 800w, /portfolio/generated/detail5-1280.avif 1280w, /portfolio/generated/detail5-1920.avif 1920w, /portfolio/generated/detail5-2048.avif 2048w","alt":"Desktop and mobile views of the shop against a wheat field."},"detail6.webp":{"src":"/portfolio/assets/images/detail6.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail6-400.webp 400w, /portfolio/generated/detail6-800.webp 800w, /portfolio/generated/detail6-1280.webp 1280w, /portfolio/generated/detail6-1920.webp 1920w, /portfolio/generated/detail6-2048.webp 2048w","avif":"/portfolio/generated/detail6-400.avif 400w, /portfolio/generated/detail6-800.avif 800w, /portfolio/generated/detail6-1280.avif 1280w, /portfolio/generated/detail6-1920.avif 1920w, /portfolio/generated/detail6-2048.avif 2048w","alt":"Glacier user research charts and two persona boards."},"detail7.webp":{"src":"/portfolio/assets/images/detail7.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail7-400.webp 400w, /portfolio/generated/detail7-800.webp 800w, /portfolio/generated/detail7-1280.webp 1280w, /portfolio/generated/detail7-1920.webp 1920w, /portfolio/generated/detail7-2048.webp 2048w","avif":"/portfolio/generated/detail7-400.avif 400w, /portfolio/generated/detail7-800.avif 800w, /portfolio/generated/detail7-1280.avif 1280w, /portfolio/generated/detail7-1920.avif 1920w, /portfolio/generated/detail7-2048.avif 2048w","alt":"App navigation diagrams alongside initial sketches and wireframes."},"detail8.webp":{"src":"/portfolio/assets/images/detail8.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail8-400.webp 400w, /portfolio/generated/detail8-800.webp 800w, /portfolio/generated/detail8-1280.webp 1280w, /portfolio/generated/detail8-1920.webp 1920w, /portfolio/generated/detail8-2048.webp 2048w","avif":"/portfolio/generated/detail8-400.avif 400w, /portfolio/generated/detail8-800.avif 800w, /portfolio/generated/detail8-1280.avif 1280w, /portfolio/generated/detail8-1920.avif 1920w, /portfolio/generated/detail8-2048.avif 2048w","alt":"Green colour scales, icons and interface components for Glacier."},"detail9.webp":{"src":"/portfolio/assets/images/detail9.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail9-400.webp 400w, /portfolio/generated/detail9-800.webp 800w, /portfolio/generated/detail9-1280.webp 1280w, /portfolio/generated/detail9-1920.webp 1920w, /portfolio/generated/detail9-2048.webp 2048w","avif":"/portfolio/generated/detail9-400.avif 400w, /portfolio/generated/detail9-800.avif 800w, /portfolio/generated/detail9-1280.avif 1280w, /portfolio/generated/detail9-1920.avif 1920w, /portfolio/generated/detail9-2048.avif 2048w","alt":"Angled grid of phones showing the expedition feed and destination pages."},"detail10.webp":{"src":"/portfolio/assets/images/detail10.webp","width":8000,"height":4500,"webp":"/portfolio/generated/detail10-400.webp 400w, /portfolio/generated/detail10-800.webp 800w, /portfolio/generated/detail10-1280.webp 1280w, /portfolio/generated/detail10-1920.webp 1920w, /portfolio/generated/detail10-2048.webp 2048w","avif":"/portfolio/generated/detail10-400.avif 400w, /portfolio/generated/detail10-800.avif 800w, /portfolio/generated/detail10-1280.avif 1280w, /portfolio/generated/detail10-1920.avif 1920w, /portfolio/generated/detail10-2048.avif 2048w","alt":"Eight Forward covers in two rows, each with a distinct colour and vertical title."},"detail11.webp":{"src":"/portfolio/assets/images/detail11.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail11-400.webp 400w, /portfolio/generated/detail11-800.webp 800w, /portfolio/generated/detail11-1280.webp 1280w, /portfolio/generated/detail11-1920.webp 1920w, /portfolio/generated/detail11-2048.webp 2048w","avif":"/portfolio/generated/detail11-400.avif 400w, /portfolio/generated/detail11-800.avif 800w, /portfolio/generated/detail11-1280.avif 1280w, /portfolio/generated/detail11-1920.avif 1920w, /portfolio/generated/detail11-2048.avif 2048w","alt":"Forward spread combining a headline about the future with green and red charts."},"detail12.webp":{"src":"/portfolio/assets/images/detail12.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail12-400.webp 400w, /portfolio/generated/detail12-800.webp 800w, /portfolio/generated/detail12-1280.webp 1280w, /portfolio/generated/detail12-1920.webp 1920w, /portfolio/generated/detail12-2048.webp 2048w","avif":"/portfolio/generated/detail12-400.avif 400w, /portfolio/generated/detail12-800.avif 800w, /portfolio/generated/detail12-1280.avif 1280w, /portfolio/generated/detail12-1920.avif 1920w, /portfolio/generated/detail12-2048.avif 2048w","alt":"Two-page feature on pharmaceutical spending with a red headline and line chart."},"detail13.webp":{"src":"/portfolio/assets/images/detail13.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail13-400.webp 400w, /portfolio/generated/detail13-800.webp 800w, /portfolio/generated/detail13-1280.webp 1280w, /portfolio/generated/detail13-1920.webp 1920w, /portfolio/generated/detail13-2048.webp 2048w","avif":"/portfolio/generated/detail13-400.avif 400w, /portfolio/generated/detail13-800.avif 800w, /portfolio/generated/detail13-1280.avif 1280w, /portfolio/generated/detail13-1920.avif 1920w, /portfolio/generated/detail13-2048.avif 2048w","alt":"Facing articles with orange and blue headlines and highlighted quotations."},"detail14.webp":{"src":"/portfolio/assets/images/detail14.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail14-400.webp 400w, /portfolio/generated/detail14-800.webp 800w, /portfolio/generated/detail14-1280.webp 1280w, /portfolio/generated/detail14-1920.webp 1920w, /portfolio/generated/detail14-2048.webp 2048w","avif":"/portfolio/generated/detail14-400.avif 400w, /portfolio/generated/detail14-800.avif 800w, /portfolio/generated/detail14-1280.avif 1280w, /portfolio/generated/detail14-1920.avif 1920w, /portfolio/generated/detail14-2048.avif 2048w","alt":"Close-up of the print grid and a yellow-to-red timeline."},"detail15.webp":{"src":"/portfolio/assets/images/detail15.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail15-400.webp 400w, /portfolio/generated/detail15-800.webp 800w, /portfolio/generated/detail15-1280.webp 1280w, /portfolio/generated/detail15-1920.webp 1920w, /portfolio/generated/detail15-2048.webp 2048w","avif":"/portfolio/generated/detail15-400.avif 400w, /portfolio/generated/detail15-800.avif 800w, /portfolio/generated/detail15-1280.avif 1280w, /portfolio/generated/detail15-1920.avif 1920w, /portfolio/generated/detail15-2048.avif 2048w","alt":"Three lay0ut magazine covers arranged on a blue background."},"detail16.webp":{"src":"/portfolio/assets/images/detail16.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail16-400.webp 400w, /portfolio/generated/detail16-800.webp 800w, /portfolio/generated/detail16-1280.webp 1280w, /portfolio/generated/detail16-1920.webp 1920w, /portfolio/generated/detail16-2048.webp 2048w","avif":"/portfolio/generated/detail16-400.avif 400w, /portfolio/generated/detail16-800.avif 800w, /portfolio/generated/detail16-1280.avif 1280w, /portfolio/generated/detail16-1920.avif 1920w, /portfolio/generated/detail16-2048.avif 2048w","alt":"Photographic cover alongside a spread pairing a single column of text with an illustration."},"detail17.webp":{"src":"/portfolio/assets/images/detail17.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail17-400.webp 400w, /portfolio/generated/detail17-800.webp 800w, /portfolio/generated/detail17-1280.webp 1280w, /portfolio/generated/detail17-1920.webp 1920w, /portfolio/generated/detail17-2048.webp 2048w","avif":"/portfolio/generated/detail17-400.avif 400w, /portfolio/generated/detail17-800.avif 800w, /portfolio/generated/detail17-1280.avif 1280w, /portfolio/generated/detail17-1920.avif 1920w, /portfolio/generated/detail17-2048.avif 2048w","alt":"Cover and interior spread with oversized black type and a multicolour image."},"detail18.webp":{"src":"/portfolio/assets/images/detail18.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail18-400.webp 400w, /portfolio/generated/detail18-800.webp 800w, /portfolio/generated/detail18-1280.webp 1280w, /portfolio/generated/detail18-1920.webp 1920w, /portfolio/generated/detail18-2048.webp 2048w","avif":"/portfolio/generated/detail18-400.avif 400w, /portfolio/generated/detail18-800.avif 800w, /portfolio/generated/detail18-1280.avif 1280w, /portfolio/generated/detail18-1920.avif 1920w, /portfolio/generated/detail18-2048.avif 2048w","alt":"Pale blue cover and an interior layout with a cyan image and bold headline."},"detail19.webp":{"src":"/portfolio/assets/images/detail19.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail19-400.webp 400w, /portfolio/generated/detail19-800.webp 800w, /portfolio/generated/detail19-1280.webp 1280w, /portfolio/generated/detail19-1920.webp 1920w, /portfolio/generated/detail19-2048.webp 2048w","avif":"/portfolio/generated/detail19-400.avif 400w, /portfolio/generated/detail19-800.avif 800w, /portfolio/generated/detail19-1280.avif 1280w, /portfolio/generated/detail19-1920.avif 1920w, /portfolio/generated/detail19-2048.avif 2048w","alt":"Wood-grain guitar book cover and open spread with instrument photographs and captions."},"detail20.webp":{"src":"/portfolio/assets/images/detail20.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail20-400.webp 400w, /portfolio/generated/detail20-800.webp 800w, /portfolio/generated/detail20-1280.webp 1280w, /portfolio/generated/detail20-1920.webp 1920w, /portfolio/generated/detail20-2048.webp 2048w","avif":"/portfolio/generated/detail20-400.avif 400w, /portfolio/generated/detail20-800.avif 800w, /portfolio/generated/detail20-1280.avif 1280w, /portfolio/generated/detail20-1920.avif 1920w, /portfolio/generated/detail20-2048.avif 2048w","alt":"Sample interior pages and a grid of Flacowski covers on purple wood."},"detail21.webp":{"src":"/portfolio/assets/images/detail21.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail21-400.webp 400w, /portfolio/generated/detail21-800.webp 800w, /portfolio/generated/detail21-1280.webp 1280w, /portfolio/generated/detail21-1920.webp 1920w, /portfolio/generated/detail21-2048.webp 2048w","avif":"/portfolio/generated/detail21-400.avif 400w, /portfolio/generated/detail21-800.avif 800w, /portfolio/generated/detail21-1280.avif 1280w, /portfolio/generated/detail21-1920.avif 1920w, /portfolio/generated/detail21-2048.avif 2048w","alt":"Cassandra identity and folded poster design over a dark installation view."},"detail22.webp":{"src":"/portfolio/assets/images/detail22.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail22-400.webp 400w, /portfolio/generated/detail22-800.webp 800w, /portfolio/generated/detail22-1280.webp 1280w, /portfolio/generated/detail22-1920.webp 1920w, /portfolio/generated/detail22-2048.webp 2048w","avif":"/portfolio/generated/detail22-400.avif 400w, /portfolio/generated/detail22-800.avif 800w, /portfolio/generated/detail22-1280.avif 1280w, /portfolio/generated/detail22-1920.avif 1920w, /portfolio/generated/detail22-2048.avif 2048w","alt":"Two views of the folded programme showing text panels and the photographic front."},"detail23.webp":{"src":"/portfolio/assets/images/detail23.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail23-400.webp 400w, /portfolio/generated/detail23-800.webp 800w, /portfolio/generated/detail23-1280.webp 1280w, /portfolio/generated/detail23-1920.webp 1920w, /portfolio/generated/detail23-2048.webp 2048w","avif":"/portfolio/generated/detail23-400.avif 400w, /portfolio/generated/detail23-800.avif 800w, /portfolio/generated/detail23-1280.avif 1280w, /portfolio/generated/detail23-1920.avif 1920w, /portfolio/generated/detail23-2048.avif 2048w","alt":"Sócrates logo beside the yellow and teal football festival poster."},"detail24.webp":{"src":"/portfolio/assets/images/detail24.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail24-400.webp 400w, /portfolio/generated/detail24-800.webp 800w, /portfolio/generated/detail24-1280.webp 1280w, /portfolio/generated/detail24-1920.webp 1920w, /portfolio/generated/detail24-2048.webp 2048w","avif":"/portfolio/generated/detail24-400.avif 400w, /portfolio/generated/detail24-800.avif 800w, /portfolio/generated/detail24-1280.avif 1280w, /portfolio/generated/detail24-1920.avif 1920w, /portfolio/generated/detail24-2048.avif 2048w","alt":"Festival programme with a green portrait, event schedule and football illustration."},"detail25.webp":{"src":"/portfolio/assets/images/detail25.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail25-400.webp 400w, /portfolio/generated/detail25-800.webp 800w, /portfolio/generated/detail25-1280.webp 1280w, /portfolio/generated/detail25-1920.webp 1920w, /portfolio/generated/detail25-2048.webp 2048w","avif":"/portfolio/generated/detail25-400.avif 400w, /portfolio/generated/detail25-800.avif 800w, /portfolio/generated/detail25-1280.avif 1280w, /portfolio/generated/detail25-1920.avif 1920w, /portfolio/generated/detail25-2048.avif 2048w","alt":"Life Electronics printed brochures and red-framed technical sheets."},"detail26.webp":{"src":"/portfolio/assets/images/detail26.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail26-400.webp 400w, /portfolio/generated/detail26-800.webp 800w, /portfolio/generated/detail26-1280.webp 1280w, /portfolio/generated/detail26-1920.webp 1920w, /portfolio/generated/detail26-2048.webp 2048w","avif":"/portfolio/generated/detail26-400.avif 400w, /portfolio/generated/detail26-800.avif 800w, /portfolio/generated/detail26-1280.avif 1280w, /portfolio/generated/detail26-1920.avif 1920w, /portfolio/generated/detail26-2048.avif 2048w","alt":"Stacked Life product packaging and a technical device box."},"detail27.webp":{"src":"/portfolio/assets/images/detail27.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail27-400.webp 400w, /portfolio/generated/detail27-800.webp 800w, /portfolio/generated/detail27-1280.webp 1280w, /portfolio/generated/detail27-1920.webp 1920w, /portfolio/generated/detail27-2048.webp 2048w","avif":"/portfolio/generated/detail27-400.avif 400w, /portfolio/generated/detail27-800.avif 800w, /portfolio/generated/detail27-1280.avif 1280w, /portfolio/generated/detail27-1920.avif 1920w, /portfolio/generated/detail27-2048.avif 2048w","alt":"Black, white and red exhibition wordmark with monochrome variations."},"detail28.webp":{"src":"/portfolio/assets/images/detail28.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail28-400.webp 400w, /portfolio/generated/detail28-800.webp 800w, /portfolio/generated/detail28-1280.webp 1280w, /portfolio/generated/detail28-1920.webp 1920w, /portfolio/generated/detail28-2048.webp 2048w","avif":"/portfolio/generated/detail28-400.avif 400w, /portfolio/generated/detail28-800.avif 800w, /portfolio/generated/detail28-1280.avif 1280w, /portfolio/generated/detail28-1920.avif 1920w, /portfolio/generated/detail28-2048.avif 2048w","alt":"Dark exhibition poster with a halftone portrait in a red street frame."},"detail29.webp":{"src":"/portfolio/assets/images/detail29.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail29-400.webp 400w, /portfolio/generated/detail29-800.webp 800w, /portfolio/generated/detail29-1280.webp 1280w, /portfolio/generated/detail29-1920.webp 1920w, /portfolio/generated/detail29-2048.webp 2048w","avif":"/portfolio/generated/detail29-400.avif 400w, /portfolio/generated/detail29-800.avif 800w, /portfolio/generated/detail29-1280.avif 1280w, /portfolio/generated/detail29-1920.avif 1920w, /portfolio/generated/detail29-2048.avif 2048w","alt":"Exhibition banners, signboards and printed stationery shown in elevation."},"Logo1.webp":{"src":"/portfolio/assets/images/Logo1.webp","width":300,"height":60,"webp":"/portfolio/generated/Logo1-300.webp 300w","avif":"/portfolio/generated/Logo1-300.avif 300w","alt":""},"Logo2.webp":{"src":"/portfolio/assets/images/Logo2.webp","width":701,"height":225,"webp":"/portfolio/generated/Logo2-400.webp 400w, /portfolio/generated/Logo2-701.webp 701w","avif":"/portfolio/generated/Logo2-400.avif 400w, /portfolio/generated/Logo2-701.avif 701w","alt":""},"Logo3.webp":{"src":"/portfolio/assets/images/Logo3.webp","width":500,"height":52,"webp":"/portfolio/generated/Logo3-400.webp 400w, /portfolio/generated/Logo3-500.webp 500w","avif":"/portfolio/generated/Logo3-400.avif 400w, /portfolio/generated/Logo3-500.avif 500w","alt":""},"Logo4.webp":{"src":"/portfolio/assets/images/Logo4.webp","width":534,"height":200,"webp":"/portfolio/generated/Logo4-400.webp 400w, /portfolio/generated/Logo4-534.webp 534w","avif":"/portfolio/generated/Logo4-400.avif 400w, /portfolio/generated/Logo4-534.avif 534w","alt":""},"Logo5.webp":{"src":"/portfolio/assets/images/Logo5.webp","width":400,"height":134,"webp":"/portfolio/generated/Logo5-400.webp 400w","avif":"/portfolio/generated/Logo5-400.avif 400w","alt":""},"Logo6.webp":{"src":"/portfolio/assets/images/Logo6.webp","width":1800,"height":273,"webp":"/portfolio/generated/Logo6-400.webp 400w, /portfolio/generated/Logo6-800.webp 800w, /portfolio/generated/Logo6-1280.webp 1280w, /portfolio/generated/Logo6-1800.webp 1800w","avif":"/portfolio/generated/Logo6-400.avif 400w, /portfolio/generated/Logo6-800.avif 800w, /portfolio/generated/Logo6-1280.avif 1280w, /portfolio/generated/Logo6-1800.avif 1800w","alt":""},"Logo7.webp":{"src":"/portfolio/assets/images/Logo7.webp","width":757,"height":387,"webp":"/portfolio/generated/Logo7-400.webp 400w, /portfolio/generated/Logo7-757.webp 757w","avif":"/portfolio/generated/Logo7-400.avif 400w, /portfolio/generated/Logo7-757.avif 757w","alt":""},"Logo8.webp":{"src":"/portfolio/assets/images/Logo8.webp","width":1177,"height":395,"webp":"/portfolio/generated/Logo8-400.webp 400w, /portfolio/generated/Logo8-800.webp 800w, /portfolio/generated/Logo8-1177.webp 1177w","avif":"/portfolio/generated/Logo8-400.avif 400w, /portfolio/generated/Logo8-800.avif 800w, /portfolio/generated/Logo8-1177.avif 1177w","alt":""},"Logo9.webp":{"src":"/portfolio/assets/images/Logo9.webp","width":177,"height":77,"webp":"/portfolio/generated/Logo9-177.webp 177w","avif":"/portfolio/generated/Logo9-177.avif 177w","alt":""},"Logo10.webp":{"src":"/portfolio/assets/images/Logo10.webp","width":472,"height":237,"webp":"/portfolio/generated/Logo10-400.webp 400w, /portfolio/generated/Logo10-472.webp 472w","avif":"/portfolio/generated/Logo10-400.avif 400w, /portfolio/generated/Logo10-472.avif 472w","alt":""},"Logo12.webp":{"src":"/portfolio/assets/images/Logo12.webp","width":1773,"height":231,"webp":"/portfolio/generated/Logo12-400.webp 400w, /portfolio/generated/Logo12-800.webp 800w, /portfolio/generated/Logo12-1280.webp 1280w, /portfolio/generated/Logo12-1773.webp 1773w","avif":"/portfolio/generated/Logo12-400.avif 400w, /portfolio/generated/Logo12-800.avif 800w, /portfolio/generated/Logo12-1280.avif 1280w, /portfolio/generated/Logo12-1773.avif 1773w","alt":""},"Logo13.webp":{"src":"/portfolio/assets/images/Logo13.webp","width":1299,"height":353,"webp":"/portfolio/generated/Logo13-400.webp 400w, /portfolio/generated/Logo13-800.webp 800w, /portfolio/generated/Logo13-1280.webp 1280w, /portfolio/generated/Logo13-1299.webp 1299w","avif":"/portfolio/generated/Logo13-400.avif 400w, /portfolio/generated/Logo13-800.avif 800w, /portfolio/generated/Logo13-1280.avif 1280w, /portfolio/generated/Logo13-1299.avif 1299w","alt":""},"profile.webp":{"src":"/portfolio/assets/images/profile.webp","width":1298,"height":1294,"webp":"/portfolio/generated/profile-400.webp 400w, /portfolio/generated/profile-800.webp 800w, /portfolio/generated/profile-1280.webp 1280w, /portfolio/generated/profile-1298.webp 1298w","avif":"/portfolio/generated/profile-400.avif 400w, /portfolio/generated/profile-800.avif 800w, /portfolio/generated/profile-1280.avif 1280w, /portfolio/generated/profile-1298.avif 1298w","alt":""}}');
const config = {
  base,
  origin,
  indexable,
  email,
  cv,
  social,
  emailjs,
  year,
  media
};
const NAME = "Alberto Scalia";
const ROLE = "Visual Designer";
const VAT = "06122990879";
const EMAIL = config.email;
const CV_FILE = config.cv;
const CV_URL = CV_FILE ? config.base + CV_FILE : "";
const ARCHIVE = "https://www.behance.net/gallery/244847487/Personal-Portfolio-2021-2026";
const SOCIALS = config.social.length ? config.social : [{ name: "Portfolio on Behance", href: ARCHIVE }];
const LINKS = [
  ["/", "Home"],
  ["/projects/", "Projects"],
  ["/bio/", "About"],
  ["/contact/", "Contact"]
];
const intents = [
  ["project", "Commission a project", "What are you making, for whom and by when?"],
  [
    "studio",
    "Bring me into a studio",
    "Tell me about your team, the part you need help with and your schedule."
  ],
  ["role", "Discuss a role", "Share the role, the working arrangement and your hiring timeline."]
];
const disciplines = [
  {
    id: "ui",
    title: "UX/UI Design",
    label: "Digital interfaces",
    copy: "I map the steps from a first visit to a completed task, then test them in a prototype."
  },
  {
    id: "editorial",
    title: "Editorial Design",
    label: "Editorial design",
    copy: "I build page grids and type systems around the way a reader moves between text, images and data."
  },
  {
    id: "brand",
    title: "Brand Identity",
    label: "Brand & packaging",
    copy: "I carry a visual identity across a product range, from a small label to a retail display."
  }
];
function project(id, slug, title, group, badges, range2, subtitle, constraint, process, outcome, credit) {
  const [first, last] = range2;
  return {
    id,
    slug,
    title,
    group,
    badges,
    subtitle,
    constraint,
    process,
    outcome,
    credit,
    image: `cover-project${id}.webp`,
    details: Array.from({ length: last - first + 1 }, (_, i) => `detail${first + i}.webp`)
  };
}
const projects = [
  project(
    1,
    "isola-bio",
    "Isola Bio",
    "ui",
    ["UX/UI Design", "Web Design"],
    [1, 5],
    "A responsive shop for Isola Bio, from the first product story to the shopping flow.",
    "The brand needed room for illustration and storytelling without losing sight of the products on a small screen.",
    "I used a survey and five competitor reviews to build three personas and journey maps. I mapped the shop, drew more than ten wireframes and built a component system for the desktop and mobile prototypes.",
    "Across five moderated sessions, the recorded task completion rate was 100% and the System Usability Scale score was 87.2 out of 100. These results describe the prototype test."
  ),
  project(
    2,
    "glacier",
    "Glacier",
    "ui",
    ["UX/UI Design", "App Design"],
    [6, 9],
    "A mobile travel app for people planning expeditions in extreme cold.",
    "A traveller needs to compare trips quickly, even when each destination has a rich story of its own.",
    "Over eight weeks I moved from research and sketches to user flows, wireframes and a Figma prototype. I separated sign-in from discovery and used a consistent card for each destination.",
    "The prototype connects onboarding to a feed of expeditions, from ice fishing to the northern lights in Iceland."
  ),
  project(
    3,
    "forward-magazine",
    "Forward magazine",
    "editorial",
    ["Editorial Design", "Layout"],
    [10, 14],
    "Covers and page layouts for a magazine about healthcare and medical culture.",
    "An interview, a chart and a long essay can share a spread. Readers need to tell at a glance which elements belong together.",
    "I built a grid for the interior pages, using type size and spacing to distinguish the main story from data and supporting information.",
    "The covers and spreads give successive issues a common structure while allowing each feature to set its own pace.",
    "Il Pensiero Scientifico Editore · 2025–2026"
  ),
  project(
    4,
    "lay0ut-magazine",
    "lay0ut magazine",
    "editorial",
    ["Editorial Design", "Layout"],
    [15, 18],
    "An independent cultural magazine that can be read in more than one order.",
    "Loose sections, like those of a newspaper, allow readers to pick up any part first. Each needs to make sense on its own.",
    "Giorgia Di Carlo and I paired experimental cover typography with recurring layouts inside. We treated each section as a separate point of entry.",
    "The covers distinguish one issue from the next. The page system connects the sections even when readers rearrange them.",
    "With Giorgia Di Carlo · 2022–2025"
  ),
  project(
    5,
    "le-chitarre-del-pedrollo",
    "Le chitarre del Pedrollo",
    "editorial",
    ["Editorial Design", "Book Design"],
    [19, 19],
    "A bilingual book about the historic guitars of the Arrigo Pedrollo Conservatoire in Vicenza.",
    "Full-bleed instrument photographs share the book with detailed captions and parallel texts in Italian and English.",
    "Giorgia Di Carlo and I designed the cover and interior spreads around the scale of the photographs. We gave each language and the captions a consistent place on the page.",
    "The finished volume pairs a photographic record of the collection with a bilingual reading structure.",
    "With Giorgia Di Carlo · Edited by Stefano Grondona and Dimitri Milleri · 2024–2025"
  ),
  project(
    6,
    "flacowski",
    "Flacowski",
    "editorial",
    ["Editorial Design", "Book Design"],
    [20, 20],
    "A family of interior layouts for the Flacowski catalogue.",
    "The subject and format change from book to book. The publisher needs a repeatable way to set each manuscript.",
    "I developed a typographic system for the interiors, adapting the hierarchy and page composition to the format of each title.",
    "The resulting layouts share a consistent approach to reading across the catalogue.",
    "Flaco Edizioni Group · 2023–2025"
  ),
  project(
    7,
    "cassandra",
    "Cassandra",
    "brand",
    ["Graphic Design", "Poster Art"],
    [21, 22],
    "A folding poster for an installation by the artist duo Mozzarella Light.",
    "The printed piece had to document the exhibition and work as an object visitors could take home.",
    "I paired a richly textured photograph of the installation with experimental lettering, arranging the title and supporting text around the fold.",
    "The poster brings the exhibition image and its documentation together in one piece of print.",
    "Spazio Volta, Bergamo · 2023"
  ),
  project(
    8,
    "socrates-sport-storie-societa",
    "Sócrates. Sport, Storie, Società",
    "brand",
    ["Social Media", "Branding"],
    [23, 24],
    "A recurring identity for a festival of sport, literature and culture in Rome.",
    "The festival needed to be recognisable from one edition to the next, on a street poster and in a programme held in the hand.",
    "Giorgia Di Carlo and I designed the identity across scales, adapting its visual hierarchy to event announcements, programmes and promotional pieces.",
    "The identity carried across multiple editions in posters, printed guides and festival communications.",
    "With Giorgia Di Carlo · Scuola del Libro and Liberi Nantes · 2021–2023"
  ),
  project(
    9,
    "life-electronics",
    "Life Electronics",
    "brand",
    ["Graphic Design", "Branding", "Packaging"],
    [25, 26],
    "Packaging and technical publications for an electronics company in Catania.",
    "Installers need to find specifications and symbols quickly. The same information has to fit a compact box and a multi-fold catalogue.",
    "I organised the technical data into tables and icon groups, using red and white to connect the product identity across print and screen.",
    "The system spans LED lighting and gas detector boxes, printed brochures and digital product sheets."
  ),
  project(
    10,
    "evaporato-in-una-nuvola-rossa",
    "Evaporato in una nuvola rossa",
    "brand",
    ["Graphic Design", "Branding"],
    [27, 29],
    "An academic exhibition identity built around music and portraiture.",
    "The central image had to hold its presence at street scale and on small event cards.",
    "I paired a halftone portrait with geometric lettering. Lighter type, red accents and dark backgrounds separate the event details from the main title.",
    "The identity was applied to outdoor posters, roll-up banners, envelopes and a series of coloured event cards.",
    "Academic project"
  )
];
const featured = [2, 3, 8, 9].map((n) => projects[n - 1]);
const projectURL = (p) => "/projects/" + p.slug + "/";
const categoryOf = (p) => disciplines.find((d) => d.id === p.group).title;
const numberOf = (p) => String(p.id).padStart(2, "0");
const absolute = (path) => config.origin ? config.origin + config.base + path.replace(/^\//, "") : "";
const serialize = (value) => JSON.stringify(value).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
const person = {
  "@type": "Person",
  name: NAME,
  jobTitle: ROLE,
  ...config.origin ? { "@id": absolute("/#person"), url: absolute("/bio/") } : {},
  ...config.social.length ? { sameAs: config.social.map((s) => s.href) } : {}
};
const author = config.origin ? { "@id": person["@id"] } : person;
const profilePageLd = () => ({ "@type": "ProfilePage", mainEntity: author });
const contactPageLd = () => ({ "@type": "ContactPage", about: author });
function graph(page) {
  const site = { "@type": "WebSite", name: NAME + " — " + ROLE, author, inLanguage: "en" };
  if (config.origin) Object.assign(site, { "@id": absolute("/#website"), url: absolute("/") });
  const kind = page.path === "/bio/" ? profilePageLd() : page.path === "/contact/" ? contactPageLd() : { "@type": page.path === "/projects/" ? "CollectionPage" : "WebPage" };
  const web = { ...kind, name: page.title, description: page.description, inLanguage: "en" };
  const nodes = [person, site, web];
  if (config.origin) {
    Object.assign(web, { url: absolute(page.path), isPartOf: { "@id": site["@id"] } });
    const crumbs = [["Home", "/"]];
    if (page.project) crumbs.push(["Projects", "/projects/"]);
    if (page.path !== "/") crumbs.push([page.label, page.path]);
    if (crumbs.length > 1)
      nodes.push({
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map(([name, path], i) => ({
          "@type": "ListItem",
          name,
          position: i + 1,
          item: absolute(path)
        }))
      });
  }
  if (page.project) {
    const p = page.project;
    web.mainEntity = {
      "@type": "CreativeWork",
      name: p.title,
      description: p.subtitle,
      creator: author,
      genre: categoryOf(p)
    };
    if (config.origin) web.mainEntity.url = web.url;
    if (config.origin && config.media[p.image])
      web.mainEntity.image = absolute("assets/images/" + p.image);
  }
  return { "@context": "https://schema.org", "@graph": nodes };
}
function headData(page) {
  const social2 = config.origin && !page.missing;
  const items = [
    ["name", "description", page.description],
    ["name", "robots", config.indexable && !page.missing ? "index,follow" : "noindex,follow"],
    ["property", "og:title", page.title],
    ["property", "og:type", page.project ? "article" : "website"],
    ["property", "og:description", page.description],
    ["property", "og:site_name", NAME],
    ["name", "twitter:card", social2 ? "summary_large_image" : "summary"],
    ["name", "twitter:title", page.title],
    ["name", "twitter:description", page.description]
  ];
  if (social2) {
    const cover = page.project && config.media[page.project.image];
    const image = cover ? absolute("assets/images/" + page.project.image) : absolute("og-image.png");
    const alt = cover?.alt || page.project?.title && cover?.src && page.project.title || NAME + " — " + ROLE;
    items.push(
      ["property", "og:url", absolute(page.path)],
      ["property", "og:image", image],
      ["property", "og:image:alt", alt],
      ["name", "twitter:image", image],
      ["name", "twitter:image:alt", alt]
    );
  }
  return {
    title: page.title,
    items,
    canonical: social2 ? absolute(page.path) : "",
    ld: page.missing ? "" : serialize(graph(page))
  };
}
function usePageTitle(page) {
  useEffect(() => {
    const data = headData(page);
    document.title = data.title;
    document.head.querySelectorAll("[data-portfolio]").forEach((node) => node.remove());
    const add = (tag, attrs, text = "") => {
      const el = document.createElement(tag);
      el.dataset.portfolio = "";
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
      el.textContent = text;
      document.head.append(el);
    };
    for (const [key, value, content] of data.items) add("meta", { [key]: value, content });
    if (data.canonical) add("link", { rel: "canonical", href: data.canonical });
    if (data.ld) add("script", { type: "application/ld+json" }, data.ld);
  }, [page]);
}
const pages = [
  [
    "/",
    "Home",
    "Alberto Scalia — Visual Designer",
    "Editorial design, identity, packaging and digital interfaces by Alberto Scalia. Explore selected work and discuss a project, studio collaboration or design role."
  ],
  [
    "/projects/",
    "Projects",
    "Projects — Alberto Scalia",
    "Explore ten design projects, from bilingual books and festival identities to responsive shops, technical packaging and travel interfaces."
  ],
  [
    "/bio/",
    "About",
    "About & CV — Alberto Scalia",
    "Explore Alberto Scalia’s editorial, visual and interface design experience, skills, training and printable CV."
  ],
  [
    "/contact/",
    "Contact",
    "Contact — Alberto Scalia",
    "Prepare a project brief, discuss a studio collaboration or share a job opportunity with visual designer Alberto Scalia."
  ],
  [
    "/legal/",
    "Privacy & credits",
    "Privacy & credits — Alberto Scalia",
    "How this portfolio handles messages and motion preferences, plus design credits, font licences and image rights."
  ]
].map(([path, label, title, description]) => ({ path, label, title, description })).concat(
  projects.map((p) => ({
    path: projectURL(p),
    label: p.title,
    title: p.title + " — Alberto Scalia",
    description: p.subtitle,
    project: p
  }))
);
const missing = {
  path: "/404/",
  label: "Page not found",
  title: "Page not found — Alberto Scalia",
  description: "Return to Alberto Scalia’s project index.",
  missing: true
};
function lookup(path) {
  return pages.find((p) => p.path === path.replace(/\/?$/, "/")) || missing;
}
const filterOf = (search) => disciplines.find((d) => d.id === new URLSearchParams(search).get("discipline"))?.id || "";
function RollText({ children, className = "" }) {
  const textOnly = Children.toArray(children).every(
    (part) => typeof part === "string" || typeof part === "number"
  );
  return /* @__PURE__ */ jsxs("span", { className: ["roll-text", textOnly && "can-roll", className].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ jsx("span", { className: "roll-text-primary", children }),
    textOnly && /* @__PURE__ */ jsx("span", { className: "roll-text-copy", "aria-hidden": "true", children })
  ] });
}
function Cursor() {
  const element = useRef(null);
  useEffect(() => {
    const node = element.current;
    let frame = 0;
    let x = 0;
    let y = 0;
    let size = 0;
    function hide() {
      cancelAnimationFrame(frame);
      frame = 0;
      node.hidden = true;
    }
    function paint() {
      frame = 0;
      if (node.hidden) {
        node.hidden = false;
        size = node.offsetWidth;
      }
      const left = x + size + 22 > window.innerWidth ? x - size - 16 : x + 16;
      const top = y + size + 22 > window.innerHeight ? y - size - 16 : y + 16;
      node.style.transform = `translate3d(${Math.max(4, left)}px, ${Math.max(4, top)}px, 0)`;
    }
    function move(event) {
      const label = event.pointerType === "mouse" && !event.buttons && event.target instanceof Element && event.target.closest("[data-cursor]")?.dataset.cursor;
      if (!label) {
        if (frame || !node.hidden) hide();
        return;
      }
      if (node.textContent !== label) node.textContent = label;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    }
    const root = document.documentElement;
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", hide, { passive: true });
    window.addEventListener("blur", hide);
    window.addEventListener("scroll", hide, { passive: true, capture: true });
    window.addEventListener("resize", hide);
    root.addEventListener("pointerleave", hide);
    return () => {
      hide();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", hide);
      window.removeEventListener("blur", hide);
      window.removeEventListener("scroll", hide, true);
      window.removeEventListener("resize", hide);
      root.removeEventListener("pointerleave", hide);
    };
  }, []);
  return /* @__PURE__ */ jsx("span", { ref: element, hidden: true, "aria-hidden": true, className: "cursor-ring" });
}
function Modal({ id, title, open, onClose, children, onNavigate }) {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!open) return;
    const opener = document.activeElement;
    node.showModal();
    node.querySelector("button").focus();
    return () => {
      node.close();
      if (opener?.isConnected && (document.activeElement === document.body || document.activeElement === opener))
        opener.focus({ preventScroll: true });
    };
  }, [open]);
  function keys(event) {
    if (event.key === "Tab") {
      const els = Array.from(ref.current.querySelectorAll("a[href],button:not(:disabled)")).filter(
        (el) => el.getClientRects().length
      );
      const first = els[0], last = els.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    } else if (event.key === "ArrowRight") onNavigate?.(1);
    else if (event.key === "ArrowLeft") onNavigate?.(-1);
  }
  return /* @__PURE__ */ jsx(
    "dialog",
    {
      id,
      ref,
      "aria-labelledby": id + "-title",
      onKeyDown: keys,
      onCancel: (e) => {
        e.preventDefault();
        onClose();
      },
      onClick: (e) => {
        if (e.target === ref.current) onClose();
      },
      children: /* @__PURE__ */ jsxs("div", { className: "dialog-inner", children: [
        /* @__PURE__ */ jsxs("div", { className: "dialog-head", children: [
          /* @__PURE__ */ jsx("h2", { className: "type-meta", id: id + "-title", children: title }),
          /* @__PURE__ */ jsx("button", { className: "icon-button", type: "button", "aria-label": "Close", onClick: onClose, children: /* @__PURE__ */ jsx(X, { "aria-hidden": true, size: 24 }) })
        ] }),
        open && children
      ] })
    }
  );
}
const KEY = "reduce-motion";
const listeners = /* @__PURE__ */ new Set();
const query = typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
let preference = false;
try {
  preference = window.localStorage.getItem(KEY) === "1";
} catch {
}
function notify() {
  document.documentElement.classList.toggle("no-motion", preference);
  for (const callback of listeners) callback();
}
function onStorage(e) {
  if (e.key === KEY || e.key === null) {
    preference = e.newValue === "1";
    notify();
  }
}
function subscribe(fn) {
  if (!listeners.size) {
    query?.addEventListener("change", notify);
    window.addEventListener("storage", onStorage);
  }
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
    if (!listeners.size) {
      query?.removeEventListener("change", notify);
      window.removeEventListener("storage", onStorage);
    }
  };
}
if (query) notify();
function setMotionOff(value) {
  preference = Boolean(value);
  try {
    if (preference) localStorage.setItem(KEY, "1");
    else localStorage.removeItem(KEY);
  } catch {
  }
  notify();
}
const server = () => true;
function useMotionOff() {
  return useSyncExternalStore(
    subscribe,
    () => preference,
    () => false
  );
}
function useMotionPref() {
  return useSyncExternalStore(subscribe, () => preference || !!query?.matches, server);
}
function useReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready;
}
const menuLinks = LINKS.filter(([to]) => to !== "/");
const normalize = (path) => path.replace(/\/+$/, "") || "/";
function skipToContent(event) {
  const main = document.getElementById("main");
  if (!main) return;
  event.preventDefault();
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
function Navbar({ page }) {
  const [open, setOpen] = useState(false);
  const [fine, setFine] = useState(false);
  const ready = useReady();
  const reduce = useMotionPref();
  const { pathname, key } = useLocation();
  const path = normalize(page?.path || pathname);
  const close = useCallback(() => setOpen(false), []);
  useEffect(close, [close, key]);
  useEffect(() => {
    if (!window.matchMedia) return;
    const desktop = window.matchMedia("(min-width: 48rem)");
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => {
      if (desktop.matches) close();
      setFine(pointer.matches);
    };
    update();
    desktop.addEventListener("change", update);
    pointer.addEventListener("change", update);
    return () => {
      desktop.removeEventListener("change", update);
      pointer.removeEventListener("change", update);
    };
  }, [close]);
  const links = menuLinks.map(([to, label]) => {
    const target = normalize(to);
    const contact = target === "/contact";
    const inProjects = target === "/projects" && (page?.project || path.startsWith("/projects/"));
    return /* @__PURE__ */ jsxs(
      Link,
      {
        to,
        onClick: (event) => {
          if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) close();
        },
        "aria-current": inProjects ? "location" : path === target ? "page" : void 0,
        className: contact ? "nav-contact" : "nav-link",
        children: [
          /* @__PURE__ */ jsx(RollText, { children: label }),
          contact && /* @__PURE__ */ jsx(ArrowUpRight, { size: 19, weight: "bold", "aria-hidden": true })
        ]
      },
      to
    );
  });
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("a", { className: "skip", href: "#main", onClick: skipToContent, children: "Skip to content" }),
    /* @__PURE__ */ jsxs("header", { className: "site-nav", children: [
      /* @__PURE__ */ jsxs("nav", { "aria-label": "Main", className: "site-container nav-inner", children: [
        /* @__PURE__ */ jsxs(
          Link,
          {
            to: "/",
            className: "nav-wordmark",
            "aria-label": NAME + ", home",
            "aria-current": path === "/" ? "page" : void 0,
            children: [
              "alberto scalia",
              /* @__PURE__ */ jsx("span", { className: "wordmark-mark", "aria-hidden": true, children: "." })
            ]
          }
        ),
        /* @__PURE__ */ jsx("div", { className: "desktop-nav-links", children: links }),
        ready ? /* @__PURE__ */ jsxs(
          "button",
          {
            type: "button",
            className: "menu-toggle",
            onClick: () => setOpen(true),
            "aria-expanded": open,
            "aria-haspopup": "dialog",
            "aria-controls": open ? "mobile-menu" : void 0,
            children: [
              "Menu ",
              /* @__PURE__ */ jsx(List, { "aria-hidden": true, size: 24 })
            ]
          }
        ) : /* @__PURE__ */ jsx(Link, { to: "/projects/", className: "menu-toggle", children: "Projects" })
      ] }),
      !reduce && /* @__PURE__ */ jsx("div", { className: "progress", "aria-hidden": true })
    ] }),
    /* @__PURE__ */ jsx(Modal, { id: "mobile-menu", title: "Menu", open, onClose: close, children: /* @__PURE__ */ jsx("nav", { "aria-label": "Mobile", children: links }) }),
    fine && !reduce && !open && /* @__PURE__ */ jsx(Cursor, {}, key)
  ] });
}
function Magnetic({ children, strength = 0.16 }) {
  const ref = useRef(null);
  const frame = useRef(0);
  const reduce = useMotionPref();
  const reset = useCallback(() => {
    cancelAnimationFrame(frame.current);
    frame.current = 0;
    ref.current?.style.removeProperty("transform");
  }, []);
  useEffect(() => {
    if (reduce) reset();
    return () => cancelAnimationFrame(frame.current);
  }, [reduce, reset]);
  function move({ currentTarget, clientX, clientY, pointerType }) {
    if (reduce || pointerType !== "mouse") return;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      if (!ref.current) return;
      const bounds = currentTarget.getBoundingClientRect();
      const limit = (v) => Math.min(5, Math.max(-5, v * strength));
      const x = limit(clientX - bounds.left - bounds.width / 2);
      const y = limit(clientY - bounds.top - bounds.height / 2);
      ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
  }
  return /* @__PURE__ */ jsx(
    "span",
    {
      className: "inline-flex",
      onPointerMove: move,
      onPointerCancel: reset,
      onPointerLeave: reset,
      onBlur: reset,
      children: /* @__PURE__ */ jsx("span", { ref, className: "magnetic", children })
    }
  );
}
const cn = (...parts) => parts.filter(Boolean).join(" ");
function Action({
  to,
  children,
  primary = false,
  icon: Icon = ArrowUpRight,
  className = "",
  ...props
}) {
  const Element2 = to ? Link : props.href ? "a" : "button";
  return /* @__PURE__ */ jsxs(
    Element2,
    {
      ...to ? { to } : {},
      className: cn("site-action", primary ? "primary-action" : "studio-link", className),
      ...props,
      children: [
        /* @__PURE__ */ jsx(RollText, { children }),
        props.target === "_blank" && /* @__PURE__ */ jsx("span", { className: "sr-only", children: " (opens in a new tab)" }),
        /* @__PURE__ */ jsx(Magnetic, { children: /* @__PURE__ */ jsx("span", { className: "action-icon", children: /* @__PURE__ */ jsx(Icon, { size: 20, weight: "bold", "aria-hidden": true }) }) })
      ]
    }
  );
}
function Index({ number: number2, name, detail }) {
  return /* @__PURE__ */ jsxs("div", { className: "studio-index type-meta", children: [
    /* @__PURE__ */ jsx("span", { children: number2 }),
    /* @__PURE__ */ jsx("span", { children: name }),
    /* @__PURE__ */ jsx("span", { children: detail })
  ] });
}
function Heading({ label, children, title }) {
  return /* @__PURE__ */ jsxs("header", { className: "page-header", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("p", { className: "type-meta section-index", children: label }),
      /* @__PURE__ */ jsxs("h1", { className: "studio-page-title", children: [
        title,
        /* @__PURE__ */ jsx("span", { "aria-hidden": true, className: "hero-period", children: "." })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "reading-copy", children })
  ] });
}
const pending = /* @__PURE__ */ new WeakMap();
let observer;
function observe(element, reveal) {
  if (!observer) {
    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) pending.get(entry.target)?.(entry);
    });
  }
  function stop() {
    pending.delete(element);
    observer.unobserve(element);
  }
  let initial = true;
  pending.set(element, (entry) => {
    const bottom = entry.rootBounds?.bottom ?? window.innerHeight;
    if (initial && entry.boundingClientRect.top < bottom) {
      stop();
      return;
    }
    initial = false;
    if (!entry.isIntersecting) return;
    stop();
    if (!document.hidden && !element.matches(":focus-within")) reveal();
  });
  observer.observe(element);
  return stop;
}
function Reveal({ as: Tag = "div", children, className = "", delay = 0, ...rest }) {
  const ref = useRef(null);
  const reduce = useMotionPref();
  useEffect(() => {
    const element = ref.current;
    if (reduce || !window.IntersectionObserver || !element?.animate) return;
    let animation;
    const cancel = () => animation?.cancel();
    const stop = observe(element, () => {
      animation = element.animate(
        [
          { transform: "translateY(14px)", opacity: 0.8 },
          { transform: "none", opacity: 1 }
        ],
        {
          easing: "cubic-bezier(.16,1,.3,1)",
          duration: 460,
          delay: Math.max(0, Math.min(delay * 1e3, 120)),
          fill: "backwards"
        }
      );
      element.addEventListener("focusin", cancel, { once: true });
      animation.onfinish = () => element.removeEventListener("focusin", cancel);
    });
    return () => {
      stop();
      element.removeEventListener("focusin", cancel);
      cancel();
    };
  }, [Tag, reduce, delay]);
  return /* @__PURE__ */ jsx(Tag, { ref, className: ("reveal " + className).trim(), ...rest, children });
}
function DisciplineSign({ id, className = "folio-discipline-sign" }) {
  return /* @__PURE__ */ jsx(
    "svg",
    {
      viewBox: "0 0 100 100",
      fill: "none",
      "aria-hidden": "true",
      focusable: "false",
      className,
      stroke: "currentColor",
      strokeWidth: "4",
      strokeLinejoin: "round",
      children: id === "ui" ? /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("rect", { x: "8", y: "13", width: "84", height: "74", rx: "4" }),
        /* @__PURE__ */ jsx("path", { d: "M8 29H92M23 13V29M22 44H45V72H22ZM54 45H78M54 55H78M54 65H69" })
      ] }) : id?.startsWith("brand") || id?.startsWith("pack") ? /* @__PURE__ */ jsx("path", { d: "M50 7 88 29V71L50 93 12 71V29ZM12 29 50 51 88 29M50 51V93M31 18 69 40V55" }) : /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("path", { d: "M8 13H40Q50 13 50 21Q50 13 60 13H92V84H60Q50 84 50 91Q50 84 40 84H8ZM50 21V91" }),
        /* @__PURE__ */ jsx("path", { d: "M18 28H40M18 39H40M18 50H34M60 59H82M60 70H82" }),
        /* @__PURE__ */ jsx("rect", { x: "60", y: "25", width: "22", height: "24", fill: "currentColor", stroke: "none" })
      ] })
    }
  );
}
function Manifesto({ items = disciplines }) {
  return /* @__PURE__ */ jsxs(
    "section",
    {
      id: "expertise",
      className: "site-container studio-section folio-expertise",
      "aria-labelledby": "approach-title",
      children: [
        /* @__PURE__ */ jsx(Index, { number: "03", name: "Expertise", detail: "Disciplines" }),
        /* @__PURE__ */ jsxs("h2", { id: "approach-title", className: "type-display", children: [
          "How I work",
          /* @__PURE__ */ jsx("span", { className: "hero-period", "aria-hidden": true, children: "." })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "folio-disciplines-grid", children: items.map(({ id, label, title, copy }, index) => /* @__PURE__ */ jsxs(Reveal, { as: "article", className: "folio-discipline-card", delay: index * 0.045, children: [
          /* @__PURE__ */ jsxs("div", { className: "discipline-heading", children: [
            /* @__PURE__ */ jsx(DisciplineSign, { id }),
            /* @__PURE__ */ jsxs("span", { className: "type-meta", "aria-hidden": true, children: [
              "/",
              String(index + 1).padStart(2, "0")
            ] })
          ] }),
          /* @__PURE__ */ jsx("h3", { className: "type-project", children: label }),
          /* @__PURE__ */ jsx("p", { className: "reading-copy", children: copy }),
          /* @__PURE__ */ jsx(Action, { to: "/projects/?discipline=" + encodeURIComponent(id), children: "View " + (id === "ui" ? "digital" : (title || label).toLowerCase()) + " work" })
        ] }, id)) })
      ]
    }
  );
}
function Guides({ className = "", marks = false }) {
  return /* @__PURE__ */ jsxs(
    "div",
    {
      "aria-hidden": "true",
      className: ["guides", marks && "guides-marks", className].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ jsx("i", {}),
        /* @__PURE__ */ jsx("i", {}),
        /* @__PURE__ */ jsx("i", {}),
        /* @__PURE__ */ jsx("i", {})
      ]
    }
  );
}
const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Rome",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23"
});
function LocalTime({ className = "" }) {
  const [now, setNow] = useState(null);
  useEffect(() => {
    let timer;
    function sync() {
      clearTimeout(timer);
      if (document.hidden) return;
      const time = /* @__PURE__ */ new Date();
      setNow(time);
      timer = setTimeout(sync, 6e4 - time.getTime() % 6e4 + 10);
    }
    sync();
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pageshow", sync);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pageshow", sync);
    };
  }, []);
  return /* @__PURE__ */ jsxs("span", { className: ("local-time " + className).trim(), children: [
    "Italy",
    now && /* @__PURE__ */ jsxs(Fragment, { children: [
      " ",
      "/ ",
      /* @__PURE__ */ jsx("time", { dateTime: now.toISOString(), children: clock.format(now) })
    ] })
  ] });
}
function HeroMark({ active }) {
  return /* @__PURE__ */ jsxs("div", { className: "hero-mark", "aria-hidden": "true", children: [
    /* @__PURE__ */ jsx(Guides, { marks: true }),
    /* @__PURE__ */ jsx("div", { className: "hero-symbol", children: active ? /* @__PURE__ */ jsx(DisciplineSign, { id: active, className: "hero-preview" }, active) : /* @__PURE__ */ jsx("svg", { focusable: "false", className: "folio-sign", viewBox: "0 0 160 160", children: /* @__PURE__ */ jsx(
      "path",
      {
        d: "M80 5V155M5 80H155M27 27L133 133M133 27L27 133",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "22"
      }
    ) }) })
  ] });
}
function HeroParallax({ items = disciplines }) {
  const [hovered, setHovered] = useState(null);
  const [focused, setFocused] = useState(null);
  return /* @__PURE__ */ jsxs("section", { className: "site-container folio-hero", "aria-labelledby": "hero-title", children: [
    /* @__PURE__ */ jsxs("div", { className: "folio-hero-top type-meta", children: [
      /* @__PURE__ */ jsx("span", { children: "Independent designer" }),
      /* @__PURE__ */ jsx(LocalTime, { className: "folio-hero-edition" }),
      /* @__PURE__ */ jsx("span", { className: "availability", children: "Open to work" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "folio-hero-composition", children: [
      /* @__PURE__ */ jsxs("h1", { id: "hero-title", className: "folio-title", children: [
        /* @__PURE__ */ jsx("span", { children: "Visual " }),
        /* @__PURE__ */ jsxs("span", { children: [
          "Designer",
          /* @__PURE__ */ jsx("span", { "aria-hidden": true, className: "hero-period", children: "." })
        ] })
      ] }),
      /* @__PURE__ */ jsx(HeroMark, { active: hovered || focused }),
      /* @__PURE__ */ jsx("nav", { className: "folio-disciplines type-meta", "aria-label": "Projects by discipline", children: items.map(({ id, label }, i) => /* @__PURE__ */ jsxs(
        Link,
        {
          to: "/projects/?discipline=" + encodeURIComponent(id),
          onPointerEnter: (event) => {
            if (event.pointerType === "mouse") setHovered(id);
          },
          onPointerLeave: () => setHovered(null),
          onFocus: (event) => {
            if (event.target.matches(":focus-visible")) setFocused(id);
          },
          onBlur: () => setFocused(null),
          children: [
            /* @__PURE__ */ jsx("span", { className: "discipline-number", "aria-hidden": true, children: String(i + 1).padStart(2, "0") }),
            /* @__PURE__ */ jsx("span", { className: "discipline-name", children: label }),
            /* @__PURE__ */ jsx(ArrowUpRight, { size: 16, "aria-hidden": true })
          ]
        },
        id
      )) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "folio-hero-bottom", children: [
      /* @__PURE__ */ jsxs("p", { className: "folio-payoff", children: [
        "From the printed page",
        /* @__PURE__ */ jsx("br", {}),
        "to the screen."
      ] }),
      /* @__PURE__ */ jsx("p", { className: "folio-hero-intro", children: "I’m Alberto Scalia. I design books, identities, packaging and interfaces that help people find their way through complex information." }),
      /* @__PURE__ */ jsxs("div", { className: "folio-hero-actions", children: [
        /* @__PURE__ */ jsx(Action, { to: "/#work", primary: true, icon: ArrowDown, children: "Explore my work" }),
        /* @__PURE__ */ jsx(Action, { to: "/bio/", children: "About me" })
      ] })
    ] })
  ] });
}
function Media({
  file,
  alt,
  sizes = "100vw",
  eager = false,
  fallback = null,
  className = ""
}) {
  const [broken, setBroken] = useState("");
  const source = config.media[file];
  const check = useCallback(
    (node) => {
      if (node?.complete && !node.naturalWidth) setBroken(file);
    },
    [file]
  );
  if (!source || broken === file) return fallback;
  return /* @__PURE__ */ jsxs("picture", { className, children: [
    source.avif && /* @__PURE__ */ jsx("source", { type: "image/avif", srcSet: source.avif, sizes }),
    /* @__PURE__ */ jsx(
      "img",
      {
        ref: check,
        src: source.src,
        srcSet: source.webp,
        sizes,
        width: source.width,
        height: source.height,
        alt: alt === "" ? "" : source.alt || alt,
        decoding: "async",
        loading: eager ? "eager" : "lazy",
        fetchPriority: eager ? "high" : "auto",
        onError: () => setBroken(file)
      }
    )
  ] });
}
function StudioAbout() {
  return /* @__PURE__ */ jsxs(
    "section",
    {
      id: "about-intro",
      "aria-labelledby": "about-intro-title",
      className: "site-container studio-section folio-about",
      children: [
        /* @__PURE__ */ jsx(Index, { number: "01", name: "About", detail: "Alberto Scalia" }),
        /* @__PURE__ */ jsxs("div", { className: "studio-about-grid", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs(Reveal, { as: "h2", id: "about-intro-title", className: "type-display", children: [
              "I start with the ",
              /* @__PURE__ */ jsx("span", { className: "studio-marked", children: "reader." })
            ] }),
            /* @__PURE__ */ jsx("p", { className: "reading-copy", children: "Working with publishers taught me how a margin, a line break or a caption can change what someone sees first. I bring the same attention to a product box or a checkout screen." }),
            /* @__PURE__ */ jsx(Action, { to: "/bio/", children: "Experience & CV" })
          ] }),
          /* @__PURE__ */ jsxs(Reveal, { className: "portrait-mount", children: [
            /* @__PURE__ */ jsx(Guides, { marks: true }),
            /* @__PURE__ */ jsx("div", { className: "studio-portrait-frame", children: /* @__PURE__ */ jsx(
              Media,
              {
                file: "profile.webp",
                alt: "Portrait of Alberto Scalia",
                sizes: "(max-width: 480px) 90vw, (max-width: 767px) 416px, (min-width: 1600px) 510px, 32vw",
                fallback: /* @__PURE__ */ jsxs(Fragment, { children: [
                  /* @__PURE__ */ jsx(Guides, {}),
                  /* @__PURE__ */ jsxs("span", { className: "studio-portrait-fallback", "aria-hidden": true, children: [
                    "AS",
                    /* @__PURE__ */ jsx("span", { children: "." })
                  ] })
                ] })
              }
            ) })
          ] })
        ] })
      ]
    }
  );
}
const range = (n) => Array.from({ length: n }, (_, i) => i);
function pattern(id) {
  switch (id) {
    case 1:
      return range(12).map((i) => /* @__PURE__ */ jsx("ellipse", { cx: "240", cy: "121", rx: "45", ry: "104", transform: `rotate(${30 * i} 240 180)` }, i));
    case 2:
      return range(10).map((i) => /* @__PURE__ */ jsx("path", { d: `M${i * 27 - 140} 390 260 ${i * 21 - 44} 645 390` }, i));
    case 3:
      return range(6).map((i) => /* @__PURE__ */ jsx("path", { strokeWidth: "19", d: `M${i * 87 - 63} 62 l120 118 -120 118` }, i));
    case 4:
      return range(9).map((i) => /* @__PURE__ */ jsx("rect", { x: "110", y: "46", height: "268", width: "260", transform: `rotate(${10 * i} 240 180)` }, i));
    case 5:
      return range(14).map((i) => /* @__PURE__ */ jsx("path", { d: `M-10 ${40 + i * 21} C150 400 320 -40 490 ${40 + i * 21}` }, i));
    case 6:
      return range(11).map((i) => /* @__PURE__ */ jsx("path", { d: `M${60 + i * 32} 300 v-240 l42 34 v240z` }, i));
    case 7:
      return range(16).map((i) => /* @__PURE__ */ jsx("circle", { cx: 110 + i * 16, cy: 180 + Math.sin(i * 0.42) * 60, r: "92" }, i));
    case 8:
      return range(8).map((i) => /* @__PURE__ */ jsx(
        "rect",
        {
          x: -70 + i * 21,
          y: -45 + i * 21,
          width: 620 - 42 * i,
          height: 450 - 42 * i,
          rx: "200",
          strokeWidth: "8",
          transform: "rotate(-32 240 180)"
        },
        i
      ));
    case 9:
      return range(4).map((i) => /* @__PURE__ */ jsx("path", { strokeWidth: "28", d: "M240 -15V153L380 13", transform: `rotate(${i * 90} 240 180)` }, i));
    default:
      return range(18).map((i) => /* @__PURE__ */ jsx(
        "circle",
        {
          cx: 240 + Math.sin(i / 4) * 75,
          cy: 180 + Math.cos(i / 4) * 58,
          r: 120 - i * 4
        },
        i
      ));
  }
}
function IndexArt({ project: project2 }) {
  return /* @__PURE__ */ jsxs("div", { "aria-hidden": true, className: "index-art tone-" + project2.id % 3, children: [
    /* @__PURE__ */ jsx("svg", { viewBox: "0 0 480 360", fill: "none", stroke: "currentColor", strokeWidth: "3", focusable: "false", children: pattern(project2.id) }),
    /* @__PURE__ */ jsxs("span", { className: "folio-cover-number type-meta", children: [
      "Index / ",
      numberOf(project2)
    ] })
  ] });
}
const number = (n) => String(n).padStart(2, "0");
const filters = [{ id: "", title: "All" }, ...disciplines].map(({ id, title, label }) => ({
  id,
  label: title || label,
  count: id ? projects.filter((project2) => project2.group === id).length : projects.length
}));
function coverSizes(compact, featuredCard, index) {
  if (compact) return "(max-width: 767px) 76px, 128px";
  if (!featuredCard) return "(max-width: 767px) 92vw, (min-width: 1600px) 718px, 45vw";
  const large = index % 4 === 0 || index % 4 === 3;
  return "(max-width: 767px) 92vw, (max-width: 1023px) 45vw, " + (large ? "(min-width: 1600px) 844px, 53vw" : "(min-width: 1600px) 592px, 37vw");
}
function ProjectCard({
  project: project2,
  archive = false,
  featuredCard = false,
  index = 0,
  filter = "",
  compact = false,
  returnView = compact ? "list" : "grid"
}) {
  const Title = archive ? "h2" : "h3";
  return /* @__PURE__ */ jsx(Reveal, { as: "article", className: "studio-project-card", children: /* @__PURE__ */ jsxs(
    Link,
    {
      to: projectURL(project2),
      id: "card-" + project2.slug,
      className: "studio-project-link",
      state: { filter, view: returnView },
      "data-cursor": compact ? void 0 : "View",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "project-cover", children: [
          /* @__PURE__ */ jsx(
            Media,
            {
              file: project2.image,
              alt: "",
              eager: archive && index < (compact ? 5 : 2),
              className: "project-image",
              sizes: coverSizes(compact, featuredCard, index),
              fallback: /* @__PURE__ */ jsx(IndexArt, { project: project2 })
            }
          ),
          !compact && !featuredCard && config.media[project2.image] && /* @__PURE__ */ jsxs("span", { className: "folio-cover-number type-meta", "aria-hidden": true, children: [
            "/",
            numberOf(project2)
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "studio-project-caption", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs("p", { className: "type-meta", children: [
              compact && !featuredCard && /* @__PURE__ */ jsxs("span", { "aria-hidden": true, children: [
                "/",
                numberOf(project2),
                " · "
              ] }),
              categoryOf(project2)
            ] }),
            /* @__PURE__ */ jsx(Title, { className: "type-project", children: project2.title })
          ] }),
          /* @__PURE__ */ jsx(ArrowUpRight, { size: 26, "aria-hidden": true })
        ] })
      ]
    }
  ) });
}
function GalleryImage({ src, alt, onNavigate }) {
  const [failed, setFailed] = useState(false);
  const start = useRef(null);
  function swipe(event) {
    const origin2 = start.current;
    start.current = null;
    if (!origin2 || event.touches.length || event.changedTouches.length !== 1) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - origin2.clientX;
    const dy = end.clientY - origin2.clientY;
    if (window.visualViewport?.scale > 1 || Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.5)
      return;
    event.stopPropagation();
    onNavigate(dx < 0 ? 1 : -1);
  }
  return /* @__PURE__ */ jsx(
    "div",
    {
      className: "lightbox-stage",
      onTouchStart: (event) => {
        start.current = event.touches.length === 1 ? event.touches[0] : null;
      },
      onTouchCancel: () => {
        start.current = null;
      },
      onTouchEnd: swipe,
      children: failed ? /* @__PURE__ */ jsx("p", { role: "status", children: "Image unavailable. Try opening the original file." }) : /* @__PURE__ */ jsx(
        "img",
        {
          src,
          alt,
          className: "lightbox-image",
          decoding: "async",
          onError: () => setFailed(true)
        }
      )
    }
  );
}
function ProjectGallery({ project: project2, files }) {
  const [active, setActive] = useState(null);
  const ready = useReady();
  const count = files.length;
  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (direction) => {
      setActive(
        (index) => index === null || count < 2 ? index : (index + direction + count) % count
      );
    },
    [count]
  );
  if (!count) {
    return /* @__PURE__ */ jsxs("section", { className: "case-section", "aria-labelledby": "project-gallery", children: [
      /* @__PURE__ */ jsx("h2", { id: "project-gallery", className: "type-meta", children: "Portfolio" }),
      /* @__PURE__ */ jsx(Action, { href: ARCHIVE, target: "_blank", rel: "noopener noreferrer", children: "Explore the portfolio on Behance" })
    ] });
  }
  const alt = (i) => config.media[files[i]].alt || `${project2.title}, detail ${i + 1} of ${count}`;
  const selected = active === null ? null : config.media[files[active]];
  return /* @__PURE__ */ jsxs("section", { "aria-labelledby": "project-gallery", className: "case-gallery", children: [
    /* @__PURE__ */ jsxs("div", { className: "split-heading", children: [
      /* @__PURE__ */ jsx("h2", { className: "type-section", id: "project-gallery", tabIndex: -1, children: "Project details" }),
      /* @__PURE__ */ jsxs("p", { className: "type-meta", children: [
        number(count),
        " ",
        count === 1 ? "image" : "images"
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "gallery-grid", children: files.map((file, i) => {
      const wide = i === 0 || count % 2 === 0 && i === count - 1;
      return /* @__PURE__ */ jsx("figure", { className: wide ? "wide" : "", children: /* @__PURE__ */ jsxs(
        "a",
        {
          href: config.media[file].src,
          "aria-haspopup": ready ? "dialog" : void 0,
          onClick: (event) => {
            if (!ready || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
              return;
            event.preventDefault();
            event.currentTarget.focus({ preventScroll: true });
            setActive(i);
          },
          children: [
            /* @__PURE__ */ jsx(
              Media,
              {
                file,
                alt: alt(i),
                sizes: wide ? "(min-width: 1600px) 1472px, 92vw" : "(max-width: 767px) 92vw, (min-width: 1600px) 718px, 45vw",
                fallback: /* @__PURE__ */ jsx("span", { children: "Image unavailable" })
              }
            ),
            /* @__PURE__ */ jsxs("span", { className: "type-meta", children: [
              "Enlarge detail ",
              number(i + 1),
              " ",
              /* @__PURE__ */ jsx(ArrowUpRight, { "aria-hidden": true, size: 17 })
            ] })
          ]
        }
      ) }, file);
    }) }),
    /* @__PURE__ */ jsx(
      Modal,
      {
        open: Boolean(selected),
        id: "gallery-dialog",
        title: project2.title,
        onClose: close,
        onNavigate: step,
        children: selected && /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx(
            GalleryImage,
            {
              src: selected.src,
              alt: alt(active),
              onNavigate: step
            },
            files[active]
          ),
          /* @__PURE__ */ jsxs("div", { className: "lightbox-toolbar", children: [
            /* @__PURE__ */ jsxs("div", { className: "gallery-controls", children: [
              count > 1 && /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  className: "icon-button",
                  "aria-label": "Previous image",
                  onClick: () => step(-1),
                  children: /* @__PURE__ */ jsx(ArrowLeft, { "aria-hidden": true, size: 20 })
                }
              ),
              /* @__PURE__ */ jsxs("p", { className: "type-meta", role: "status", "aria-atomic": "true", children: [
                /* @__PURE__ */ jsx("span", { className: "sr-only", children: "Image " }),
                number(active + 1),
                " / ",
                number(count),
                /* @__PURE__ */ jsxs("span", { className: "sr-only", children: [
                  " — ",
                  alt(active)
                ] })
              ] }),
              count > 1 && /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  className: "icon-button",
                  "aria-label": "Next image",
                  onClick: () => step(1),
                  children: /* @__PURE__ */ jsx(ArrowRight, { "aria-hidden": true, size: 20 })
                }
              )
            ] }),
            /* @__PURE__ */ jsxs(
              "a",
              {
                href: selected.src,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "text-link",
                children: [
                  "Original file ",
                  /* @__PURE__ */ jsx(ArrowUpRight, { "aria-hidden": true, size: 16, className: "inline-block" }),
                  /* @__PURE__ */ jsx("span", { className: "sr-only", children: " (opens in a new tab)" })
                ]
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
function relatedTo(project2) {
  const index = projects.findIndex((item) => item.slug === project2.slug);
  const next = [...projects.slice(index + 1), ...projects.slice(0, Math.max(index, 0))];
  return [
    ...next.filter((item) => item.group === project2.group),
    ...next.filter((item) => item.group !== project2.group)
  ].slice(0, 2);
}
function ProjectDetail({ project: p }) {
  const { state } = useLocation();
  const filter = filters.find((item) => item.id && item.id === state?.filter);
  const list = state?.view === "list";
  const query2 = new URLSearchParams();
  if (filter) query2.set("discipline", filter.id);
  if (list) query2.set("view", "list");
  const suffix = query2.toString();
  const back = "/projects/" + (suffix ? "?" + suffix : "");
  const related = relatedTo(p);
  const original = config.media[p.image];
  const files = [...new Set(p.details || [])].filter((file) => config.media[file]?.src);
  const roles = (p.badges || []).filter(Boolean);
  const sections2 = [
    ["The challenge", p.constraint],
    ["Design decisions", p.process],
    ["Outcome", p.outcome]
  ];
  return /* @__PURE__ */ jsxs("article", { className: "site-container page-shell studio-case", children: [
    /* @__PURE__ */ jsxs("div", { className: "case-nav", children: [
      /* @__PURE__ */ jsx(Action, { icon: ArrowLeft, to: back, className: "studio-back", children: filter ? filter.label + " projects" : "All projects" }),
      files.length > 0 && /* @__PURE__ */ jsxs("a", { href: "#project-gallery", className: "case-jump", children: [
        "Project details ",
        /* @__PURE__ */ jsx(ArrowDown, { "aria-hidden": true, size: 18 })
      ] })
    ] }),
    /* @__PURE__ */ jsx(
      Index,
      {
        number: numberOf(p) + " / " + number(projects.length),
        name: "Case study",
        detail: categoryOf(p)
      }
    ),
    /* @__PURE__ */ jsxs("h1", { className: "studio-page-title studio-case-title", children: [
      p.title,
      !/[.!?…]$/.test(p.title) && /* @__PURE__ */ jsx("span", { "aria-hidden": true, className: "hero-period", children: "." })
    ] }),
    p.subtitle && /* @__PURE__ */ jsx("p", { className: "case-intro", children: p.subtitle }),
    /* @__PURE__ */ jsx("figure", { className: "studio-case-cover", children: original ? /* @__PURE__ */ jsx(
      Media,
      {
        file: p.image,
        alt: original.alt || [p.title, ...roles].join(", "),
        eager: true,
        sizes: "(min-width: 1600px) 1472px, 92vw",
        fallback: /* @__PURE__ */ jsx(IndexArt, { project: p })
      }
    ) : /* @__PURE__ */ jsx(IndexArt, { project: p }) }),
    (roles.length > 0 || p.credit) && /* @__PURE__ */ jsxs("section", { className: "case-section", children: [
      /* @__PURE__ */ jsx("h2", { className: "type-meta", children: roles.length ? "My role" : "Credits" }),
      /* @__PURE__ */ jsxs("div", { children: [
        roles.length > 0 && /* @__PURE__ */ jsx("p", { className: "type-project", children: roles.join(" / ") }),
        p.credit && /* @__PURE__ */ jsx("p", { className: "mt-3", children: p.credit })
      ] })
    ] }),
    sections2.map(
      ([label, copy]) => copy && /* @__PURE__ */ jsxs(Reveal, { as: "section", className: "case-section", children: [
        /* @__PURE__ */ jsx("h2", { className: "type-meta", children: label }),
        /* @__PURE__ */ jsx("p", { children: copy })
      ] }, label)
    ),
    /* @__PURE__ */ jsx(ProjectGallery, { project: p, files }, p.slug),
    /* @__PURE__ */ jsxs("section", { className: "studio-related", "aria-labelledby": "more-projects", children: [
      /* @__PURE__ */ jsxs("div", { className: "split-heading", children: [
        /* @__PURE__ */ jsx("h2", { className: "type-section", id: "more-projects", children: related.length ? "More projects" : "Get in touch" }),
        /* @__PURE__ */ jsx(Action, { to: "/contact/?intent=project", primary: true, children: "Discuss a project" })
      ] }),
      related.length > 0 && /* @__PURE__ */ jsx("div", { className: "studio-project-grid", children: related.map((next) => /* @__PURE__ */ jsx(
        ProjectCard,
        {
          project: next,
          filter: filter?.id || "",
          returnView: list ? "list" : "grid"
        },
        next.slug
      )) })
    ] })
  ] });
}
function ArchiveControls({ current, compact, visibleCount, onChange, ready }) {
  return /* @__PURE__ */ jsxs("div", { className: "archive-tools", children: [
    /* @__PURE__ */ jsx("div", { className: "work-filters", role: "group", "aria-label": "Filter projects by discipline", children: filters.map(({ id, label, count }) => /* @__PURE__ */ jsxs(
      "button",
      {
        type: "button",
        className: "work-filter",
        disabled: !ready,
        "aria-pressed": current === id,
        "aria-controls": "project-results",
        onClick: () => onChange("discipline", id),
        children: [
          label,
          " ",
          /* @__PURE__ */ jsx("span", { "aria-hidden": true, children: number(count) })
        ]
      },
      id
    )) }),
    /* @__PURE__ */ jsx("div", { className: "work-views", role: "group", "aria-label": "Project layout", children: [
      [false, "Grid view", SquaresFour],
      [true, "List view", Rows]
    ].map(([isList, label, Icon]) => /* @__PURE__ */ jsx(
      "button",
      {
        type: "button",
        title: label,
        "aria-label": label,
        "aria-controls": "project-results",
        "aria-pressed": compact === isList,
        disabled: !ready,
        onClick: () => onChange("view", isList ? "list" : ""),
        children: /* @__PURE__ */ jsx(Icon, { size: 22, "aria-hidden": true, weight: compact === isList ? "fill" : "regular" })
      },
      label
    )) }),
    /* @__PURE__ */ jsxs("p", { role: "status", "aria-atomic": "true", className: "type-meta work-result", children: [
      "Showing ",
      visibleCount,
      " of ",
      projects.length,
      " projects",
      current && " · " + filters.find(({ id }) => id === current)?.label
    ] })
  ] });
}
function Work({ archive = false }) {
  const [query2, setQuery] = useSearchParams();
  const ready = useReady();
  const current = archive && ready ? filterOf(query2) || "" : "";
  const compact = archive && ready && query2.get("view") === "list";
  const visible = archive ? projects.filter((p) => !current || p.group === current) : featured;
  const Title = archive ? "h1" : "h2";
  function changeOption(key, value) {
    if ((query2.get(key) || "") === value) return;
    const next = new URLSearchParams(query2);
    if (value) next.set(key, value);
    else next.delete(key);
    setQuery(next, { replace: true, preventScrollReset: true });
  }
  return /* @__PURE__ */ jsxs(
    "section",
    {
      id: "work",
      "aria-labelledby": "work-title",
      tabIndex: -1,
      className: "site-container " + (archive ? "page-shell studio-archive" : "studio-section studio-selected"),
      children: [
        /* @__PURE__ */ jsx(
          Index,
          {
            number: archive ? number(projects.length) + " works" : void 0,
            name: archive ? "Archive" : "Projects",
            detail: archive ? "All disciplines" : "Selection"
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "split-heading", children: [
          /* @__PURE__ */ jsxs(Title, { id: "work-title", className: archive ? "studio-page-title" : "type-display", children: [
            archive ? "Projects" : "Selected work",
            /* @__PURE__ */ jsx("span", { "aria-hidden": true, className: "hero-period", children: "." })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "reading-copy", children: archive ? "Browse by discipline or open a project to see the brief, the design decisions and the outcome." : "A selection of digital products, publications, visual identities and packaging." })
        ] }),
        archive && /* @__PURE__ */ jsx(
          ArchiveControls,
          {
            current,
            compact,
            visibleCount: visible.length,
            onChange: changeOption,
            ready
          }
        ),
        /* @__PURE__ */ jsxs(
          "div",
          {
            id: "project-results",
            className: compact ? "studio-project-list" : "studio-project-grid " + (archive ? "studio-archive-grid" : "studio-feature-grid"),
            children: [
              visible.map((project2, index) => /* @__PURE__ */ jsx(
                ProjectCard,
                {
                  archive,
                  filter: current,
                  project: project2,
                  featuredCard: !archive,
                  compact,
                  index
                },
                project2.slug
              )),
              archive && !visible.length && /* @__PURE__ */ jsxs("div", { className: "wide work-empty", children: [
                /* @__PURE__ */ jsx("p", { children: "No projects in this discipline yet." }),
                current && /* @__PURE__ */ jsx(
                  "button",
                  {
                    className: "text-link",
                    type: "button",
                    onClick: () => changeOption("discipline", ""),
                    children: "Show all projects"
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsx("div", { className: "studio-work-end", children: archive ? /* @__PURE__ */ jsx(Action, { href: ARCHIVE, target: "_blank", rel: "noopener noreferrer", children: "Full archive on Behance" }) : /* @__PURE__ */ jsx(Action, { to: "/projects/", primary: true, children: "All projects" }) })
      ]
    }
  );
}
const A = ({ href, children }) => /* @__PURE__ */ jsxs("a", { href, target: "_blank", rel: "noopener noreferrer", className: "text-link", children: [
  children,
  /* @__PURE__ */ jsx("span", { className: "sr-only", children: " (opens in a new tab)" })
] });
const skillCategories = [
  {
    title: "UI & Digital Design",
    groups: [
      {
        label: "Expertise",
        items: [
          "UI Design",
          "Design Systems",
          "Information Architecture",
          "User Flows",
          "Wireframing",
          "High-Fidelity Prototyping",
          "Usability Testing",
          "Responsive Web Design",
          "HTML/CSS"
        ]
      }
    ]
  },
  {
    title: "Visual, Brand & Editorial Design",
    groups: [
      {
        label: "Expertise",
        items: [
          "Visual Identity",
          "Brand Strategy",
          "Packaging Design",
          "Art Direction",
          "Editorial Design",
          "Book Design",
          "Layout Design",
          "Typography",
          "Grid Systems",
          "Pre-Press",
          "Print Production"
        ]
      }
    ]
  },
  {
    title: "Design & Enterprise Tools",
    groups: [
      {
        label: "Tools",
        items: [
          "Figma",
          "Adobe InDesign",
          "Illustrator",
          "Photoshop",
          "Affinity Suite",
          "Miro",
          "Uizard",
          "SAP Business One",
          "EKR KIT"
        ]
      }
    ]
  },
  {
    title: "AI & Automation",
    groups: [
      {
        label: "Workflows",
        items: ["AI-Assisted Design Workflows", "Prompt Engineering", "AI Agents", "n8n"]
      },
      { label: "Platforms", items: ["Lovable", "Claude", "ChatGPT", "Gemini", "Perplexity"] }
    ]
  },
  {
    title: "Languages",
    groups: [
      { label: "Italian", items: ["Native"] },
      {
        label: "English",
        items: ["C2 – EF SET English Certificate (73/100)"]
      }
    ]
  }
];
const experiences = [
  {
    date: "Jun. 2026 – Present",
    title: "Visual & Brand Designer (Freelance)",
    company: "Gyada Cosmetics S.r.l.",
    sub: /* @__PURE__ */ jsx(A, { href: "https://gyadacosmetics.com/", children: "Gyada Cosmetics S.r.l." }),
    place: "Catania, Italy",
    points: [
      [
        "Action",
        "Design packaging and visual communication across multiple cosmetic product lines, from structural layouts and mockups to print-ready artwork."
      ],
      [
        "Result",
        "Define brand consistency guidelines for new product launches and streamline pre-press production workflows."
      ]
    ]
  },
  {
    date: "Feb. 2025 – Present",
    title: "Visual & Editorial Designer (Freelance)",
    company: "Forward magazine",
    sub: /* @__PURE__ */ jsx(A, { href: "https://forward.recentiprogressi.it/it/", children: "Forward magazine (Il Pensiero Scientifico Editore)" }),
    place: "Rome, Italy",
    points: [
      [
        "Action",
        "Lead editorial layout systems and cross-media visual identity for print and digital editions, aligning visual direction with editorial strategy."
      ],
      [
        "Result",
        "Rebuild production workflows to shorten approval cycles and keep a consistent visual system across all issues."
      ]
    ]
  },
  {
    date: "May 2022 – May 2026",
    title: "Visual & Editorial Designer (Freelance)",
    company: "lay0ut magazine",
    sub: /* @__PURE__ */ jsx(A, { href: "https://www.layoutmagazine.it/", children: "lay0ut magazine" }),
    place: "Milan, Italy",
    points: [
      [
        "Action",
        "Designed editorial layouts, modular grid systems, and typographic hierarchies for print and digital publications."
      ],
      [
        "Result",
        "Kept visual consistency and readability across issues and met every publishing deadline."
      ]
    ]
  },
  {
    date: "Jun. 2025 – Jan. 2026",
    title: "Visual & Brand Designer",
    sub: /* @__PURE__ */ jsx(A, { href: "https://www.life-electronics.com/it", children: "Life Electronics S.p.A." }),
    place: "Riposto (CT), Italy",
    points: [
      ["Action", "Designed retail packaging and website/digital updates for electronic product lines."],
      [
        "Result",
        "Synchronized technical product data through EKR KIT and SAP Business One, reducing manual data entry and speeding up time-to-market."
      ]
    ]
  },
  {
    date: "Jul. 2021 – Jan. 2026",
    title: "Visual & Book Designer (Freelance)",
    sub: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Independent clients: Flaco Edizioni Group,",
      " ",
      /* @__PURE__ */ jsx(A, { href: "https://editoririuniti.it", children: "Editori Riuniti" }),
      ",",
      " ",
      /* @__PURE__ */ jsx(A, { href: "https://riccaeditore.it", children: "Ricca Editore" }),
      ", and other publishers"
    ] }),
    place: "Italy",
    points: [
      [
        "Action",
        "Developed visual identity, editorial systems, and typesetting for 12+ independent publishers and academic institutions."
      ],
      ["Result", "Delivered 50+ editorial and brand projects, all print-ready on schedule."]
    ]
  },
  {
    date: "Nov. 2021 – Jan. 2023",
    title: "Graphic Design Intern",
    sub: /* @__PURE__ */ jsx(A, { href: "https://letteraventidue.com/it/", children: "LetteraVentidue Edizioni" }),
    place: "Syracuse, Italy",
    points: [
      [
        "Action",
        "Worked on book architecture, grid systems, and layout for international architecture monographs, including works by Umberto Riva and Giorgio Grassi."
      ],
      ["Result", "Supported production from first layout draft to final print-ready files."]
    ]
  }
];
const education = [
  {
    date: "Oct. 2025 – Apr. 2026",
    title: "Master in Growth Marketing & AI Agents",
    sub: /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(A, { href: "https://www.start2impact.it", children: "start2impact" }),
      " /",
      " ",
      /* @__PURE__ */ jsx(A, { href: "https://www.unimarconi.it/growth-marketing-e-agenti-ai", children: "Unimarconi" })
    ] }),
    place: "Rome, Italy",
    points: [
      [
        "Competencies",
        "UX/UI Discovery, Wireframing, User Testing, SEO Audit, Funnel Marketing, Meta/Google Ads, GA4, SQL, Looker Studio, AI Agent Design."
      ]
    ]
  },
  {
    date: "Sep. – Oct. 2024",
    title: "UX Design Course",
    sub: /* @__PURE__ */ jsx(A, { href: "https://corsoux.it", children: "CorsoUx.it" }),
    points: [["Competencies", "Information Architecture, Wireframing, Interactive Prototyping."]]
  },
  {
    date: "Feb. – Sep. 2023",
    title: "Master Full Stack Web Developer",
    sub: /* @__PURE__ */ jsx(A, { href: "https://boolean.careers", children: "Boolean" }),
    place: "Milan, Italy",
    points: [["Competencies", "HTML/CSS, JavaScript, Responsive Web Design, CMS Integration."]]
  },
  {
    date: "Mar. – Jul. 2021",
    title: "Master in Editorial Publishing (Il lavoro editoriale)",
    sub: /* @__PURE__ */ jsx(A, { href: "https://www.scuoladellibro.it", children: "Scuola del Libro" }),
    place: "Rome, Italy",
    points: [
      [
        "Competencies",
        "Editorial Project Management, Editing, Proofreading, Publishing Supply Chain, Rights & Copyright."
      ]
    ]
  },
  {
    date: "Sep. 2017 – Sep. 2020",
    title: "Bachelor’s Degree in Visual Communication Design",
    sub: /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(A, { href: "https://www.abacatania.it", children: "Academy of Fine Arts of Catania" }),
      " | 110/110 cum laude"
    ] }),
    place: "Catania, Italy",
    points: [
      [
        "Competencies",
        "Editorial Design, Typography, Brand Identity, Web Design, Print Production, Design Theory."
      ]
    ]
  }
];
const highlights = [
  ["50", "Editorial and brand projects"],
  ["12", "Publishers and academic institutions"]
];
function Stats() {
  return /* @__PURE__ */ jsx(
    "section",
    {
      id: "experience",
      "aria-labelledby": "stats-title",
      className: "on-dark studio-section stats-section",
      children: /* @__PURE__ */ jsxs("div", { className: "site-container", children: [
        /* @__PURE__ */ jsx(Index, { number: "04", name: "Experience", detail: "Selected roles" }),
        /* @__PURE__ */ jsxs("div", { className: "split-heading", children: [
          /* @__PURE__ */ jsxs("h2", { id: "stats-title", className: "type-display", children: [
            "Experience",
            /* @__PURE__ */ jsx("span", { className: "hero-period", "aria-hidden": true, children: "." })
          ] }),
          /* @__PURE__ */ jsx(Action, { to: "/bio/", children: "Full CV" })
        ] }),
        /* @__PURE__ */ jsx("dl", { className: "stats-grid", children: highlights.map(([value, label], index) => /* @__PURE__ */ jsxs(Reveal, { delay: index * 0.06, children: [
          /* @__PURE__ */ jsx("dt", { className: "type-meta", children: label }),
          /* @__PURE__ */ jsxs("dd", { className: "type-stat", children: [
            value,
            /* @__PURE__ */ jsx("span", { children: "+" })
          ] })
        ] }, label)) }),
        experiences.slice(0, 3).map(({ date, company, title }) => /* @__PURE__ */ jsxs(Reveal, { as: "article", className: "folio-career-row", children: [
          /* @__PURE__ */ jsx("p", { className: "type-meta", children: date }),
          /* @__PURE__ */ jsx("h3", { className: "type-project", children: company || title }),
          company && /* @__PURE__ */ jsx("p", { children: title })
        ] }, [company, title, date].join("-")))
      ] })
    }
  );
}
const clients = [
  { name: "Apogeo Editore", id: 1 },
  { name: "LetteraVentidue", id: 2 },
  { name: "Ricca Editore", id: 3 },
  { name: "Il Pensiero Scientifico", id: 4 },
  { name: "Flaco Edizioni", id: 5 },
  { name: "Editori Riuniti", id: 6 },
  { name: "Scuola del Libro", id: 7 },
  { name: "Conservatorio Vicenza", id: 8 },
  { name: "Life Electronics", id: 9 },
  { name: "Compagnia Aliberti", id: 10 },
  { name: "lay0ut magazine", id: 12 },
  { name: "Gyada Cosmetics S.r.l.", id: 13 }
];
function Tape() {
  if (!disciplines.length) return null;
  return /* @__PURE__ */ jsx("div", { className: "tape-section type-meta", "aria-hidden": "true", children: [0, 1, 2].map((copy) => /* @__PURE__ */ jsx("div", { className: "tape-track", children: disciplines.map(({ id, label }) => /* @__PURE__ */ jsx("span", { children: label }, id)) }, copy)) });
}
function ClientLogos({ duplicate = false }) {
  return /* @__PURE__ */ jsx("ul", { "aria-hidden": duplicate || void 0, children: clients.map(({ id, name }) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
    Media,
    {
      file: "Logo" + id + ".webp",
      sizes: "(max-width: 400px) 40vw, 176px",
      alt: name,
      fallback: /* @__PURE__ */ jsx("span", { children: name })
    }
  ) }, id)) });
}
function ClientReel() {
  const reduce = useMotionPref();
  const ready = useReady();
  const [play, setPlay] = useState(false);
  const viewport = useRef(null);
  const moving = play && !reduce;
  const canPlay = ready && !reduce && clients.length > 1;
  useEffect(() => {
    if (reduce) {
      setPlay(false);
      return;
    }
    if (!moving || !window.IntersectionObserver) return;
    const node = viewport.current;
    const observer2 = new IntersectionObserver(([entry]) => {
      node.classList.toggle("reel-paused", !entry.isIntersecting);
    });
    observer2.observe(node);
    return () => {
      observer2.disconnect();
      node.classList.remove("reel-paused");
    };
  }, [moving, reduce]);
  return /* @__PURE__ */ jsxs(
    "section",
    {
      className: "clients-section site-container studio-section",
      "aria-labelledby": "clients-title",
      children: [
        /* @__PURE__ */ jsx(Index, { number: "05", name: "Collaborations", detail: "Clients" }),
        /* @__PURE__ */ jsxs("div", { className: "split-heading", children: [
          /* @__PURE__ */ jsxs("h2", { id: "clients-title", className: "type-display", children: [
            "Selected clients",
            /* @__PURE__ */ jsx("span", { "aria-hidden": true, className: "hero-period", children: "." })
          ] }),
          canPlay && /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: "reel-button",
              "aria-controls": "client-logos",
              onClick: () => setPlay((value) => !value),
              children: [
                moving ? /* @__PURE__ */ jsx(Pause, { size: 17, weight: "fill", "aria-hidden": true }) : /* @__PURE__ */ jsx(Play, { size: 17, weight: "fill", "aria-hidden": true }),
                moving ? "Pause and show all" : "Play client reel"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsx("div", { className: "client-window", id: "client-logos", ref: viewport, children: /* @__PURE__ */ jsxs(
          "div",
          {
            className: moving ? "marquee-track" : "static-logos",
            style: { "--reel-time": Math.max(22, clients.length * 4) + "s" },
            children: [
              /* @__PURE__ */ jsx(ClientLogos, {}),
              moving && /* @__PURE__ */ jsx(ClientLogos, { duplicate: true })
            ]
          }
        ) })
      ]
    }
  );
}
function ClientsMarquee() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    clients.length > 0 && /* @__PURE__ */ jsx(ClientReel, {}),
    /* @__PURE__ */ jsxs("section", { id: "enquiries", className: "cta-section on-accent", "aria-labelledby": "cta-title", children: [
      /* @__PURE__ */ jsx(Tape, {}),
      /* @__PURE__ */ jsxs("div", { className: "site-container studio-section", children: [
        /* @__PURE__ */ jsx(Index, { number: "06", name: "Contact", detail: "Enquiries" }),
        /* @__PURE__ */ jsx("h2", { className: "type-display", id: "cta-title", children: "Let’s work together." }),
        /* @__PURE__ */ jsxs("div", { className: "intent-links", children: [
          intents.map(([key, title]) => /* @__PURE__ */ jsx(Action, { to: "/contact/?intent=" + encodeURIComponent(key), children: title }, key)),
          !intents.length && /* @__PURE__ */ jsx(Action, { to: "/contact/", children: "Get in touch" })
        ] })
      ] })
    ] })
  ] });
}
const homeDisciplines = [
  ...disciplines.filter(({ id }) => id !== "ui"),
  ...disciplines.filter(({ id }) => id === "ui")
];
function Home() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(HeroParallax, { items: homeDisciplines }),
    /* @__PURE__ */ jsx(StudioAbout, {}),
    /* @__PURE__ */ jsx(Work, {}),
    /* @__PURE__ */ jsx(Manifesto, { items: homeDisciplines }),
    /* @__PURE__ */ jsx(Stats, {}),
    /* @__PURE__ */ jsx(ClientsMarquee, {})
  ] });
}
function EntryDetails({ item }) {
  if (item.groups) {
    return item.groups.map(({ label, items }) => /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h3", { className: "type-meta", children: label }),
      /* @__PURE__ */ jsx("ul", { className: "skills", children: items.map((value) => /* @__PURE__ */ jsx("li", { children: value }, value)) })
    ] }, label));
  }
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    item.sub && /* @__PURE__ */ jsx("p", { className: "cv-subtitle", children: item.sub }),
    item.place && /* @__PURE__ */ jsx("p", { className: "text-sm", children: item.place }),
    item.points?.length > 0 && /* @__PURE__ */ jsx("ul", { className: "cv-points", children: item.points.map(([key, text]) => /* @__PURE__ */ jsx("li", { children: text }, key)) })
  ] });
}
function Entries({ id, items, title }) {
  const [expanded, setExpanded] = useState(() => /* @__PURE__ */ new Set([0]));
  const ready = useReady();
  if (!items.length) return null;
  const all = expanded.size === items.length;
  const action = all ? "Collapse all" : "Expand all";
  function syncEntry(index, open) {
    setExpanded((previous) => {
      if (previous.has(index) === open) return previous;
      const next = new Set(previous);
      if (open) next.add(index);
      else next.delete(index);
      return next;
    });
  }
  return /* @__PURE__ */ jsxs("section", { className: "cv-block", "aria-labelledby": id + "-title", id, children: [
    /* @__PURE__ */ jsxs("div", { className: "split-heading", children: [
      /* @__PURE__ */ jsx("h2", { className: "type-section", id: id + "-title", children: title }),
      ready && items.length > 1 && /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          className: "text-link",
          onClick: () => setExpanded(all ? /* @__PURE__ */ new Set() : new Set(items.keys())),
          "aria-label": action + " — " + title,
          "aria-controls": id + "-entries",
          children: action
        }
      )
    ] }),
    /* @__PURE__ */ jsx("div", { id: id + "-entries", children: items.map((item, index) => /* @__PURE__ */ jsxs(
      "details",
      {
        open: expanded.has(index),
        onToggle: (event) => syncEntry(index, event.currentTarget.open),
        children: [
          /* @__PURE__ */ jsxs("summary", { children: [
            item.date && /* @__PURE__ */ jsx("span", { className: "type-meta", children: item.date }),
            /* @__PURE__ */ jsx("span", { className: "type-project", children: item.title }),
            /* @__PURE__ */ jsx("span", { className: "cv-indicator", "aria-hidden": "true" })
          ] }),
          /* @__PURE__ */ jsx("div", { id: id + "-" + index, className: "cv-details", children: /* @__PURE__ */ jsx(EntryDetails, { item }) })
        ]
      },
      [item.title, item.date, index].join("-")
    )) })
  ] });
}
function Bio() {
  const ready = useReady();
  const page = useRef(null);
  useEffect(() => {
    let closed = null;
    function prepare() {
      if (closed || !page.current) return;
      closed = page.current.querySelectorAll(".cv-block details:not([open])");
      closed.forEach((entry) => {
        entry.open = true;
      });
    }
    function restore() {
      closed?.forEach((entry) => {
        entry.open = false;
      });
      closed = null;
    }
    window.addEventListener("beforeprint", prepare);
    window.addEventListener("afterprint", restore);
    return () => {
      window.removeEventListener("beforeprint", prepare);
      window.removeEventListener("afterprint", restore);
    };
  }, []);
  return /* @__PURE__ */ jsxs("div", { className: "site-container page-shell bio-page", ref: page, children: [
    /* @__PURE__ */ jsxs("div", { className: "print-heading", children: [
      /* @__PURE__ */ jsx("strong", { children: NAME }),
      /* @__PURE__ */ jsxs("p", { children: [
        "Visual Designer",
        EMAIL && " · " + EMAIL
      ] })
    ] }),
    /* @__PURE__ */ jsxs(Heading, { label: "Profile / Curriculum vitae", title: "About me", children: [
      /* @__PURE__ */ jsx("p", { children: "I’m Alberto Scalia, a visual designer based in Italy. I work with publishers, brands and design teams on print and digital projects." }),
      CV_URL ? /* @__PURE__ */ jsx(Action, { primary: true, href: CV_URL, download: CV_FILE, icon: ArrowDown, children: "Download CV (PDF)" }) : ready && /* @__PURE__ */ jsx(Action, { type: "button", primary: true, icon: Printer, onClick: () => window.print(), children: "Print or save CV" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "bio-grid", children: [
      skillCategories.length > 0 && /* @__PURE__ */ jsx("aside", { className: "bio-sidebar on-dark", "aria-label": "Skills and tools", children: /* @__PURE__ */ jsx(Entries, { items: skillCategories, id: "skills", title: "Skills & tools" }) }),
      /* @__PURE__ */ jsxs("div", { className: skillCategories.length ? "bio-history" : "bio-history wide", children: [
        /* @__PURE__ */ jsx(Entries, { items: experiences, id: "exp", title: "Experience" }),
        /* @__PURE__ */ jsx(Entries, { items: education, id: "edu", title: "Education & training" }),
        /* @__PURE__ */ jsx(Action, { to: "/contact/?intent=role", primary: true, children: "Discuss a role" })
      ] })
    ] })
  ] });
}
const fields = [
  ["name", "Name", 150, "text", "name"],
  ["email", "Email", 254, "email", "email"],
  ["subject", "Subject", 180, "text", "off"],
  ["message", "Message", 5e3, "textarea", "off"]
];
const empty = { name: "", email: "", subject: "", message: "", website: "" };
function validate(input) {
  const errors = {}, values = {};
  for (const [key, label, max] of fields) {
    const v = typeof input[key] === "string" ? input[key].trim() : "";
    values[key] = v;
    if (!v) errors[key] = "Please fill in this field.";
    else if (v.length > max) errors[key] = label + " must be " + max + " characters or fewer.";
    else if (key !== "message" && /[\r\n]/.test(v)) errors[key] = "Use a single line.";
    else if (key === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
      errors[key] = "Enter a complete email address, including the domain.";
  }
  return { values, errors };
}
const draft = (v) => [v.subject, "", v.message, "", v.name, v.email].join("\n");
const mode = config.emailjs ? "send" : EMAIL ? "mail" : "draft";
const labels = { send: "Send message", mail: "Open email app", draft: "Prepare draft" };
const explanations = {
  draft: "Prepare a draft you can copy on this device. Nothing is sent.",
  mail: "Your email app will open with a draft for you to review and send.",
  send: "EmailJS processes your details to deliver this message. Please leave out sensitive information."
};
function CopyButton({ text, label, target }) {
  const [status, setStatus] = useState("");
  const operation = useRef(0);
  const ready = useReady();
  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(""), 5e3);
    return () => clearTimeout(timer);
  }, [status]);
  useEffect(() => {
    setStatus("");
    return () => {
      operation.current += 1;
    };
  }, [text]);
  async function copy() {
    const current = ++operation.current;
    setStatus("");
    try {
      await navigator.clipboard.writeText(text);
      if (current === operation.current) setStatus("Copied.");
    } catch {
      if (current !== operation.current) return;
      const element = target.current;
      if (element?.select) {
        element.focus();
        element.select();
      } else if (element) {
        const range2 = document.createRange();
        range2.selectNodeContents(element);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range2);
      }
      setStatus("Use your device’s Copy command to copy the selected text.");
    }
  }
  return /* @__PURE__ */ jsxs("div", { className: "copy-control", children: [
    ready && /* @__PURE__ */ jsxs("button", { type: "button", className: "text-link", onClick: copy, children: [
      status === "Copied." ? /* @__PURE__ */ jsx(Check, { size: 17, "aria-hidden": true }) : /* @__PURE__ */ jsx(Copy, { size: 17, "aria-hidden": true }),
      label
    ] }),
    /* @__PURE__ */ jsx("span", { className: "block text-sm", role: "status", children: status })
  ] });
}
function DirectChannels() {
  const address = useRef(null);
  if (!EMAIL && !SOCIALS.length) return null;
  return /* @__PURE__ */ jsxs("aside", { className: "contact-sidebar on-dark", "aria-labelledby": "direct-channels", children: [
    /* @__PURE__ */ jsx("h2", { className: "type-section", id: "direct-channels", children: EMAIL ? "Direct channels" : "Elsewhere" }),
    EMAIL && /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("a", { ref: address, className: "text-link contact-address", href: "mailto:" + EMAIL, children: EMAIL }),
      /* @__PURE__ */ jsx(CopyButton, { text: EMAIL, label: "Copy email address", target: address })
    ] }),
    SOCIALS.map(({ name, href }) => /* @__PURE__ */ jsxs(
      "a",
      {
        className: "contact-social",
        target: "_blank",
        rel: "noopener noreferrer",
        href,
        children: [
          name,
          " ",
          /* @__PURE__ */ jsx(ArrowUpRight, { "aria-hidden": true, size: 18 }),
          /* @__PURE__ */ jsx("span", { className: "sr-only", children: " (opens in a new tab)" })
        ]
      },
      href
    ))
  ] });
}
function ContactField({ field, index, value, error, onChange }) {
  const [id, label, max, type, autoComplete] = field;
  const multiline = type === "textarea";
  const Tag = multiline ? "textarea" : "input";
  return /* @__PURE__ */ jsxs("div", { className: index > 1 || multiline ? "wide" : void 0, children: [
    /* @__PURE__ */ jsxs("div", { className: "field-heading", children: [
      /* @__PURE__ */ jsxs("label", { htmlFor: id, children: [
        /* @__PURE__ */ jsxs("span", { "aria-hidden": true, className: "type-meta", children: [
          String(index + 1).padStart(2, "0"),
          " /",
          " "
        ] }),
        label
      ] }),
      multiline && max > 0 && /* @__PURE__ */ jsxs("span", { className: "type-meta field-count", id: id + "-count", children: [
        value.length,
        " / ",
        max,
        /* @__PURE__ */ jsx("span", { className: "sr-only", children: " characters" })
      ] })
    ] }),
    /* @__PURE__ */ jsx(
      Tag,
      {
        className: "contact-field",
        id,
        name: id,
        required: true,
        maxLength: max,
        autoComplete,
        ...multiline ? { rows: 6 } : { type },
        value,
        onChange,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? id + "-error" : multiline && max > 0 ? id + "-count" : void 0
      }
    ),
    error && /* @__PURE__ */ jsx("p", { className: "field-error", id: id + "-error", children: error })
  ] });
}
function Contact() {
  const { search } = useLocation();
  const ready = useReady();
  const requested = new URLSearchParams(search).get("intent");
  const intent = ready && intents.find(([value]) => value === requested);
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [copy, setCopy] = useState("");
  const formRef = useRef(null);
  const draftRef = useRef(null);
  const customSubject = useRef(false);
  const locked = useRef(false);
  const pending2 = status === "sending";
  useEffect(() => {
    if (!ready || customSubject.current || locked.current) return;
    const subject = intent?.[1] || "";
    setForm((previous) => previous.subject === subject ? previous : { ...previous, subject });
    setCopy("");
    setStatus("idle");
    setErrors({});
  }, [intent, ready]);
  useEffect(() => {
    if (status === "invalid") formRef.current?.querySelector('[aria-invalid="true"]')?.focus();
    if (status === "draft" && mode === "draft") draftRef.current?.focus();
  }, [errors, status]);
  function edit(event) {
    const { name, value } = event.target;
    if (name === "subject") customSubject.current = true;
    setForm((previous) => ({ ...previous, [name]: value }));
    if (errors[name]) {
      setErrors((previous) => {
        const next = { ...previous };
        delete next[name];
        return next;
      });
    }
    setStatus("idle");
    setCopy("");
  }
  async function submit(event) {
    event.preventDefault();
    if (!ready || locked.current) return;
    const valuesFromForm = new FormData(event.currentTarget);
    const input = { ...form };
    for (const [name, value] of valuesFromForm) {
      if (Object.prototype.hasOwnProperty.call(input, name) && typeof value === "string")
        input[name] = value;
    }
    if (input.website) {
      setStatus("error");
      return;
    }
    const { values, errors: next } = validate(input);
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("invalid");
      return;
    }
    const body = draft(values);
    setCopy("");
    if (mode !== "send") {
      setCopy(body);
      setStatus("draft");
      if (mode === "mail") {
        window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(values.subject) + "&body=" + encodeURIComponent(body);
      }
      return;
    }
    locked.current = true;
    setStatus("sending");
    try {
      const { default: emailjs2 } = await import("@emailjs/browser");
      const [service, template, publicKey] = config.emailjs;
      await emailjs2.send(
        service,
        template,
        { ...values, current_time: (/* @__PURE__ */ new Date()).toISOString() },
        { publicKey }
      );
      customSubject.current = false;
      setForm({ ...empty, subject: intent?.[1] || "" });
      setStatus("success");
    } catch {
      setStatus("error");
      setCopy(body);
    } finally {
      locked.current = false;
    }
  }
  return /* @__PURE__ */ jsxs("div", { className: "site-container page-shell contact-page", children: [
    /* @__PURE__ */ jsx(Heading, { title: "Let’s talk", label: "Contact / Enquiries", children: /* @__PURE__ */ jsx("p", { children: intent?.[2] || "Have a project, a collaboration or a design role in mind? Tell me what you need and when you’d like to start." }) }),
    /* @__PURE__ */ jsxs("div", { className: "contact-grid", children: [
      /* @__PURE__ */ jsx(DirectChannels, {}),
      /* @__PURE__ */ jsxs("section", { className: "contact-form-panel", "aria-labelledby": "form-heading", children: [
        /* @__PURE__ */ jsx("h2", { className: "type-section", id: "form-heading", children: mode === "draft" ? "Prepare a brief" : "Write to me" }),
        /* @__PURE__ */ jsxs("p", { className: "reading-copy", id: "form-info", children: [
          explanations[mode],
          " All fields are required.",
          " ",
          /* @__PURE__ */ jsx(Link, { className: "text-link", to: "/legal/", children: "Privacy & credits" })
        ] }),
        /* @__PURE__ */ jsx("noscript", { children: "Enable JavaScript to use this form." }),
        /* @__PURE__ */ jsxs(
          "form",
          {
            id: "contact-form",
            ref: formRef,
            onSubmit: submit,
            method: "post",
            noValidate: true,
            "aria-busy": pending2,
            "aria-describedby": "form-info",
            children: [
              /* @__PURE__ */ jsxs("fieldset", { disabled: !ready || pending2, className: "form-grid", children: [
                /* @__PURE__ */ jsx("legend", { className: "sr-only", children: "Your contact details and message" }),
                fields.map((field, index) => /* @__PURE__ */ jsx(
                  ContactField,
                  {
                    field,
                    index,
                    value: form[field[0]] ?? "",
                    error: errors[field[0]],
                    onChange: edit
                  },
                  field[0]
                )),
                /* @__PURE__ */ jsx("div", { hidden: true, children: /* @__PURE__ */ jsxs("label", { children: [
                  "Website",
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      name: "website",
                      tabIndex: -1,
                      autoComplete: "off",
                      value: form.website ?? "",
                      onChange: edit
                    }
                  )
                ] }) })
              ] }),
              /* @__PURE__ */ jsx(
                Action,
                {
                  id: "submit-btn",
                  type: "submit",
                  primary: true,
                  "aria-disabled": pending2,
                  disabled: !ready || pending2,
                  children: pending2 ? "Sending…" : labels[mode]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxs("p", { role: "status", className: "form-status", children: [
          status === "success" && "Message accepted for delivery. Thank you.",
          pending2 && "Sending your message…",
          status === "draft" && (mode === "mail" ? "Review and send the draft in your email app. A copy is available below." : "Draft prepared. No message has been sent.")
        ] }),
        status === "invalid" && /* @__PURE__ */ jsx("p", { role: "alert", children: "Check the marked fields." }),
        status === "error" && /* @__PURE__ */ jsx("p", { role: "alert", children: "Delivery could not be confirmed. Keep a copy and check your connection before trying again." }),
        copy && /* @__PURE__ */ jsxs("div", { className: "draft", children: [
          /* @__PURE__ */ jsx("label", { htmlFor: "draft", children: "Your draft" }),
          /* @__PURE__ */ jsx(
            "textarea",
            {
              ref: draftRef,
              className: "contact-field",
              id: "draft",
              readOnly: true,
              wrap: "soft",
              rows: 8,
              value: copy
            }
          ),
          /* @__PURE__ */ jsx(CopyButton, { text: copy, label: "Copy draft", target: draftRef })
        ] })
      ] })
    ] })
  ] });
}
const sections = [
  ["site-use", "Using this site"],
  ["privacy", "Contact and privacy"],
  ["credits", "Design and licences"]
];
const licences = [
  ["inter-license.txt", "Inter · SIL Open Font License 1.1"],
  ["phosphor-license.txt", "Phosphor icons · MIT"],
  ["licenses.txt", "Software licences"]
];
function LegalSection({ index, children }) {
  const [id, title] = sections[index];
  return /* @__PURE__ */ jsxs("section", { className: "case-section", id, "aria-labelledby": id + "-title", tabIndex: -1, children: [
    /* @__PURE__ */ jsx("h2", { className: "type-project", id: id + "-title", children: title }),
    /* @__PURE__ */ jsx("div", { className: "reading-copy", children })
  ] });
}
function Legal() {
  const base2 = (config.base || "/").replace(/\/*$/, "/");
  return /* @__PURE__ */ jsxs("article", { className: "site-container page-shell legal-page", children: [
    /* @__PURE__ */ jsxs(Heading, { title: "Privacy & credits", label: "Site information", children: [
      /* @__PURE__ */ jsxs("p", { children: [
        NAME,
        " · Visual Designer",
        /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx("br", {}),
          "P.IVA ",
          VAT
        ] })
      ] }),
      EMAIL && /* @__PURE__ */ jsx("a", { href: "mailto:" + EMAIL, className: "text-link", children: EMAIL })
    ] }),
    /* @__PURE__ */ jsx("nav", { className: "legal-index", "aria-label": "On this page", children: sections.map(([id, title]) => /* @__PURE__ */ jsxs("a", { href: "#" + id, children: [
      title,
      " ",
      /* @__PURE__ */ jsx(ArrowDown, { size: 16, "aria-hidden": true })
    ] }, id)) }),
    /* @__PURE__ */ jsxs(LegalSection, { index: 0, children: [
      /* @__PURE__ */ jsx("p", { children: "The portfolio code uses no advertising or analytics cookies. It saves the “Reduce motion” choice in this browser’s local storage when you turn it on. Turn it off to remove that preference. Your operating system setting still applies." }),
      /* @__PURE__ */ jsx("p", { children: "The host receives technical request data such as an IP address to serve each page. External sites process visits under their own privacy policies when you follow a link." })
    ] }),
    /* @__PURE__ */ jsxs(LegalSection, { index: 1, children: [
      /* @__PURE__ */ jsxs("p", { children: [
        config.emailjs ? "On submission, EmailJS receives your name, email, subject, message and submission time for delivery." : EMAIL ? "The form prepares a message in your email app. Sending it uses your email provider." : "The preview creates a draft in this page only. The site does not send your form data to a recipient.",
        " ",
        "Copying text places it on your device clipboard."
      ] }),
      /* @__PURE__ */ jsx("p", { children: "This is a preview. The full privacy notice is pending confirmation of the hosting and contact arrangements." })
    ] }),
    /* @__PURE__ */ jsxs(LegalSection, { index: 2, children: [
      /* @__PURE__ */ jsx("p", { children: "Portfolio of Alberto Scalia. Project names, marks and artwork belong to their respective rights holders. Collaborators are credited in the project notes. Geometric index graphics identify entries and are separate from the original artwork." }),
      /* @__PURE__ */ jsx("ul", { className: "licence-links", children: licences.map(([file, label]) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { className: "text-link", href: base2 + "generated/" + file, children: label }) }, file)) })
    ] })
  ] });
}
function Footer() {
  const reduce = useMotionPref();
  const off = useMotionOff();
  const ready = useReady();
  function backToTop() {
    document.getElementById("main")?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }
  return /* @__PURE__ */ jsx("footer", { className: "site-footer on-dark", children: /* @__PURE__ */ jsxs("div", { className: "site-container", children: [
    /* @__PURE__ */ jsxs("div", { className: "footer-grid", children: [
      /* @__PURE__ */ jsxs("div", { className: "footer-identity", children: [
        /* @__PURE__ */ jsxs(Link, { to: "/", className: "nav-wordmark", "aria-label": NAME + ", home", children: [
          "alberto scalia",
          /* @__PURE__ */ jsx("span", { className: "wordmark-mark", "aria-hidden": true, children: "." })
        ] }),
        /* @__PURE__ */ jsx("p", { children: "Visual Designer" }),
        EMAIL && /* @__PURE__ */ jsx("a", { href: "mailto:" + EMAIL, className: "text-link", children: EMAIL })
      ] }),
      /* @__PURE__ */ jsxs("nav", { "aria-labelledby": "footer-index", children: [
        /* @__PURE__ */ jsx("h2", { className: "type-meta", id: "footer-index", children: "Index" }),
        LINKS.map(([to, label]) => /* @__PURE__ */ jsx(NavLink, { to, end: true, children: label }, to)),
        !LINKS.some(([to]) => to === "/legal/") && /* @__PURE__ */ jsx(NavLink, { to: "/legal/", end: true, children: "Privacy & credits" })
      ] }),
      SOCIALS.length > 0 && /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h2", { className: "type-meta", id: "footer-social", children: "Elsewhere" }),
        /* @__PURE__ */ jsx("ul", { "aria-labelledby": "footer-social", children: SOCIALS.map(({ name, href }) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", { target: "_blank", rel: "noopener noreferrer", href, children: [
          name,
          " ",
          /* @__PURE__ */ jsx(ArrowUpRight, { "aria-hidden": true, size: 16 }),
          /* @__PURE__ */ jsx("span", { className: "sr-only", children: " (opens in a new tab)" })
        ] }) }, href)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "footer-baseline", children: [
      /* @__PURE__ */ jsxs("p", { children: [
        "© ",
        config.year,
        " ",
        NAME,
        " · P.IVA " + VAT
      ] }),
      ready && /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsxs(
          "button",
          {
            className: "motion-toggle",
            type: "button",
            "aria-pressed": off,
            "aria-describedby": reduce && !off ? "system-motion" : void 0,
            onClick: () => setMotionOff(!off),
            children: [
              "Reduce motion ",
              /* @__PURE__ */ jsx("span", { "aria-hidden": true, children: off ? "On" : reduce ? "System" : "Off" })
            ]
          }
        ),
        reduce && !off && /* @__PURE__ */ jsx("span", { className: "sr-only", id: "system-motion", children: "Motion is already reduced by your device settings." }),
        /* @__PURE__ */ jsx(Action, { type: "button", icon: ArrowUp, onClick: backToTop, children: "Back to top" })
      ] })
    ] })
  ] }) });
}
function NotFound() {
  return /* @__PURE__ */ jsxs("section", { className: "site-container page-shell", children: [
    /* @__PURE__ */ jsx(Heading, { title: "Page not found", label: "404", children: /* @__PURE__ */ jsx(Link, { to: "/", className: "text-link", children: "Go home" }) }),
    /* @__PURE__ */ jsx(Action, { primary: true, to: "/projects/", children: "Browse projects" })
  ] });
}
function View({ page }) {
  if (page.project) return /* @__PURE__ */ jsx(ProjectDetail, { project: page.project });
  switch (page.path) {
    case "/":
      return /* @__PURE__ */ jsx(Home, {});
    case "/projects/":
      return /* @__PURE__ */ jsx(Work, { archive: true });
    case "/bio/":
      return /* @__PURE__ */ jsx(Bio, {});
    case "/contact/":
      return /* @__PURE__ */ jsx(Contact, {});
    case "/legal/":
      return /* @__PURE__ */ jsx(Legal, {});
    default:
      return /* @__PURE__ */ jsx(NotFound, {});
  }
}
function App() {
  const location = useLocation();
  const page = lookup(location.pathname);
  const action = useNavigationType();
  const previous = useRef(null);
  usePageTitle(page);
  useEffect(() => {
    const before = previous.current;
    previous.current = location;
    if (before?.key === location.key) return;
    if (before && before.pathname === location.pathname && before.hash === location.hash && location.search !== before.search)
      return;
    const hash = location.hash.slice(1) || location.state?.scrollTo;
    if (!before && !hash) return;
    if (before && before.pathname !== location.pathname)
      document.getElementById("main")?.setAttribute("data-transition", "");
    const frame = requestAnimationFrame(() => {
      const back = action === "POP" && before && lookup(before.pathname).project;
      const target = back && document.getElementById("card-" + back.slug) || hash && document.getElementById(hash) || document.getElementById("main");
      if (!target) return;
      target.focus({ preventScroll: true });
      if (target.id === "main") window.scrollTo(0, 0);
      else target.scrollIntoView({ block: back ? "center" : "start", behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [location, action]);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Navbar, { page }),
    /* @__PURE__ */ jsx("main", { id: "main", tabIndex: -1, children: /* @__PURE__ */ jsx(View, { page }) }, page.path),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
function render(page) {
  const tree = /* @__PURE__ */ jsx(StaticRouter, { basename: config.base, location: config.base + page.path.slice(1), children: /* @__PURE__ */ jsx(App, {}) });
  return { html: renderToString(tree), head: headData(page) };
}
export {
  absolute,
  config,
  missing,
  pages,
  render
};
