import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { renderToString } from "react-dom/server";
import { useLocation, Link, useSearchParams, NavLink, useNavigationType, StaticRouter } from "react-router-dom";
import { useEffect, Children, useRef, useSyncExternalStore, useState, useCallback, Suspense, Component, useMemo } from "react";
import { List, X, ArrowUpRight, ArrowDown, ArrowLeft, SquaresFour, Rows, Plus, CaretLeft, CaretRight, Pause, Play, Printer, Check, Copy, ArrowUp } from "@phosphor-icons/react";
const base$1 = "/portfolio/";
const origin = "https://albertoscalia.github.io";
const indexable = true;
const email = "albscalia@gmail.com";
const cv = "Alberto-Scalia-CV.pdf";
const social = [{ "name": "LinkedIn", "href": "https://www.linkedin.com/in/alberto-scalia/" }, { "name": "Behance", "href": "https://www.behance.net/albescalia" }, { "name": "GitHub", "href": "https://github.com/AlbertoScalia" }];
const emailjs = null;
const year = 2026;
const media = /* @__PURE__ */ JSON.parse('{"cover-project1.webp":{"src":"/portfolio/assets/images/cover-project1.webp","width":4000,"height":2250,"webp":"/portfolio/generated/cover-project1-400.webp 400w, /portfolio/generated/cover-project1-800.webp 800w, /portfolio/generated/cover-project1-1280.webp 1280w, /portfolio/generated/cover-project1-1920.webp 1920w, /portfolio/generated/cover-project1-2048.webp 2048w","avif":"/portfolio/generated/cover-project1-400.avif 400w, /portfolio/generated/cover-project1-800.avif 800w, /portfolio/generated/cover-project1-1280.avif 1280w, /portfolio/generated/cover-project1-1920.avif 1920w, /portfolio/generated/cover-project1-2048.avif 2048w","alt":"Isola Bio logo over a field of wheat."},"cover-project2.webp":{"src":"/portfolio/assets/images/cover-project2.webp","width":4000,"height":2250,"webp":"/portfolio/generated/cover-project2-400.webp 400w, /portfolio/generated/cover-project2-800.webp 800w, /portfolio/generated/cover-project2-1280.webp 1280w, /portfolio/generated/cover-project2-1920.webp 1920w, /portfolio/generated/cover-project2-2048.webp 2048w","avif":"/portfolio/generated/cover-project2-400.avif 400w, /portfolio/generated/cover-project2-800.avif 800w, /portfolio/generated/cover-project2-1280.avif 1280w, /portfolio/generated/cover-project2-1920.avif 1920w, /portfolio/generated/cover-project2-2048.avif 2048w","alt":"Glacier travel app screens under a teal title treatment."},"cover-project3.webp":{"src":"/portfolio/assets/images/cover-project3.webp","width":4000,"height":2250,"webp":"/portfolio/generated/cover-project3-400.webp 400w, /portfolio/generated/cover-project3-800.webp 800w, /portfolio/generated/cover-project3-1280.webp 1280w, /portfolio/generated/cover-project3-1920.webp 1920w, /portfolio/generated/cover-project3-2048.webp 2048w","avif":"/portfolio/generated/cover-project3-400.avif 400w, /portfolio/generated/cover-project3-800.avif 800w, /portfolio/generated/cover-project3-1280.avif 1280w, /portfolio/generated/cover-project3-1920.avif 1920w, /portfolio/generated/cover-project3-2048.avif 2048w","alt":"White Forward masthead on a textured orange field."},"cover-project4.webp":{"src":"/portfolio/assets/images/cover-project4.webp","width":4000,"height":2500,"webp":"/portfolio/generated/cover-project4-400.webp 400w, /portfolio/generated/cover-project4-800.webp 800w, /portfolio/generated/cover-project4-1280.webp 1280w, /portfolio/generated/cover-project4-1920.webp 1920w, /portfolio/generated/cover-project4-2048.webp 2048w","avif":"/portfolio/generated/cover-project4-400.avif 400w, /portfolio/generated/cover-project4-800.avif 800w, /portfolio/generated/cover-project4-1280.avif 1280w, /portfolio/generated/cover-project4-1920.avif 1920w, /portfolio/generated/cover-project4-2048.avif 2048w","alt":"White lay0ut magazine wordmark on a blue photographic background."},"cover-project5.webp":{"src":"/portfolio/assets/images/cover-project5.webp","width":4000,"height":2500,"webp":"/portfolio/generated/cover-project5-400.webp 400w, /portfolio/generated/cover-project5-800.webp 800w, /portfolio/generated/cover-project5-1280.webp 1280w, /portfolio/generated/cover-project5-1920.webp 1920w, /portfolio/generated/cover-project5-2048.webp 2048w","avif":"/portfolio/generated/cover-project5-400.avif 400w, /portfolio/generated/cover-project5-800.avif 800w, /portfolio/generated/cover-project5-1280.avif 1280w, /portfolio/generated/cover-project5-1920.avif 1920w, /portfolio/generated/cover-project5-2048.avif 2048w","alt":"Bilingual title of Le chitarre del Pedrollo over the wood grain of a guitar."},"cover-project6.webp":{"src":"/portfolio/assets/images/cover-project6.webp","width":4000,"height":2500,"webp":"/portfolio/generated/cover-project6-400.webp 400w, /portfolio/generated/cover-project6-800.webp 800w, /portfolio/generated/cover-project6-1280.webp 1280w, /portfolio/generated/cover-project6-1920.webp 1920w, /portfolio/generated/cover-project6-2048.webp 2048w","avif":"/portfolio/generated/cover-project6-400.avif 400w, /portfolio/generated/cover-project6-800.avif 800w, /portfolio/generated/cover-project6-1280.avif 1280w, /portfolio/generated/cover-project6-1920.avif 1920w, /portfolio/generated/cover-project6-2048.avif 2048w","alt":"Flacowski wordmark over a diagonal grid of book covers."},"cover-project7.webp":{"src":"/portfolio/assets/images/cover-project7.webp","width":4000,"height":2250,"webp":"/portfolio/generated/cover-project7-400.webp 400w, /portfolio/generated/cover-project7-800.webp 800w, /portfolio/generated/cover-project7-1280.webp 1280w, /portfolio/generated/cover-project7-1920.webp 1920w, /portfolio/generated/cover-project7-2048.webp 2048w","avif":"/portfolio/generated/cover-project7-400.avif 400w, /portfolio/generated/cover-project7-800.avif 800w, /portfolio/generated/cover-project7-1280.avif 1280w, /portfolio/generated/cover-project7-1920.avif 1920w, /portfolio/generated/cover-project7-2048.avif 2048w","alt":"Cassandra lettering superimposed on a dark installation photograph."},"cover-project8.webp":{"src":"/portfolio/assets/images/cover-project8.webp","width":4000,"height":2500,"webp":"/portfolio/generated/cover-project8-400.webp 400w, /portfolio/generated/cover-project8-800.webp 800w, /portfolio/generated/cover-project8-1280.webp 1280w, /portfolio/generated/cover-project8-1920.webp 1920w, /portfolio/generated/cover-project8-2048.webp 2048w","avif":"/portfolio/generated/cover-project8-400.avif 400w, /portfolio/generated/cover-project8-800.avif 800w, /portfolio/generated/cover-project8-1280.avif 1280w, /portfolio/generated/cover-project8-1920.avif 1920w, /portfolio/generated/cover-project8-2048.avif 2048w","alt":"Teal Sócrates festival identity with a football motif on yellow."},"cover-project9.webp":{"src":"/portfolio/assets/images/cover-project9.webp","width":4000,"height":2500,"webp":"/portfolio/generated/cover-project9-400.webp 400w, /portfolio/generated/cover-project9-800.webp 800w, /portfolio/generated/cover-project9-1280.webp 1280w, /portfolio/generated/cover-project9-1920.webp 1920w, /portfolio/generated/cover-project9-2048.webp 2048w","avif":"/portfolio/generated/cover-project9-400.avif 400w, /portfolio/generated/cover-project9-800.avif 800w, /portfolio/generated/cover-project9-1280.avif 1280w, /portfolio/generated/cover-project9-1920.avif 1920w, /portfolio/generated/cover-project9-2048.avif 2048w","alt":"Life Electronics lettering over red and white catalogue spreads."},"cover-project10.webp":{"src":"/portfolio/assets/images/cover-project10.webp","width":4000,"height":2500,"webp":"/portfolio/generated/cover-project10-400.webp 400w, /portfolio/generated/cover-project10-800.webp 800w, /portfolio/generated/cover-project10-1280.webp 1280w, /portfolio/generated/cover-project10-1920.webp 1920w, /portfolio/generated/cover-project10-2048.webp 2048w","avif":"/portfolio/generated/cover-project10-400.avif 400w, /portfolio/generated/cover-project10-800.avif 800w, /portfolio/generated/cover-project10-1280.avif 1280w, /portfolio/generated/cover-project10-1920.avif 1920w, /portfolio/generated/cover-project10-2048.avif 2048w","alt":"Exhibition title in white over a dark halftone portrait."},"detail1.webp":{"src":"/portfolio/assets/images/detail1.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail1-400.webp 400w, /portfolio/generated/detail1-800.webp 800w, /portfolio/generated/detail1-1280.webp 1280w, /portfolio/generated/detail1-1920.webp 1920w, /portfolio/generated/detail1-2048.webp 2048w","avif":"/portfolio/generated/detail1-400.avif 400w, /portfolio/generated/detail1-800.avif 800w, /portfolio/generated/detail1-1280.avif 1280w, /portfolio/generated/detail1-1920.avif 1920w, /portfolio/generated/detail1-2048.avif 2048w","alt":"Isola Bio discovery board with survey charts and a competitor comparison."},"detail2.webp":{"src":"/portfolio/assets/images/detail2.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail2-400.webp 400w, /portfolio/generated/detail2-800.webp 800w, /portfolio/generated/detail2-1280.webp 1280w, /portfolio/generated/detail2-1920.webp 1920w, /portfolio/generated/detail2-2048.webp 2048w","avif":"/portfolio/generated/detail2-400.avif 400w, /portfolio/generated/detail2-800.avif 800w, /portfolio/generated/detail2-1280.avif 1280w, /portfolio/generated/detail2-1920.avif 1920w, /portfolio/generated/detail2-2048.avif 2048w","alt":"Navigation hierarchy and wireframe sequences for the online shop."},"detail3.webp":{"src":"/portfolio/assets/images/detail3.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail3-400.webp 400w, /portfolio/generated/detail3-800.webp 800w, /portfolio/generated/detail3-1280.webp 1280w, /portfolio/generated/detail3-1920.webp 1920w, /portfolio/generated/detail3-2048.webp 2048w","avif":"/portfolio/generated/detail3-400.avif 400w, /portfolio/generated/detail3-800.avif 800w, /portfolio/generated/detail3-1280.avif 1280w, /portfolio/generated/detail3-1920.avif 1920w, /portfolio/generated/detail3-2048.avif 2048w","alt":"Design system reference with type samples, colour scales and reusable components."},"detail4.webp":{"src":"/portfolio/assets/images/detail4.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail4-400.webp 400w, /portfolio/generated/detail4-800.webp 800w, /portfolio/generated/detail4-1280.webp 1280w, /portfolio/generated/detail4-1920.webp 1920w, /portfolio/generated/detail4-2048.webp 2048w","avif":"/portfolio/generated/detail4-400.avif 400w, /portfolio/generated/detail4-800.avif 800w, /portfolio/generated/detail4-1280.avif 1280w, /portfolio/generated/detail4-1920.avif 1920w, /portfolio/generated/detail4-2048.avif 2048w","alt":"Annotated shopping flow and summary of the moderated usability tests."},"detail5.webp":{"src":"/portfolio/assets/images/detail5.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail5-400.webp 400w, /portfolio/generated/detail5-800.webp 800w, /portfolio/generated/detail5-1280.webp 1280w, /portfolio/generated/detail5-1920.webp 1920w, /portfolio/generated/detail5-2048.webp 2048w","avif":"/portfolio/generated/detail5-400.avif 400w, /portfolio/generated/detail5-800.avif 800w, /portfolio/generated/detail5-1280.avif 1280w, /portfolio/generated/detail5-1920.avif 1920w, /portfolio/generated/detail5-2048.avif 2048w","alt":"Desktop and mobile views of the shop against a wheat field."},"detail6.webp":{"src":"/portfolio/assets/images/detail6.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail6-400.webp 400w, /portfolio/generated/detail6-800.webp 800w, /portfolio/generated/detail6-1280.webp 1280w, /portfolio/generated/detail6-1920.webp 1920w, /portfolio/generated/detail6-2048.webp 2048w","avif":"/portfolio/generated/detail6-400.avif 400w, /portfolio/generated/detail6-800.avif 800w, /portfolio/generated/detail6-1280.avif 1280w, /portfolio/generated/detail6-1920.avif 1920w, /portfolio/generated/detail6-2048.avif 2048w","alt":"Glacier user research charts and two persona boards."},"detail7.webp":{"src":"/portfolio/assets/images/detail7.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail7-400.webp 400w, /portfolio/generated/detail7-800.webp 800w, /portfolio/generated/detail7-1280.webp 1280w, /portfolio/generated/detail7-1920.webp 1920w, /portfolio/generated/detail7-2048.webp 2048w","avif":"/portfolio/generated/detail7-400.avif 400w, /portfolio/generated/detail7-800.avif 800w, /portfolio/generated/detail7-1280.avif 1280w, /portfolio/generated/detail7-1920.avif 1920w, /portfolio/generated/detail7-2048.avif 2048w","alt":"App navigation diagrams alongside initial sketches and wireframes."},"detail8.webp":{"src":"/portfolio/assets/images/detail8.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail8-400.webp 400w, /portfolio/generated/detail8-800.webp 800w, /portfolio/generated/detail8-1280.webp 1280w, /portfolio/generated/detail8-1920.webp 1920w, /portfolio/generated/detail8-2048.webp 2048w","avif":"/portfolio/generated/detail8-400.avif 400w, /portfolio/generated/detail8-800.avif 800w, /portfolio/generated/detail8-1280.avif 1280w, /portfolio/generated/detail8-1920.avif 1920w, /portfolio/generated/detail8-2048.avif 2048w","alt":"Green colour scales, icons and interface components for Glacier."},"detail9.webp":{"src":"/portfolio/assets/images/detail9.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail9-400.webp 400w, /portfolio/generated/detail9-800.webp 800w, /portfolio/generated/detail9-1280.webp 1280w, /portfolio/generated/detail9-1920.webp 1920w, /portfolio/generated/detail9-2048.webp 2048w","avif":"/portfolio/generated/detail9-400.avif 400w, /portfolio/generated/detail9-800.avif 800w, /portfolio/generated/detail9-1280.avif 1280w, /portfolio/generated/detail9-1920.avif 1920w, /portfolio/generated/detail9-2048.avif 2048w","alt":"Angled grid of phones showing the expedition feed and destination pages."},"detail10.webp":{"src":"/portfolio/assets/images/detail10.webp","width":8000,"height":4500,"webp":"/portfolio/generated/detail10-400.webp 400w, /portfolio/generated/detail10-800.webp 800w, /portfolio/generated/detail10-1280.webp 1280w, /portfolio/generated/detail10-1920.webp 1920w, /portfolio/generated/detail10-2048.webp 2048w","avif":"/portfolio/generated/detail10-400.avif 400w, /portfolio/generated/detail10-800.avif 800w, /portfolio/generated/detail10-1280.avif 1280w, /portfolio/generated/detail10-1920.avif 1920w, /portfolio/generated/detail10-2048.avif 2048w","alt":"Eight Forward covers in two rows, each with a distinct colour and vertical title."},"detail11.webp":{"src":"/portfolio/assets/images/detail11.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail11-400.webp 400w, /portfolio/generated/detail11-800.webp 800w, /portfolio/generated/detail11-1280.webp 1280w, /portfolio/generated/detail11-1920.webp 1920w, /portfolio/generated/detail11-2048.webp 2048w","avif":"/portfolio/generated/detail11-400.avif 400w, /portfolio/generated/detail11-800.avif 800w, /portfolio/generated/detail11-1280.avif 1280w, /portfolio/generated/detail11-1920.avif 1920w, /portfolio/generated/detail11-2048.avif 2048w","alt":"Forward spread combining a headline about the future with green and red charts."},"detail12.webp":{"src":"/portfolio/assets/images/detail12.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail12-400.webp 400w, /portfolio/generated/detail12-800.webp 800w, /portfolio/generated/detail12-1280.webp 1280w, /portfolio/generated/detail12-1920.webp 1920w, /portfolio/generated/detail12-2048.webp 2048w","avif":"/portfolio/generated/detail12-400.avif 400w, /portfolio/generated/detail12-800.avif 800w, /portfolio/generated/detail12-1280.avif 1280w, /portfolio/generated/detail12-1920.avif 1920w, /portfolio/generated/detail12-2048.avif 2048w","alt":"Two-page feature on pharmaceutical spending with a red headline and line chart."},"detail13.webp":{"src":"/portfolio/assets/images/detail13.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail13-400.webp 400w, /portfolio/generated/detail13-800.webp 800w, /portfolio/generated/detail13-1280.webp 1280w, /portfolio/generated/detail13-1920.webp 1920w, /portfolio/generated/detail13-2048.webp 2048w","avif":"/portfolio/generated/detail13-400.avif 400w, /portfolio/generated/detail13-800.avif 800w, /portfolio/generated/detail13-1280.avif 1280w, /portfolio/generated/detail13-1920.avif 1920w, /portfolio/generated/detail13-2048.avif 2048w","alt":"Facing articles with orange and blue headlines and highlighted quotations."},"detail14.webp":{"src":"/portfolio/assets/images/detail14.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail14-400.webp 400w, /portfolio/generated/detail14-800.webp 800w, /portfolio/generated/detail14-1280.webp 1280w, /portfolio/generated/detail14-1920.webp 1920w, /portfolio/generated/detail14-2048.webp 2048w","avif":"/portfolio/generated/detail14-400.avif 400w, /portfolio/generated/detail14-800.avif 800w, /portfolio/generated/detail14-1280.avif 1280w, /portfolio/generated/detail14-1920.avif 1920w, /portfolio/generated/detail14-2048.avif 2048w","alt":"Close-up of the print grid and a yellow-to-red timeline."},"detail15.webp":{"src":"/portfolio/assets/images/detail15.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail15-400.webp 400w, /portfolio/generated/detail15-800.webp 800w, /portfolio/generated/detail15-1280.webp 1280w, /portfolio/generated/detail15-1920.webp 1920w, /portfolio/generated/detail15-2048.webp 2048w","avif":"/portfolio/generated/detail15-400.avif 400w, /portfolio/generated/detail15-800.avif 800w, /portfolio/generated/detail15-1280.avif 1280w, /portfolio/generated/detail15-1920.avif 1920w, /portfolio/generated/detail15-2048.avif 2048w","alt":"Three lay0ut magazine covers arranged on a blue background."},"detail16.webp":{"src":"/portfolio/assets/images/detail16.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail16-400.webp 400w, /portfolio/generated/detail16-800.webp 800w, /portfolio/generated/detail16-1280.webp 1280w, /portfolio/generated/detail16-1920.webp 1920w, /portfolio/generated/detail16-2048.webp 2048w","avif":"/portfolio/generated/detail16-400.avif 400w, /portfolio/generated/detail16-800.avif 800w, /portfolio/generated/detail16-1280.avif 1280w, /portfolio/generated/detail16-1920.avif 1920w, /portfolio/generated/detail16-2048.avif 2048w","alt":"Photographic cover alongside a spread pairing a single column of text with an illustration."},"detail17.webp":{"src":"/portfolio/assets/images/detail17.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail17-400.webp 400w, /portfolio/generated/detail17-800.webp 800w, /portfolio/generated/detail17-1280.webp 1280w, /portfolio/generated/detail17-1920.webp 1920w, /portfolio/generated/detail17-2048.webp 2048w","avif":"/portfolio/generated/detail17-400.avif 400w, /portfolio/generated/detail17-800.avif 800w, /portfolio/generated/detail17-1280.avif 1280w, /portfolio/generated/detail17-1920.avif 1920w, /portfolio/generated/detail17-2048.avif 2048w","alt":"Cover and interior spread with oversized black type and a multicolour image."},"detail18.webp":{"src":"/portfolio/assets/images/detail18.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail18-400.webp 400w, /portfolio/generated/detail18-800.webp 800w, /portfolio/generated/detail18-1280.webp 1280w, /portfolio/generated/detail18-1920.webp 1920w, /portfolio/generated/detail18-2048.webp 2048w","avif":"/portfolio/generated/detail18-400.avif 400w, /portfolio/generated/detail18-800.avif 800w, /portfolio/generated/detail18-1280.avif 1280w, /portfolio/generated/detail18-1920.avif 1920w, /portfolio/generated/detail18-2048.avif 2048w","alt":"Pale blue cover and an interior layout with a cyan image and bold headline."},"detail19.webp":{"src":"/portfolio/assets/images/detail19.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail19-400.webp 400w, /portfolio/generated/detail19-800.webp 800w, /portfolio/generated/detail19-1280.webp 1280w, /portfolio/generated/detail19-1920.webp 1920w, /portfolio/generated/detail19-2048.webp 2048w","avif":"/portfolio/generated/detail19-400.avif 400w, /portfolio/generated/detail19-800.avif 800w, /portfolio/generated/detail19-1280.avif 1280w, /portfolio/generated/detail19-1920.avif 1920w, /portfolio/generated/detail19-2048.avif 2048w","alt":"Wood-grain guitar book cover and open spread with instrument photographs and captions."},"detail20.webp":{"src":"/portfolio/assets/images/detail20.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail20-400.webp 400w, /portfolio/generated/detail20-800.webp 800w, /portfolio/generated/detail20-1280.webp 1280w, /portfolio/generated/detail20-1920.webp 1920w, /portfolio/generated/detail20-2048.webp 2048w","avif":"/portfolio/generated/detail20-400.avif 400w, /portfolio/generated/detail20-800.avif 800w, /portfolio/generated/detail20-1280.avif 1280w, /portfolio/generated/detail20-1920.avif 1920w, /portfolio/generated/detail20-2048.avif 2048w","alt":"Sample interior pages and a grid of Flacowski covers on purple wood."},"detail21.webp":{"src":"/portfolio/assets/images/detail21.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail21-400.webp 400w, /portfolio/generated/detail21-800.webp 800w, /portfolio/generated/detail21-1280.webp 1280w, /portfolio/generated/detail21-1920.webp 1920w, /portfolio/generated/detail21-2048.webp 2048w","avif":"/portfolio/generated/detail21-400.avif 400w, /portfolio/generated/detail21-800.avif 800w, /portfolio/generated/detail21-1280.avif 1280w, /portfolio/generated/detail21-1920.avif 1920w, /portfolio/generated/detail21-2048.avif 2048w","alt":"Cassandra identity and folded poster design over a dark installation view."},"detail22.webp":{"src":"/portfolio/assets/images/detail22.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail22-400.webp 400w, /portfolio/generated/detail22-800.webp 800w, /portfolio/generated/detail22-1280.webp 1280w, /portfolio/generated/detail22-1920.webp 1920w, /portfolio/generated/detail22-2048.webp 2048w","avif":"/portfolio/generated/detail22-400.avif 400w, /portfolio/generated/detail22-800.avif 800w, /portfolio/generated/detail22-1280.avif 1280w, /portfolio/generated/detail22-1920.avif 1920w, /portfolio/generated/detail22-2048.avif 2048w","alt":"Two views of the folded programme showing text panels and the photographic front."},"detail23.webp":{"src":"/portfolio/assets/images/detail23.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail23-400.webp 400w, /portfolio/generated/detail23-800.webp 800w, /portfolio/generated/detail23-1280.webp 1280w, /portfolio/generated/detail23-1920.webp 1920w, /portfolio/generated/detail23-2048.webp 2048w","avif":"/portfolio/generated/detail23-400.avif 400w, /portfolio/generated/detail23-800.avif 800w, /portfolio/generated/detail23-1280.avif 1280w, /portfolio/generated/detail23-1920.avif 1920w, /portfolio/generated/detail23-2048.avif 2048w","alt":"Sócrates logo beside the yellow and teal football festival poster."},"detail24.webp":{"src":"/portfolio/assets/images/detail24.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail24-400.webp 400w, /portfolio/generated/detail24-800.webp 800w, /portfolio/generated/detail24-1280.webp 1280w, /portfolio/generated/detail24-1920.webp 1920w, /portfolio/generated/detail24-2048.webp 2048w","avif":"/portfolio/generated/detail24-400.avif 400w, /portfolio/generated/detail24-800.avif 800w, /portfolio/generated/detail24-1280.avif 1280w, /portfolio/generated/detail24-1920.avif 1920w, /portfolio/generated/detail24-2048.avif 2048w","alt":"Festival programme with a green portrait, event schedule and football illustration."},"detail25.webp":{"src":"/portfolio/assets/images/detail25.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail25-400.webp 400w, /portfolio/generated/detail25-800.webp 800w, /portfolio/generated/detail25-1280.webp 1280w, /portfolio/generated/detail25-1920.webp 1920w, /portfolio/generated/detail25-2048.webp 2048w","avif":"/portfolio/generated/detail25-400.avif 400w, /portfolio/generated/detail25-800.avif 800w, /portfolio/generated/detail25-1280.avif 1280w, /portfolio/generated/detail25-1920.avif 1920w, /portfolio/generated/detail25-2048.avif 2048w","alt":"Life Electronics printed brochures and red-framed technical sheets."},"detail26.webp":{"src":"/portfolio/assets/images/detail26.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail26-400.webp 400w, /portfolio/generated/detail26-800.webp 800w, /portfolio/generated/detail26-1280.webp 1280w, /portfolio/generated/detail26-1920.webp 1920w, /portfolio/generated/detail26-2048.webp 2048w","avif":"/portfolio/generated/detail26-400.avif 400w, /portfolio/generated/detail26-800.avif 800w, /portfolio/generated/detail26-1280.avif 1280w, /portfolio/generated/detail26-1920.avif 1920w, /portfolio/generated/detail26-2048.avif 2048w","alt":"Stacked Life product packaging and a technical device box."},"detail27.webp":{"src":"/portfolio/assets/images/detail27.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail27-400.webp 400w, /portfolio/generated/detail27-800.webp 800w, /portfolio/generated/detail27-1280.webp 1280w, /portfolio/generated/detail27-1920.webp 1920w, /portfolio/generated/detail27-2048.webp 2048w","avif":"/portfolio/generated/detail27-400.avif 400w, /portfolio/generated/detail27-800.avif 800w, /portfolio/generated/detail27-1280.avif 1280w, /portfolio/generated/detail27-1920.avif 1920w, /portfolio/generated/detail27-2048.avif 2048w","alt":"Black, white and red exhibition wordmark with monochrome variations."},"detail28.webp":{"src":"/portfolio/assets/images/detail28.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail28-400.webp 400w, /portfolio/generated/detail28-800.webp 800w, /portfolio/generated/detail28-1280.webp 1280w, /portfolio/generated/detail28-1920.webp 1920w, /portfolio/generated/detail28-2048.webp 2048w","avif":"/portfolio/generated/detail28-400.avif 400w, /portfolio/generated/detail28-800.avif 800w, /portfolio/generated/detail28-1280.avif 1280w, /portfolio/generated/detail28-1920.avif 1920w, /portfolio/generated/detail28-2048.avif 2048w","alt":"Dark exhibition poster with a halftone portrait in a red street frame."},"detail29.webp":{"src":"/portfolio/assets/images/detail29.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail29-400.webp 400w, /portfolio/generated/detail29-800.webp 800w, /portfolio/generated/detail29-1280.webp 1280w, /portfolio/generated/detail29-1920.webp 1920w, /portfolio/generated/detail29-2048.webp 2048w","avif":"/portfolio/generated/detail29-400.avif 400w, /portfolio/generated/detail29-800.avif 800w, /portfolio/generated/detail29-1280.avif 1280w, /portfolio/generated/detail29-1920.avif 1920w, /portfolio/generated/detail29-2048.avif 2048w","alt":"Exhibition banners, signboards and printed stationery shown in elevation."},"Logo1.webp":{"src":"/portfolio/assets/images/Logo1.webp","width":300,"height":60,"webp":"/portfolio/generated/Logo1-300.webp 300w","avif":"/portfolio/generated/Logo1-300.avif 300w","alt":""},"Logo2.webp":{"src":"/portfolio/assets/images/Logo2.webp","width":701,"height":225,"webp":"/portfolio/generated/Logo2-400.webp 400w, /portfolio/generated/Logo2-701.webp 701w","avif":"/portfolio/generated/Logo2-400.avif 400w, /portfolio/generated/Logo2-701.avif 701w","alt":""},"Logo3.webp":{"src":"/portfolio/assets/images/Logo3.webp","width":500,"height":52,"webp":"/portfolio/generated/Logo3-400.webp 400w, /portfolio/generated/Logo3-500.webp 500w","avif":"/portfolio/generated/Logo3-400.avif 400w, /portfolio/generated/Logo3-500.avif 500w","alt":""},"Logo4.webp":{"src":"/portfolio/assets/images/Logo4.webp","width":534,"height":200,"webp":"/portfolio/generated/Logo4-400.webp 400w, /portfolio/generated/Logo4-534.webp 534w","avif":"/portfolio/generated/Logo4-400.avif 400w, /portfolio/generated/Logo4-534.avif 534w","alt":""},"Logo5.webp":{"src":"/portfolio/assets/images/Logo5.webp","width":400,"height":134,"webp":"/portfolio/generated/Logo5-400.webp 400w","avif":"/portfolio/generated/Logo5-400.avif 400w","alt":""},"Logo6.webp":{"src":"/portfolio/assets/images/Logo6.webp","width":1800,"height":273,"webp":"/portfolio/generated/Logo6-400.webp 400w, /portfolio/generated/Logo6-800.webp 800w, /portfolio/generated/Logo6-1280.webp 1280w, /portfolio/generated/Logo6-1800.webp 1800w","avif":"/portfolio/generated/Logo6-400.avif 400w, /portfolio/generated/Logo6-800.avif 800w, /portfolio/generated/Logo6-1280.avif 1280w, /portfolio/generated/Logo6-1800.avif 1800w","alt":""},"Logo7.webp":{"src":"/portfolio/assets/images/Logo7.webp","width":757,"height":387,"webp":"/portfolio/generated/Logo7-400.webp 400w, /portfolio/generated/Logo7-757.webp 757w","avif":"/portfolio/generated/Logo7-400.avif 400w, /portfolio/generated/Logo7-757.avif 757w","alt":""},"Logo8.webp":{"src":"/portfolio/assets/images/Logo8.webp","width":1177,"height":395,"webp":"/portfolio/generated/Logo8-400.webp 400w, /portfolio/generated/Logo8-800.webp 800w, /portfolio/generated/Logo8-1177.webp 1177w","avif":"/portfolio/generated/Logo8-400.avif 400w, /portfolio/generated/Logo8-800.avif 800w, /portfolio/generated/Logo8-1177.avif 1177w","alt":""},"Logo9.webp":{"src":"/portfolio/assets/images/Logo9.webp","width":177,"height":77,"webp":"/portfolio/generated/Logo9-177.webp 177w","avif":"/portfolio/generated/Logo9-177.avif 177w","alt":""},"Logo10.webp":{"src":"/portfolio/assets/images/Logo10.webp","width":472,"height":237,"webp":"/portfolio/generated/Logo10-400.webp 400w, /portfolio/generated/Logo10-472.webp 472w","avif":"/portfolio/generated/Logo10-400.avif 400w, /portfolio/generated/Logo10-472.avif 472w","alt":""},"Logo12.webp":{"src":"/portfolio/assets/images/Logo12.webp","width":1773,"height":231,"webp":"/portfolio/generated/Logo12-400.webp 400w, /portfolio/generated/Logo12-800.webp 800w, /portfolio/generated/Logo12-1280.webp 1280w, /portfolio/generated/Logo12-1773.webp 1773w","avif":"/portfolio/generated/Logo12-400.avif 400w, /portfolio/generated/Logo12-800.avif 800w, /portfolio/generated/Logo12-1280.avif 1280w, /portfolio/generated/Logo12-1773.avif 1773w","alt":""},"Logo13.webp":{"src":"/portfolio/assets/images/Logo13.webp","width":1299,"height":353,"webp":"/portfolio/generated/Logo13-400.webp 400w, /portfolio/generated/Logo13-800.webp 800w, /portfolio/generated/Logo13-1280.webp 1280w, /portfolio/generated/Logo13-1299.webp 1299w","avif":"/portfolio/generated/Logo13-400.avif 400w, /portfolio/generated/Logo13-800.avif 800w, /portfolio/generated/Logo13-1280.avif 1280w, /portfolio/generated/Logo13-1299.avif 1299w","alt":""},"profile.webp":{"src":"/portfolio/assets/images/profile.webp","width":1298,"height":1294,"webp":"/portfolio/generated/profile-400.webp 400w, /portfolio/generated/profile-800.webp 800w, /portfolio/generated/profile-1280.webp 1280w, /portfolio/generated/profile-1298.webp 1298w","avif":"/portfolio/generated/profile-400.avif 400w, /portfolio/generated/profile-800.avif 800w, /portfolio/generated/profile-1280.avif 1280w, /portfolio/generated/profile-1298.avif 1298w","alt":""}}');
const config = {
  base: base$1,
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
  const element = useRef(
    /** @type {HTMLSpanElement | null} */
    null
  );
  useEffect(() => {
    const current = element.current;
    if (!current) return;
    const node = current;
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
      const label = event.pointerType === "mouse" && !event.buttons && event.target instanceof Element && event.target.closest("[data-cursor]")?.getAttribute("data-cursor");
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
    document.addEventListener("visibilitychange", hide);
    window.addEventListener("scroll", hide, { passive: true, capture: true });
    window.addEventListener("resize", hide);
    root.addEventListener("pointerleave", hide);
    return () => {
      hide();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", hide);
      window.removeEventListener("blur", hide);
      document.removeEventListener("visibilitychange", hide);
      window.removeEventListener("scroll", hide, true);
      window.removeEventListener("resize", hide);
      root.removeEventListener("pointerleave", hide);
    };
  }, []);
  return /* @__PURE__ */ jsx("span", { ref: element, hidden: true, "aria-hidden": true, className: "cursor-ring" });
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
const base = "https://local.invalid/";
const invalid = (s) => /[\\\u0000-\u001f\u007f]/u.test(s) || s.startsWith("//");
function webURL(raw, local = false) {
  const value = raw?.trim();
  if (!value || invalid(value)) return;
  try {
    const url = new URL(value, base);
    if (url.username || url.password || url.protocol !== "https:") return;
    if (/^https:\/\//i.test(value)) return url.href;
    if (local && url.origin === new URL(base).origin && !/^[a-z][a-z\d+.\-]*:/i.test(value))
      return value;
  } catch {
    return;
  }
}
function internal(path) {
  return path.startsWith("/") && !invalid(path) && !/%(?:0a|0d|5c)/i.test(path);
}
function plainClick(event) {
  return !event.defaultPrevented && event.button === 0 && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey;
}
const contactEmail = EMAIL && /^[^\s@?&#%:,;<>]+@[^\s@?&#%:,;<>]+\.[^\s@?&#%:,;<>]+$/u.test(EMAIL) && !invalid(EMAIL) ? EMAIL : "";
const socials = SOCIALS.flatMap(({ name, href }) => {
  const link = webURL(href);
  return link ? [{ name, href: link }] : [];
});
const navLinks = LINKS.filter(([to]) => internal(to));
const archiveLink = webURL(ARCHIVE);
const cvLink = webURL(CV_URL, true);
function asset(file) {
  if (!Object.hasOwn(config.media, file)) return;
  const media2 = config.media[file];
  return media2 && webURL(media2.src, true) ? media2 : void 0;
}
function ExternalLink({ href, children, className }) {
  const safe = webURL(href, true);
  if (!safe) return null;
  return /* @__PURE__ */ jsxs("a", { className, href: safe, target: "_blank", rel: "noopener noreferrer", children: [
    children,
    /* @__PURE__ */ jsx("span", { className: "sr-only", children: " (opens in a new tab)" })
  ] });
}
function Wordmark({ current = false }) {
  return /* @__PURE__ */ jsxs(
    Link,
    {
      to: "/",
      className: "nav-wordmark",
      "aria-label": NAME + ", home",
      "aria-current": current ? "page" : void 0,
      children: [
        /* @__PURE__ */ jsx("svg", { className: "folio-sign", viewBox: "0 0 160 160", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ jsx(
          "path",
          {
            d: "M80 5V155M5 80H155M27 27L133 133M133 27L27 133",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "22"
          }
        ) }),
        NAME.toLowerCase(),
        /* @__PURE__ */ jsx("span", { className: "wordmark-mark", "aria-hidden": true, children: "." })
      ]
    }
  );
}
function canDialog() {
  return typeof HTMLDialogElement !== "undefined" && typeof HTMLDialogElement.prototype.showModal === "function";
}
function Dialog({ id, title, open, onClose, onNavigate, children }) {
  const element = useRef(
    /** @type {HTMLDialogElement | null} */
    null
  );
  const close = useRef(
    /** @type {HTMLButtonElement | null} */
    null
  );
  useEffect(() => {
    const dialog = element.current;
    if (!open || !dialog || !canDialog()) return;
    const origin2 = document.activeElement;
    if (!dialog.open) dialog.showModal();
    close.current?.focus({ preventScroll: true });
    return () => {
      const restore = dialog.contains(document.activeElement);
      if (dialog.open) dialog.close();
      if (restore && origin2 instanceof HTMLElement && origin2.isConnected)
        origin2.focus({ preventScroll: true });
    };
  }, [open]);
  function onKeyDown(event) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "Tab") {
      const targets = (
        /** @type {NodeListOf<HTMLElement>} */
        event.currentTarget.querySelectorAll('a[href],button:enabled,[tabindex="0"]')
      );
      const first = targets[0], last = targets[targets.length - 1];
      if (event.shiftKey && first === document.activeElement) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && last === document.activeElement) {
        event.preventDefault();
        first?.focus();
      }
    }
    if (!onNavigate || event.shiftKey) return;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      onNavigate(event.key === "ArrowRight" ? 1 : -1);
    }
  }
  return /* @__PURE__ */ jsx(
    "dialog",
    {
      id,
      ref: element,
      onKeyDown,
      "aria-labelledby": open ? id + "-title" : void 0,
      onCancel: (event) => {
        event.preventDefault();
        onClose();
      },
      onClick: (event) => {
        if (event.target === event.currentTarget) onClose();
      },
      children: open && /* @__PURE__ */ jsxs("div", { className: "dialog-inner", children: [
        /* @__PURE__ */ jsxs("div", { className: "dialog-head", children: [
          /* @__PURE__ */ jsx("h2", { id: id + "-title", className: "type-project", children: title }),
          /* @__PURE__ */ jsx(
            "button",
            {
              ref: close,
              className: "icon-button",
              type: "button",
              "aria-label": "Close dialog",
              onClick: onClose,
              children: /* @__PURE__ */ jsx(X, { "aria-hidden": true, size: 22 })
            }
          )
        ] }),
        children
      ] })
    }
  );
}
const menuLinks = navLinks.filter(([to]) => to !== "/");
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
    const inProjects = target === "/projects" && (Boolean(page?.project) || path.startsWith("/projects/"));
    return /* @__PURE__ */ jsx(
      Link,
      {
        to,
        onClick: (event) => {
          if (plainClick(event)) close();
        },
        "aria-current": inProjects ? "location" : path === target ? "page" : void 0,
        className: contact ? "nav-contact" : "nav-link",
        children: /* @__PURE__ */ jsx(RollText, { children: label })
      },
      to
    );
  });
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("a", { className: "skip", href: "#main", onClick: skipToContent, children: "Skip to content" }),
    /* @__PURE__ */ jsxs("header", { className: "site-nav", children: [
      /* @__PURE__ */ jsxs("nav", { "aria-label": "Main", className: "site-container nav-inner", children: [
        /* @__PURE__ */ jsx(Wordmark, { current: path === "/" }),
        /* @__PURE__ */ jsx("div", { className: "desktop-nav-links", children: links }),
        ready && canDialog() ? /* @__PURE__ */ jsxs(
          "button",
          {
            type: "button",
            className: "menu-toggle",
            onClick: (event) => {
              event.currentTarget.focus({ preventScroll: true });
              setOpen(true);
            },
            "aria-expanded": open,
            "aria-haspopup": "dialog",
            "aria-controls": open ? "mobile-menu" : void 0,
            children: [
              "Menu ",
              /* @__PURE__ */ jsx(List, { "aria-hidden": true, size: 24 })
            ]
          }
        ) : /* @__PURE__ */ jsxs("details", { className: "native-menu", children: [
          /* @__PURE__ */ jsxs("summary", { className: "menu-toggle", children: [
            "Menu ",
            /* @__PURE__ */ jsx(List, { "aria-hidden": true, size: 24 })
          ] }),
          /* @__PURE__ */ jsx("div", { children: links })
        ] }, key)
      ] }),
      !reduce && /* @__PURE__ */ jsx("div", { className: "progress", "aria-hidden": true })
    ] }),
    /* @__PURE__ */ jsx(Dialog, { id: "mobile-menu", title: "Menu", open, onClose: close, children: /* @__PURE__ */ jsx("nav", { "aria-label": "Mobile", children: links }) }),
    fine && !reduce && !open && /* @__PURE__ */ jsx(Cursor, {}, key)
  ] });
}
const homeMeta = {
  path: "/",
  title: NAME + " — Visual Designer in Italy",
  kind: "WebPage",
  description: "Editorial design, brand identities, packaging and digital interfaces by " + NAME + ", an independent visual designer based in Italy."
};
const bioMeta = {
  path: "/bio/",
  title: "About & CV — " + NAME,
  kind: "ProfilePage",
  cover: "profile.webp",
  description: "Explore the experience, education, skills and tools of " + NAME + ", a visual designer working with publishers, brands and digital teams."
};
const contactMeta = {
  path: "/contact/",
  title: "Contact — " + NAME,
  kind: "ContactPage",
  description: "Contact " + NAME + " to discuss a design project, a collaboration or a role. Share your brief, timing and contact details."
};
function archiveMeta(items) {
  return {
    path: "/projects/",
    title: "Design projects — " + NAME,
    kind: "CollectionPage",
    items,
    description: "Browse the design portfolio of " + NAME + " by discipline, from editorial work and visual identities to packaging and interfaces."
  };
}
function projectMeta(project2, path) {
  return {
    path,
    kind: "ItemPage",
    title: project2.title + " — " + NAME,
    cover: project2.image,
    description: project2.subtitle?.trim() || project2.constraint?.trim() || project2.title + ", a design project by " + NAME + ". Explore the brief, the decisions and the outcome."
  };
}
const safeJSON = (object) => JSON.stringify(object).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
function tags(page, options) {
  const root = new URL(options.origin);
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(root.hostname);
  if (root.protocol !== "https:" && !(local && root.protocol === "http:") || root.username || root.password || !internal(page.path)) {
    throw new Error("Provide a trusted public origin and a root-relative route.");
  }
  const home = root.origin + "/";
  const url = new URL(page.path, home);
  url.search = "";
  url.hash = "";
  const canonical = url.href;
  const cover = page.cover ? asset(page.cover) : void 0;
  const src = webURL(cover?.src || options.shareImage, true);
  const image = src ? new URL(src, canonical).href : void 0;
  const alt = cover ? cover.alt || page.title : options.shareAlt || NAME + " — Visual Designer";
  const person2 = { "@id": home + "#person" };
  const site = { "@id": home + "#site" };
  const content = { "@id": canonical + "#work" };
  const list = { "@id": canonical + "#list" };
  const { title, description, kind } = page;
  const common = { name: title, description, url: canonical, inLanguage: "en-GB", image };
  const graph2 = [
    { "@type": "WebSite", ...site, url: home, name: NAME, publisher: person2, inLanguage: "en-GB" },
    {
      "@type": "Person",
      ...person2,
      name: NAME,
      jobTitle: "Visual Designer",
      url: home,
      sameAs: socials.map((s) => s.href)
    },
    {
      "@type": kind,
      "@id": canonical + "#page",
      ...common,
      isPartOf: site,
      about: person2,
      mainEntity: kind === "ItemPage" ? content : page.items ? list : kind === "ProfilePage" ? person2 : void 0,
      breadcrumb: canonical !== home ? { "@id": canonical + "#breadcrumbs" } : void 0
    }
  ];
  if (kind === "ItemPage")
    graph2.push({ "@type": "CreativeWork", ...content, ...common, creator: person2 });
  if (page.items)
    graph2.push({
      "@type": "ItemList",
      ...list,
      itemListElement: page.items.filter((item) => internal(item.path)).map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        url: new URL(item.path, home).href
      }))
    });
  if (canonical !== home) {
    const trail = [{ name: "Home", item: home }];
    if (kind === "ItemPage") trail.push({ name: "Projects", item: home + "projects/" });
    trail.push({ name: title, item: canonical });
    graph2.push({
      "@type": "BreadcrumbList",
      "@id": canonical + "#breadcrumbs",
      itemListElement: trail.map((v, i) => ({ "@type": "ListItem", position: i + 1, ...v }))
    });
  }
  const entries = {
    description,
    author: NAME,
    "og:type": "website",
    "og:locale": "en_GB",
    "og:site_name": NAME,
    "og:title": title,
    "og:description": description,
    "og:url": canonical,
    "twitter:card": image ? "summary_large_image" : "summary",
    "twitter:title": title,
    "twitter:description": description
  };
  if (image) {
    entries["og:image"] = image;
    entries["og:image:alt"] = alt;
    entries["twitter:image"] = image;
    entries["twitter:image:alt"] = alt;
    if (cover?.width && cover.height) {
      entries["og:image:width"] = String(cover.width);
      entries["og:image:height"] = String(cover.height);
    }
  }
  const result = [
    { name: "title", attrs: {}, text: title },
    { name: "link", attrs: { rel: "canonical", href: canonical } }
  ];
  for (const [key, value] of Object.entries(entries)) {
    result.push({
      name: "meta",
      attrs: { [key.startsWith("og:") ? "property" : "name"]: key, content: value }
    });
  }
  result.push({
    name: "script",
    attrs: { type: "application/ld+json" },
    text: safeJSON({ "@context": "https://schema.org", "@graph": graph2 })
  });
  return result;
}
function usePageHead(page) {
  useEffect(() => {
    const { siteOrigin, shareImage, shareAlt } = document.documentElement.dataset;
    const origin2 = siteOrigin || location.origin;
    let list;
    try {
      list = tags(page, { origin: origin2, shareImage, shareAlt });
    } catch {
      const previous2 = document.title;
      document.title = page.title;
      return () => {
        document.title = previous2;
      };
    }
    const selectors = [
      "[data-portfolio-head]",
      "title",
      'link[rel="canonical"]',
      'meta[name="description"]',
      'meta[name="author"]',
      ...[
        "type",
        "locale",
        "site_name",
        "title",
        "description",
        "url",
        "image",
        "image:alt",
        "image:width",
        "image:height"
      ].map((key) => 'meta[property="og:' + key + '"]'),
      ...["card", "title", "description", "image", "image:alt"].map(
        (key) => 'meta[name="twitter:' + key + '"]'
      )
    ];
    const previous = Array.from(document.head.querySelectorAll(selectors.join(",")));
    const replacements = previous.map((node) => {
      const slot = document.createComment("portfolio");
      node.replaceWith(slot);
      return { node, slot };
    });
    const nodes = list.map(({ name, attrs, text }) => {
      const element = document.createElement(name);
      element.dataset.portfolioHead = "";
      for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, value);
      if (text !== void 0) element.textContent = text;
      return element;
    });
    document.head.append(...nodes);
    return () => {
      nodes.forEach((el) => el.remove());
      replacements.forEach(({ node, slot }) => slot.replaceWith(node));
    };
  }, [page]);
}
const number = (value) => String(value).padStart(2, "0");
function Period() {
  return /* @__PURE__ */ jsx("span", { className: "hero-period", "aria-hidden": true, children: "." });
}
function ErrorPanel({ retry }) {
  const title = useRef(
    /** @type {HTMLHeadingElement | null} */
    null
  );
  useEffect(() => {
    title.current?.focus();
  }, []);
  return /* @__PURE__ */ jsxs("section", { className: "site-container page-shell", children: [
    /* @__PURE__ */ jsx("h1", { className: "type-section", tabIndex: -1, ref: title, children: "This page couldn’t be displayed." }),
    /* @__PURE__ */ jsx("p", { children: "Try again or reload the page." }),
    /* @__PURE__ */ jsxs("div", { className: "boundary-actions", children: [
      /* @__PURE__ */ jsx("button", { className: "text-link", type: "button", onClick: retry, children: "Try again" }),
      /* @__PURE__ */ jsx("button", { className: "text-link", type: "button", onClick: () => window.location.reload(), children: "Reload page" })
    ] })
  ] });
}
class CatchRender extends Component {
  /** @override */
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  /** @override */
  render() {
    return this.state.failed ? /* @__PURE__ */ jsx(ErrorPanel, { retry: () => this.setState({ failed: false }) }) : this.props.children;
  }
}
function PageBoundary({ children }) {
  const { pathname } = useLocation();
  return /* @__PURE__ */ jsx(CatchRender, { children: /* @__PURE__ */ jsx(
    Suspense,
    {
      fallback: /* @__PURE__ */ jsx("div", { className: "site-container page-shell", role: "status", children: "Loading page…" }),
      children
    }
  ) }, pathname);
}
const pending = /* @__PURE__ */ new Map();
let observer;
function observe(node, show) {
  if (!observer)
    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) pending.get(entry.target)?.(entry);
    });
  let first = true;
  function stop() {
    if (pending.get(node) !== receive) return;
    pending.delete(node);
    observer?.unobserve(node);
    if (!pending.size) {
      observer?.disconnect();
      observer = void 0;
    }
  }
  function receive(entry) {
    const bottom = entry.rootBounds?.bottom ?? window.innerHeight;
    if (first && entry.boundingClientRect.top < bottom) {
      stop();
      return;
    }
    first = false;
    if (!entry.isIntersecting) return;
    stop();
    if (!document.hidden && !node.matches(":focus-within")) show();
  }
  pending.set(node, receive);
  observer.observe(node);
  return stop;
}
function Reveal({ as: Tag = "div", children, className = "", delay = 0, ...rest }) {
  const ref = useRef(
    /** @type {HTMLElement | null} */
    null
  );
  const reduce = useMotionPref();
  useEffect(() => {
    const node = ref.current;
    if (reduce || !window.IntersectionObserver || !node?.animate) return;
    let animation;
    const cancel = () => animation?.cancel();
    const stop = observe(node, () => {
      const style = getComputedStyle(node);
      const duration = Number.parseFloat(style.getPropertyValue("--motion-reveal"));
      if (!(duration > 0)) return;
      animation = node.animate([{ transform: "translateY(14px)" }, { transform: "none" }], {
        duration,
        delay: Number.isFinite(delay) ? Math.max(0, Math.min(delay * 1e3, 120)) : 0,
        easing: style.getPropertyValue("--site-ease").trim() || "ease-out",
        fill: "backwards"
      });
      node.addEventListener("focusin", cancel, { once: true });
      animation.onfinish = () => node.removeEventListener("focusin", cancel);
    });
    return () => {
      stop();
      node.removeEventListener("focusin", cancel);
      cancel();
    };
  }, [Tag, reduce, delay]);
  return /* @__PURE__ */ jsx(
    Tag,
    {
      ref: (
        /** @param {HTMLElement | null} node */
        ((node) => {
          ref.current = node;
        })
      ),
      className: ("reveal " + className).trim(),
      ...rest,
      children
    }
  );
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
      children: studyOf(id) === "interface" ? /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("rect", { x: "8", y: "13", width: "84", height: "74", rx: "4" }),
        /* @__PURE__ */ jsx("path", { d: "M8 29H92M23 13V29M22 44H45V72H22ZM54 45H78M54 55H78M54 65H69" })
      ] }) : studyOf(id) === "brand" ? /* @__PURE__ */ jsx("path", { d: "M50 7 88 29V71L50 93 12 71V29ZM12 29 50 51 88 29M50 51V93M31 18 69 40V55" }) : /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("path", { d: "M8 13H40Q50 13 50 21Q50 13 60 13H92V84H60Q50 84 50 91Q50 84 40 84H8ZM50 21V91" }),
        /* @__PURE__ */ jsx("path", { d: "M18 28H40M18 39H40M18 50H34M60 59H82M60 70H82" }),
        /* @__PURE__ */ jsx("rect", { x: "60", y: "25", width: "22", height: "24", fill: "currentColor", stroke: "none" })
      ] })
    }
  );
}
function studyOf(id) {
  if (/^(ui|digital|interface|web)/i.test(id)) return "interface";
  if (/^(brand|pack|identity)/i.test(id)) return "brand";
  return "editorial";
}
function disciplineName({ id, label }) {
  if (id === "ui") return "Interface design";
  if (/^(brand|branding|identity)$/i.test(id)) return "Brand design";
  if (/^(editorial|publishing|print)$/i.test(id)) return "Editorial design";
  return label;
}
const disciplinePath = (id) => "/projects/?discipline=" + encodeURIComponent(id);
const approach = {
  editorial: "I use type, margins and the sequence of spreads to set the pace of a book.",
  brand: "I build identities that hold together from a single label to a full range of packaging.",
  interface: "I use hierarchy, labels and navigation to show people where they are and what they can do next."
};
function Manifesto({ items = disciplines }) {
  if (!items.length) return null;
  return /* @__PURE__ */ jsxs("section", { id: "expertise", "aria-labelledby": "approach-title", className: "folio-expertise", children: [
    /* @__PURE__ */ jsx("h3", { id: "approach-title", className: "sr-only", children: "How I work" }),
    /* @__PURE__ */ jsx("dl", { children: items.map((item) => /* @__PURE__ */ jsxs(Reveal, { className: "discipline-entry", children: [
      /* @__PURE__ */ jsx("dt", { children: /* @__PURE__ */ jsxs(Link, { to: disciplinePath(item.id), className: "folio-link", children: [
        /* @__PURE__ */ jsxs("span", { children: [
          disciplineName(item),
          /* @__PURE__ */ jsx("span", { className: "sr-only", children: " projects" })
        ] }),
        /* @__PURE__ */ jsx(ArrowUpRight, { size: 17, "aria-hidden": true })
      ] }) }),
      /* @__PURE__ */ jsx("dd", { children: item.copy || approach[studyOf(item.id)] })
    ] }, item.id)) })
  ] });
}
function Tape({ items = disciplines }) {
  if (!items.length) return null;
  return /* @__PURE__ */ jsx("nav", { className: "folio-disciplines", "aria-label": "Projects by discipline", children: items.map((item) => {
    const name = disciplineName(item);
    return /* @__PURE__ */ jsxs(
      Link,
      {
        to: disciplinePath(item.id),
        "data-study": studyOf(item.id),
        "aria-label": name + " projects",
        children: [
          /* @__PURE__ */ jsx(DisciplineSign, { id: item.id }),
          /* @__PURE__ */ jsxs("span", { children: [
            name.replace(/ design$/i, ""),
            /* @__PURE__ */ jsx(ArrowUpRight, { size: "0.9em", "aria-hidden": true })
          ] })
        ]
      },
      item.id
    );
  }) });
}
const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Rome",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23"
});
function LocalTime({ className = "" }) {
  const [now, setNow] = useState(
    /** @type {Date | null} */
    null
  );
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
const sheets = Array.from({ length: 19 }, (_, index) => ({
  "--sheet": index / 18,
  "--axis": (index % 4 - 1) * 45 + "deg"
}));
function PaperStudy() {
  return /* @__PURE__ */ jsx("div", { className: "paper-plate", "aria-hidden": "true", children: /* @__PURE__ */ jsx("svg", { className: "paper-study", viewBox: "0 0 400 400", focusable: "false", children: sheets.map((sheet) => /* @__PURE__ */ jsx(
    "rect",
    {
      x: "50",
      y: "100",
      width: "300",
      height: "200",
      style: (
        /** @type {import('react').CSSProperties} */
        sheet
      )
    },
    sheet["--sheet"]
  )) }) });
}
function HeroParallax({ items = disciplines }) {
  return /* @__PURE__ */ jsx("section", { className: "site-container folio-hero", "aria-labelledby": "hero-title", children: /* @__PURE__ */ jsxs("div", { className: "folio-hero-composition", children: [
    /* @__PURE__ */ jsxs("div", { className: "folio-context type-meta", children: [
      /* @__PURE__ */ jsx("span", { className: "availability", children: "Open to work" }),
      /* @__PURE__ */ jsx(LocalTime, {})
    ] }),
    /* @__PURE__ */ jsxs("h1", { id: "hero-title", className: "folio-title", children: [
      /* @__PURE__ */ jsx("span", { children: "Books, " }),
      /* @__PURE__ */ jsx("span", { children: "brands & " }),
      /* @__PURE__ */ jsxs("span", { children: [
        "interfaces",
        /* @__PURE__ */ jsx(Period, {})
      ] })
    ] }),
    /* @__PURE__ */ jsx("p", { className: "folio-hero-intro", children: "I’m Alberto Scalia, a visual designer with roots in publishing." }),
    /* @__PURE__ */ jsx(PaperStudy, {}),
    /* @__PURE__ */ jsxs("div", { className: "folio-hero-actions", children: [
      /* @__PURE__ */ jsxs("a", { className: "folio-button", href: "#work", children: [
        "View work ",
        /* @__PURE__ */ jsx(ArrowDown, { size: 18, "aria-hidden": true })
      ] }),
      /* @__PURE__ */ jsxs(Link, { className: "folio-link", to: "/bio/", children: [
        "About me ",
        /* @__PURE__ */ jsx(ArrowUpRight, { size: 17, "aria-hidden": true })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Tape, { items })
  ] }) });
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
function StudioAbout({ children }) {
  return /* @__PURE__ */ jsx(
    "section",
    {
      id: "about-intro",
      "aria-labelledby": "about-intro-title",
      className: "site-container studio-section folio-about",
      children: /* @__PURE__ */ jsxs("div", { className: "studio-about-grid", children: [
        /* @__PURE__ */ jsxs(Reveal, { as: "figure", className: "about-portrait", children: [
          /* @__PURE__ */ jsxs("div", { className: "portrait-mount", children: [
            /* @__PURE__ */ jsx(Guides, { marks: true }),
            /* @__PURE__ */ jsx("div", { className: "studio-portrait-frame", children: /* @__PURE__ */ jsx(
              Media,
              {
                file: "profile.webp",
                alt: "Portrait of Alberto Scalia",
                sizes: "(max-width: 480px) 88vw, (max-width: 767px) 416px, (min-width: 1600px) 490px, 31vw",
                fallback: /* @__PURE__ */ jsxs(Fragment, { children: [
                  /* @__PURE__ */ jsx(Guides, {}),
                  /* @__PURE__ */ jsxs("span", { className: "studio-portrait-fallback", "aria-hidden": "true", children: [
                    "AS",
                    /* @__PURE__ */ jsx("span", { children: "." })
                  ] })
                ] })
              }
            ) })
          ] }),
          /* @__PURE__ */ jsxs("figcaption", { className: "portrait-caption", children: [
            /* @__PURE__ */ jsx("span", { className: "type-meta", children: "Alberto Scalia" }),
            /* @__PURE__ */ jsxs(Link, { className: "folio-link", to: "/bio/", children: [
              "Experience & CV ",
              /* @__PURE__ */ jsx(ArrowUpRight, { size: 17, "aria-hidden": true })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "studio-about-copy", children: [
          /* @__PURE__ */ jsxs("h2", { className: "type-display", id: "about-intro-title", children: [
            "I start with the reader",
            /* @__PURE__ */ jsx(Period, {})
          ] }),
          /* @__PURE__ */ jsx("p", { className: "reading-copy", children: "Designing books taught me to notice where a reader pauses, skips ahead or loses the thread. I look for those same moments on a shelf and on a screen." }),
          children
        ] })
      ] })
    }
  );
}
function Magnetic({ children, strength = 0.16 }) {
  const ref = useRef(
    /** @type {HTMLSpanElement | null} */
    null
  );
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
    if (reduce || pointerType !== "mouse" || !Number.isFinite(strength)) return;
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
const byGroup = /* @__PURE__ */ new Map();
for (const project2 of projects) {
  const group = byGroup.get(project2.group);
  if (group) group.push(project2);
  else byGroup.set(project2.group, [project2]);
}
const filters = [
  { id: "", label: "All", count: projects.length },
  ...disciplines.map(({ id, title, label }) => ({
    id,
    label: title || label,
    count: byGroup.get(id)?.length ?? 0
  }))
];
function selection(query2) {
  const id = filterOf(query2);
  const current = filters.some((item) => item.id === id) && id ? id : "";
  return {
    current,
    compact: query2.get("view") === "list",
    visible: current ? byGroup.get(current) ?? [] : projects
  };
}
function archiveReturn(state) {
  const input = state && typeof state === "object" ? state : {};
  const current = "filter" in input ? input.filter : void 0;
  const filter = filters.find((item) => item.id && item.id === current);
  const list = "view" in input && input.view === "list";
  const query2 = new URLSearchParams();
  if (filter) query2.set("discipline", filter.id);
  if (list) query2.set("view", "list");
  const suffix = query2.toString();
  return { filter, list, back: "/projects/" + (suffix ? "?" + suffix : "") };
}
function relatedTo(project2) {
  const start = projects.findIndex((item) => item.slug === project2.slug);
  const same = [];
  const others = [];
  for (let offset = 1; offset <= projects.length && same.length < 2; offset++) {
    const item = projects[(start + offset) % projects.length];
    if (!item || item.slug === project2.slug) continue;
    if (item.group === project2.group) same.push(item);
    else if (others.length < 2) others.push(item);
  }
  return same.concat(others).slice(0, 2);
}
function coverSizes(compact, featuredCard, index, solo) {
  if (solo) return "(min-width: 1600px) 960px, (min-width: 768px) 60vw, 92vw";
  if (compact) return "(max-width: 767px) 76px, 128px";
  if (!featuredCard) return "(max-width: 767px) 92vw, (min-width: 1600px) 718px, 45vw";
  const large = index % 4 === 0 || index % 4 === 3;
  return "(max-width: 767px) 92vw, (max-width: 1023px) 45vw, " + (large ? "(min-width: 1600px) 844px, 53vw" : "(min-width: 1600px) 592px, 37vw");
}
function ProjectCard({
  project: project2,
  archive = false,
  featuredCard = false,
  solo = false,
  index = 0,
  filter = "",
  compact = false,
  returnView = compact ? "list" : "grid"
}) {
  const Title = archive ? "h2" : "h3";
  const path = projectURL(project2);
  if (!internal(path)) return null;
  const cover = asset(project2.image);
  return /* @__PURE__ */ jsx(Reveal, { as: "article", className: "studio-project-card", children: /* @__PURE__ */ jsxs(
    Link,
    {
      to: path,
      id: "card-" + project2.slug,
      className: "studio-project-link",
      state: { filter, view: returnView },
      children: [
        /* @__PURE__ */ jsx("div", { className: "project-cover", "data-cursor": compact ? void 0 : "View", children: cover ? /* @__PURE__ */ jsx(
          Media,
          {
            file: project2.image,
            alt: "",
            eager: archive && index < (compact ? 5 : 2) || featuredCard && index === 0,
            className: "project-image",
            sizes: coverSizes(compact, featuredCard, index, solo),
            fallback: /* @__PURE__ */ jsx(IndexArt, { project: project2 })
          }
        ) : /* @__PURE__ */ jsx(IndexArt, { project: project2 }) }),
        /* @__PURE__ */ jsxs("div", { className: "studio-project-caption", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs("p", { className: "type-meta", children: [
              /* @__PURE__ */ jsx("span", { className: "caption-number", "aria-hidden": true, children: numberOf(project2) }),
              categoryOf(project2)
            ] }),
            /* @__PURE__ */ jsx(Title, { className: "type-project", children: project2.title })
          ] }),
          /* @__PURE__ */ jsx("span", { className: "project-open", "aria-hidden": "true", children: /* @__PURE__ */ jsx(ArrowUpRight, { size: 20 }) })
        ] })
      ]
    }
  ) });
}
function SelectedWork() {
  const highlights2 = featured.length ? featured : projects.slice(0, 4);
  return /* @__PURE__ */ jsxs(
    "section",
    {
      id: "work",
      "aria-labelledby": "work-title",
      tabIndex: -1,
      className: "site-container studio-section studio-selected",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "split-heading selection-heading", children: [
          /* @__PURE__ */ jsx("h2", { className: "type-section", id: "work-title", children: "Selected work" }),
          /* @__PURE__ */ jsxs(Link, { to: "/projects/", className: "folio-link archive-link", children: [
            "All projects",
            projects.length > 0 && /* @__PURE__ */ jsxs("span", { className: "project-count", children: [
              " (",
              projects.length,
              ")"
            ] }),
            /* @__PURE__ */ jsx(ArrowUpRight, { size: 18, "aria-hidden": true })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { id: "project-results", className: "studio-project-grid studio-feature-grid", children: [
          highlights2.map((project2, index) => /* @__PURE__ */ jsx(
            ProjectCard,
            {
              project: project2,
              index,
              featuredCard: true,
              solo: index === highlights2.length - 1 && index % 2 === 0
            },
            project2.slug
          )),
          !highlights2.length && /* @__PURE__ */ jsx("p", { className: "wide", children: "No projects have been published yet." })
        ] })
      ]
    }
  );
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
    /* @__PURE__ */ jsx("div", {
      className: "work-views",
      role: "group",
      "aria-label": "Project layout",
      /** @type {const} */
      children: [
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
      ))
    }),
    /* @__PURE__ */ jsxs("p", { role: "status", "aria-atomic": "true", className: "type-meta work-result", children: [
      visibleCount,
      " of ",
      projects.length,
      " ",
      projects.length === 1 ? "project" : "projects",
      current && " · " + filters.find(({ id }) => id === current)?.label,
      /* @__PURE__ */ jsx("span", { className: "sr-only", children: compact ? ", list view" : ", grid view" })
    ] })
  ] });
}
const metadata = archiveMeta(projects.map((p) => ({ name: p.title, path: projectURL(p) })));
function Archive({ initialSearch = "" }) {
  usePageHead(metadata);
  const [query2, setQuery] = useSearchParams();
  const ready = useReady();
  const { current, compact, visible } = selection(
    ready ? query2 : new URLSearchParams(initialSearch)
  );
  function changeOption(key, value) {
    if ((query2.get(key) || "") === value && query2.getAll(key).length < 2) return;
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
      className: "site-container page-shell studio-archive",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "split-heading", children: [
          /* @__PURE__ */ jsxs("h1", { id: "work-title", className: "studio-page-title", children: [
            "Projects",
            /* @__PURE__ */ jsx(Period, {})
          ] }),
          /* @__PURE__ */ jsx("p", { className: "reading-copy", children: "Browse by discipline or switch to the list for a quick overview." })
        ] }),
        /* @__PURE__ */ jsx(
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
            className: compact ? "studio-project-list" : "studio-project-grid studio-archive-grid",
            children: [
              visible.map((project2, index) => /* @__PURE__ */ jsx(
                ProjectCard,
                {
                  archive: true,
                  filter: current,
                  project: project2,
                  compact,
                  index
                },
                project2.slug
              )),
              !visible.length && /* @__PURE__ */ jsxs("div", { className: "wide work-empty", children: [
                /* @__PURE__ */ jsx("p", { children: current ? "No projects in this discipline yet." : "No projects have been published yet." }),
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
        archiveLink && /* @__PURE__ */ jsx("div", { className: "studio-work-end", children: /* @__PURE__ */ jsx(ExternalLink, { href: archiveLink, className: "site-action", children: "Full archive on Behance" }) })
      ]
    }
  );
}
function galleryItems(project2) {
  const available = [...new Set(project2.details ?? [])].flatMap((file) => {
    const data = asset(file);
    return data ? [{ file, ...data }] : [];
  });
  return available.map(({ file, src, alt }, index) => ({
    file,
    src,
    alt: alt?.trim() || project2.title + ", detail " + (index + 1) + " of " + available.length
  }));
}
function GalleryImage({ photo, onNavigate }) {
  const [status, setStatus] = useState(
    /** @type {'loading' | 'ready' | 'error'} */
    "loading"
  );
  const start = useRef(
    /** @type {{ x: number; y: number } | null} */
    null
  );
  function swipe(event) {
    const from = start.current;
    start.current = null;
    const to = event.changedTouches[0];
    if (!from || !to || event.touches.length || event.changedTouches.length !== 1 || (window.visualViewport?.scale ?? 1) > 1)
      return;
    const dx = to.clientX - from.x, dy = to.clientY - from.y;
    if (Math.abs(dx) >= 48 && Math.abs(dx) >= Math.abs(dy) * 1.5) onNavigate(dx < 0 ? 1 : -1);
  }
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: "lightbox-stage",
      onTouchStart: (event) => {
        const touch = event.touches[0];
        start.current = touch && event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
      },
      onTouchCancel: () => {
        start.current = null;
      },
      onTouchEnd: swipe,
      children: [
        status !== "ready" && /* @__PURE__ */ jsx("p", { role: "status", children: status === "error" ? "Image unavailable. Try opening the original file." : "Loading image…" }),
        status !== "error" && /* @__PURE__ */ jsx(
          "img",
          {
            className: "lightbox-image",
            src: photo.src,
            alt: photo.alt,
            decoding: "async",
            onLoad: () => setStatus("ready"),
            onError: () => setStatus("error")
          }
        )
      ]
    }
  );
}
function ProjectGallery({ project: project2, files }) {
  const [active, setActive] = useState(
    /** @type {number | null} */
    null
  );
  const ready = useReady();
  const enabled = ready && canDialog();
  const count = files.length;
  const close = useCallback(() => setActive(null), []);
  const step = (direction) => setActive((i) => i === null || count < 2 ? i : (i + direction + count) % count);
  const current = active === null ? void 0 : files[active];
  if (!count)
    return archiveLink ? /* @__PURE__ */ jsxs("section", { className: "case-section", "aria-labelledby": "project-gallery", children: [
      /* @__PURE__ */ jsx("h2", { id: "project-gallery", className: "type-meta", children: "Portfolio" }),
      /* @__PURE__ */ jsx(ExternalLink, { href: archiveLink, className: "site-action", children: "Explore the portfolio on Behance" })
    ] }) : null;
  return /* @__PURE__ */ jsxs("section", { "aria-labelledby": "project-gallery", className: "case-gallery", children: [
    /* @__PURE__ */ jsxs("div", { className: "split-heading", children: [
      /* @__PURE__ */ jsx("h2", { className: "type-section", id: "project-gallery", tabIndex: -1, children: "Project details" }),
      /* @__PURE__ */ jsxs("p", { className: "type-meta", children: [
        number(count),
        " ",
        count === 1 ? "image" : "images"
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "gallery-grid", children: files.map(({ file, src, alt }, index) => {
      const wide = index === 0 || count % 2 === 0 && index === count - 1;
      return /* @__PURE__ */ jsx("figure", { className: wide ? "wide" : "", children: /* @__PURE__ */ jsxs(
        "a",
        {
          href: src,
          "aria-haspopup": enabled ? "dialog" : void 0,
          onClick: (event) => {
            if (!enabled || !plainClick(event)) return;
            event.preventDefault();
            event.currentTarget.focus({ preventScroll: true });
            setActive(index);
          },
          children: [
            /* @__PURE__ */ jsx(
              Media,
              {
                file,
                alt,
                sizes: wide ? "(min-width: 1600px) 1472px, 92vw" : "(max-width: 767px) 92vw, (min-width: 1600px) 718px, 45vw",
                fallback: /* @__PURE__ */ jsxs("span", { children: [
                  "Image unavailable — ",
                  alt
                ] })
              }
            ),
            /* @__PURE__ */ jsxs("span", { className: "type-meta", children: [
              /* @__PURE__ */ jsxs("span", { children: [
                /* @__PURE__ */ jsx("span", { className: "sr-only", children: "Enlarge detail " }),
                /* @__PURE__ */ jsx("span", { "aria-hidden": true, children: "Fig. " }),
                number(index + 1)
              ] }),
              /* @__PURE__ */ jsx(Plus, { "aria-hidden": true, size: 18 })
            ] })
          ]
        }
      ) }, file);
    }) }),
    /* @__PURE__ */ jsx(
      Dialog,
      {
        id: "gallery-dialog",
        title: project2.title,
        open: Boolean(current),
        onClose: close,
        onNavigate: step,
        children: current && active !== null && /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx(GalleryImage, { photo: current, onNavigate: step }, current.file),
          /* @__PURE__ */ jsxs("div", { className: "lightbox-toolbar", children: [
            /* @__PURE__ */ jsxs("div", { className: "gallery-controls", children: [
              count > 1 && /* @__PURE__ */ jsx(
                "button",
                {
                  className: "icon-button",
                  type: "button",
                  "aria-label": "Previous image",
                  onClick: () => step(-1),
                  children: /* @__PURE__ */ jsx(CaretLeft, { "aria-hidden": true, size: 20 })
                }
              ),
              /* @__PURE__ */ jsxs("p", { className: "type-meta", role: "status", "aria-atomic": "true", children: [
                /* @__PURE__ */ jsx("span", { className: "sr-only", children: "Image " }),
                number(active + 1),
                " / ",
                number(count),
                /* @__PURE__ */ jsxs("span", { className: "sr-only", children: [
                  " — ",
                  current.alt
                ] })
              ] }),
              count > 1 && /* @__PURE__ */ jsx(
                "button",
                {
                  className: "icon-button",
                  type: "button",
                  "aria-label": "Next image",
                  onClick: () => step(1),
                  children: /* @__PURE__ */ jsx(CaretRight, { "aria-hidden": true, size: 20 })
                }
              )
            ] }),
            /* @__PURE__ */ jsx(ExternalLink, { href: current.src, className: "text-link", children: "Original file" })
          ] })
        ] })
      }
    )
  ] });
}
function CaseStudy({ project: p }) {
  const { pathname, search, state } = useLocation();
  const meta = useMemo(() => projectMeta(p, projectURL(p)), [p]);
  usePageHead(meta);
  const { filter, list, back } = archiveReturn(state);
  const related = relatedTo(p);
  const original = asset(p.image);
  const files = useMemo(() => galleryItems(p), [p]);
  const roles = (p.badges || []).filter(Boolean);
  const sections2 = (
    /** @type {const} */
    [
      ["The challenge", p.constraint],
      ["Design decisions", p.process],
      ["Outcome", p.outcome]
    ]
  );
  return /* @__PURE__ */ jsxs("article", { className: "site-container page-shell studio-case", children: [
    /* @__PURE__ */ jsxs("nav", { className: "case-nav", "aria-label": "Project", children: [
      /* @__PURE__ */ jsxs(Link, { to: back, className: "folio-link", children: [
        /* @__PURE__ */ jsx(ArrowLeft, { size: 17, "aria-hidden": true }),
        filter ? filter.label + " projects" : "All projects"
      ] }),
      files.length > 0 && /* @__PURE__ */ jsxs(
        Link,
        {
          className: "folio-link case-jump",
          to: { pathname, search, hash: "#project-gallery" },
          state,
          preventScrollReset: true,
          onClick: (event) => {
            if (!plainClick(event)) return;
            const target = document.getElementById("project-gallery");
            target?.focus({ preventScroll: true });
            target?.scrollIntoView({ block: "start" });
          },
          children: [
            "Project details (",
            files.length,
            ") ",
            /* @__PURE__ */ jsx(ArrowDown, { size: 17, "aria-hidden": true })
          ]
        }
      )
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
      !/[.!?…]$/.test(p.title) && /* @__PURE__ */ jsx(Period, {})
    ] }),
    (p.subtitle || roles.length > 0) && /* @__PURE__ */ jsxs("div", { className: "case-brief", children: [
      p.subtitle && /* @__PURE__ */ jsx("p", { className: "case-intro", children: p.subtitle }),
      roles.length > 0 && /* @__PURE__ */ jsxs("div", { className: "case-role", children: [
        /* @__PURE__ */ jsx("h2", { className: "type-meta", children: "My role" }),
        /* @__PURE__ */ jsx("p", { children: roles.join(" / ") })
      ] })
    ] }),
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
    p.credit && /* @__PURE__ */ jsxs("section", { className: "case-section", children: [
      /* @__PURE__ */ jsx("h2", { className: "type-meta", children: "Credits" }),
      /* @__PURE__ */ jsx("div", { className: "reading-copy", children: p.credit })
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
        /* @__PURE__ */ jsxs(Link, { className: "folio-button", to: "/contact/?intent=project", children: [
          "Discuss a project ",
          /* @__PURE__ */ jsx(ArrowUpRight, { size: 18, "aria-hidden": true })
        ] })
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
function ProjectDetail({ project: project2 }) {
  return /* @__PURE__ */ jsx(PageBoundary, { children: /* @__PURE__ */ jsx(CaseStudy, { project: project2 }) });
}
function Work({ archive = false, initialSearch = "" }) {
  return archive ? /* @__PURE__ */ jsx(PageBoundary, { children: /* @__PURE__ */ jsx(Archive, { initialSearch }) }) : /* @__PURE__ */ jsx(SelectedWork, {});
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
const highlights = (
  /** @type {const} */
  [
    ["50", "Editorial and brand projects"],
    ["12", "Publishers and academic institutions"]
  ]
);
function Stats() {
  return /* @__PURE__ */ jsx(
    "section",
    {
      id: "experience",
      "aria-labelledby": "stats-title",
      className: "on-dark studio-section stats-section",
      children: /* @__PURE__ */ jsxs("div", { className: "site-container", children: [
        /* @__PURE__ */ jsxs("div", { className: "split-heading", children: [
          /* @__PURE__ */ jsx("h2", { className: "type-section", id: "stats-title", children: "Experience" }),
          /* @__PURE__ */ jsx(Link, { to: "/bio/", className: "folio-link", children: "Full CV" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "career-layout", children: [
          /* @__PURE__ */ jsx("dl", { className: "stats-grid", children: highlights.map(([value, label]) => /* @__PURE__ */ jsxs(Reveal, { children: [
            /* @__PURE__ */ jsx("dt", { children: label }),
            /* @__PURE__ */ jsxs("dd", { className: "type-stat", children: [
              value,
              /* @__PURE__ */ jsx("span", { children: "+" })
            ] })
          ] }, label)) }),
          experiences.length > 0 && /* @__PURE__ */ jsx("ul", { className: "career-history", children: experiences.slice(0, 3).map(({ date, company, title }) => /* @__PURE__ */ jsxs("li", { className: "folio-career-row", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("h3", { children: company || title }),
              company && /* @__PURE__ */ jsx("p", { children: title })
            ] }),
            date && /* @__PURE__ */ jsx("p", { className: "type-meta", children: date })
          ] }, [company, title, date].join("-"))) })
        ] })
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
  const viewport = useRef(
    /** @type {HTMLDivElement | null} */
    null
  );
  const moving = play && !reduce;
  const canPlay = ready && !reduce && clients.length > 1;
  useEffect(() => {
    if (reduce) {
      setPlay(false);
      return;
    }
    if (!moving || !window.IntersectionObserver) return;
    const node = viewport.current;
    if (!node) return;
    let visible = false;
    const sync = () => node.classList.toggle("reel-paused", document.hidden || !visible);
    document.addEventListener("visibilitychange", sync);
    const observer2 = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      visible = entry.isIntersecting;
      sync();
    });
    observer2.observe(node);
    return () => {
      observer2.disconnect();
      document.removeEventListener("visibilitychange", sync);
      node.classList.remove("reel-paused");
    };
  }, [moving, reduce]);
  return /* @__PURE__ */ jsxs(
    "section",
    {
      className: "clients-section site-container studio-section",
      "aria-labelledby": "clients-title",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "split-heading", children: [
          /* @__PURE__ */ jsx("h2", { className: "type-section", id: "clients-title", children: "Selected clients" }),
          canPlay && /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: "reel-button",
              "aria-controls": "client-logos",
              onClick: () => setPlay((value) => !value),
              children: [
                moving ? /* @__PURE__ */ jsx(Pause, { size: 17, weight: "fill", "aria-hidden": true }) : /* @__PURE__ */ jsx(Play, { size: 17, weight: "fill", "aria-hidden": true }),
                moving ? "Show all clients" : "Play client reel"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsx("div", { className: "client-window", id: "client-logos", ref: viewport, children: /* @__PURE__ */ jsxs(
          "div",
          {
            className: moving ? "marquee-track" : "static-logos",
            style: (
              /** @type {import('react').CSSProperties & { '--reel-time': string }} */
              {
                "--reel-time": Math.max(22, clients.length * 4) + "s"
              }
            ),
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
    /* @__PURE__ */ jsx("section", { id: "enquiries", className: "cta-section on-accent", "aria-labelledby": "cta-title", children: /* @__PURE__ */ jsxs("div", { className: "site-container studio-section", children: [
      /* @__PURE__ */ jsx("h2", { className: "type-display", id: "cta-title", children: "Let’s work together." }),
      /* @__PURE__ */ jsxs("nav", { className: "intent-links", "aria-label": "Contact by enquiry type", children: [
        intents.map(([key, title]) => /* @__PURE__ */ jsxs(
          Link,
          {
            className: "intent-link",
            to: "/contact/?intent=" + encodeURIComponent(key),
            children: [
              title,
              " ",
              /* @__PURE__ */ jsx(ArrowUpRight, { size: "1em", "aria-hidden": true })
            ]
          },
          key
        )),
        !intents.length && /* @__PURE__ */ jsxs(Link, { className: "intent-link", to: "/contact/", children: [
          "Get in touch ",
          /* @__PURE__ */ jsx(ArrowUpRight, { size: "1em", "aria-hidden": true })
        ] })
      ] })
    ] }) })
  ] });
}
const homeDisciplines = [
  ...disciplines.filter(({ id }) => id !== "ui"),
  ...disciplines.filter(({ id }) => id === "ui")
];
function Content$2() {
  usePageHead(homeMeta);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(HeroParallax, { items: homeDisciplines }),
    /* @__PURE__ */ jsx(SelectedWork, {}),
    /* @__PURE__ */ jsx(StudioAbout, { children: /* @__PURE__ */ jsx(Manifesto, { items: homeDisciplines }) }),
    /* @__PURE__ */ jsx(Stats, {}),
    /* @__PURE__ */ jsx(ClientsMarquee, {})
  ] });
}
function Home() {
  return /* @__PURE__ */ jsx(PageBoundary, { children: /* @__PURE__ */ jsx(Content$2, {}) });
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
    item.points && item.points.length > 0 && /* @__PURE__ */ jsx("ul", { className: "cv-points", children: item.points.map(([key, text]) => /* @__PURE__ */ jsx("li", { children: text }, key)) })
  ] });
}
function Entries({ id, items, title }) {
  const container = useRef(
    /** @type {HTMLDivElement | null} */
    null
  );
  const [all, setAll] = useState(items.length === 1);
  const ready = useReady();
  if (!items.length) return null;
  const action = all ? "Collapse all" : "Expand all";
  function sync() {
    if (container.current) setAll(!container.current.querySelector("details:not([open])"));
  }
  function toggleAll() {
    container.current?.querySelectorAll("details").forEach((node) => {
      node.open = !all;
    });
    sync();
  }
  return /* @__PURE__ */ jsxs("section", { className: "cv-block", "aria-labelledby": id + "-title", id, children: [
    /* @__PURE__ */ jsxs("div", { className: "split-heading", children: [
      /* @__PURE__ */ jsx("h2", { className: "type-section", id: id + "-title", children: title }),
      ready && items.length > 1 && /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          className: "text-link",
          onClick: toggleAll,
          "aria-label": action + " — " + title,
          "aria-controls": id + "-entries",
          children: action
        }
      )
    ] }),
    /* @__PURE__ */ jsx("div", { ref: container, id: id + "-entries", children: items.map((item, index) => /* @__PURE__ */ jsxs(
      "details",
      {
        open: index === 0,
        onToggle: sync,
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
function Content$1() {
  usePageHead(bioMeta);
  const ready = useReady();
  const page = useRef(
    /** @type {HTMLElement | null} */
    null
  );
  useEffect(() => {
    let closed = null;
    function prepare() {
      if (closed || !page.current) return;
      closed = /** @type {NodeListOf<HTMLDetailsElement>} */
      page.current.querySelectorAll(".cv-block details:not([open])");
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
  return /* @__PURE__ */ jsxs("article", { className: "site-container page-shell bio-page", ref: page, children: [
    /* @__PURE__ */ jsxs("div", { className: "print-heading", children: [
      /* @__PURE__ */ jsx("strong", { children: NAME }),
      /* @__PURE__ */ jsxs("p", { children: [
        "Visual Designer",
        contactEmail && " · " + contactEmail
      ] })
    ] }),
    /* @__PURE__ */ jsxs(Heading, { label: "Profile / Curriculum vitae", title: "About me", children: [
      /* @__PURE__ */ jsx("p", { children: "I’m Alberto Scalia, a visual designer based in Italy. I work with publishers, brands and design teams on print and digital projects." }),
      cvLink ? /* @__PURE__ */ jsx(Action, { primary: true, href: cvLink, download: CV_FILE, icon: ArrowDown, children: "Download CV (PDF)" }) : ready && /* @__PURE__ */ jsx(Action, { type: "button", primary: true, icon: Printer, onClick: () => window.print(), children: "Print or save CV" })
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
function Bio() {
  return /* @__PURE__ */ jsx(PageBoundary, { children: /* @__PURE__ */ jsx(Content$1, {}) });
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
function chooseDelivery() {
  const keys = config.emailjs;
  if (keys && keys.length === 3 && keys.every((k) => typeof k === "string" && k.trim()))
    return { mode: "send", keys };
  return contactEmail ? { mode: "mail", email: contactEmail } : { mode: "draft" };
}
const delivery = chooseDelivery();
const labels = { send: "Send message", mail: "Open email app", draft: "Prepare draft" };
const explanations = {
  draft: "You can copy the finished draft here. Nothing is sent from this page.",
  mail: "Review and send the draft in your email app.",
  send: "EmailJS processes your details to deliver your message. Please leave out sensitive information."
};
let client;
function loadClient() {
  client ??= import("@emailjs/browser").catch(
    /** @param {unknown} error */
    (error) => {
      client = void 0;
      throw error;
    }
  );
  return client;
}
function prepareClient() {
  if (delivery.mode === "send") void loadClient().catch(() => void 0);
}
async function sendMessage(keys, values) {
  const [service, template, publicKey] = keys;
  const { default: emailjs2 } = await loadClient();
  return emailjs2.send(
    service,
    template,
    { ...values, current_time: (/* @__PURE__ */ new Date()).toISOString() },
    { publicKey }
  );
}
function composeMail(email2, subject, body) {
  const url = "mailto:" + email2 + "?subject=" + encodeURIComponent(subject.replace(/[\r\n]/g, " ")) + "&body=" + encodeURIComponent(body);
  window.location.assign(url);
}
const names = /* @__PURE__ */ new Set([...fields.map(([name]) => name), "website"]);
const safeName = (name) => names.has(name) && !["__proto__", "constructor", "prototype"].includes(name);
function readForm(element, base2) {
  const data = new FormData(element);
  const input = { ...base2 };
  for (const name of names) {
    const value = data.get(name);
    if (safeName(name) && typeof value === "string") input[name] = value;
  }
  return input;
}
function useContact() {
  const { search } = useLocation();
  const ready = useReady();
  const requested = new URLSearchParams(search).get("intent");
  const intent = ready ? intents.find(([value]) => value === requested) : void 0;
  const subject = intent?.[1] ?? "";
  const [form, setForm] = useState(
    /** @type {()=>Values} */
    (() => ({ ...empty }))
  );
  const [custom, setCustom] = useState(false);
  const [result, setResult] = useState(
    /** @type {Outcome} */
    { status: "idle" }
  );
  const focusInvalid = useRef(false);
  const locked = useRef(false);
  const revision = useRef(0);
  const formRef = useRef(
    /** @type {HTMLFormElement | null} */
    null
  );
  const draftRef = useRef(
    /** @type {HTMLTextAreaElement | null} */
    null
  );
  const statusRef = useRef(
    /** @type {HTMLParagraphElement | null} */
    null
  );
  const values = custom ? form : { ...form, subject };
  const previous = useRef(subject);
  useEffect(() => {
    if (previous.current !== subject && !custom && !locked.current) setResult({ status: "idle" });
    previous.current = subject;
  }, [subject, custom]);
  useEffect(
    () => () => {
      revision.current++;
    },
    []
  );
  useEffect(() => {
    if (result.status === "invalid" && focusInvalid.current) {
      focusInvalid.current = false;
      const invalidField = (
        /** @type {HTMLElement|null|undefined} */
        formRef.current?.querySelector("[aria-invalid=true]")
      );
      invalidField?.focus();
    }
    if (result.status === "draft" && delivery.mode === "draft") draftRef.current?.focus();
    if (result.status === "success" || result.status === "error") statusRef.current?.focus();
  }, [result]);
  function edit(event) {
    const { name, value } = event.currentTarget;
    if (locked.current || !safeName(name)) return;
    if (name === "subject") setCustom(true);
    setForm((prev) => ({ ...prev, [name]: value }));
    setResult((prev) => {
      if (prev.status !== "invalid") return { status: "idle" };
      const errors2 = { ...prev.errors };
      delete errors2[name];
      return Object.keys(errors2).length ? { status: "invalid", errors: errors2 } : { status: "idle" };
    });
  }
  async function submit(event) {
    event.preventDefault();
    if (!ready || locked.current) return;
    const input = readForm(event.currentTarget, values);
    if (input.website) {
      setResult({ status: "error", copy: "" });
      return;
    }
    const current = ++revision.current;
    let body = "";
    try {
      const checked = validate(input);
      const errors2 = { ...checked.errors };
      for (const [name, label, max, kind] of fields) {
        const value = input[name] ?? "";
        if (max > 0 && value.length > max) errors2[name] = label + " is too long.";
        if (kind !== "textarea" && /[\r\n]/.test(value)) errors2[name] = "Enter a single line.";
      }
      if (input.subject !== subject) setCustom(true);
      setForm(input);
      if (Object.keys(errors2).length) {
        focusInvalid.current = true;
        setResult({ status: "invalid", errors: errors2 });
        return;
      }
      body = draft(checked.values);
      if (delivery.mode !== "send") {
        setResult({ status: "draft", copy: body });
        if (delivery.mode === "mail") composeMail(delivery.email, checked.values.subject, body);
        return;
      }
      locked.current = true;
      setResult({ status: "sending" });
      await sendMessage(delivery.keys, checked.values);
      if (current !== revision.current) return;
      setForm({ ...empty });
      setCustom(false);
      setResult({ status: "success" });
    } catch {
      if (current === revision.current) setResult({ status: "error", copy: body });
    } finally {
      locked.current = false;
    }
  }
  const errors = result.status === "invalid" ? result.errors : {};
  return {
    ready,
    intent,
    form: values,
    formRef,
    draftRef,
    statusRef,
    edit,
    submit,
    errors,
    status: result.status,
    copy: "copy" in result ? result.copy : "",
    pending: result.status === "sending"
  };
}
function CopyButton({ text, label, target }) {
  const [status, setStatus] = useState(
    /** @type {'idle' | 'copying' | 'copied' | 'manual'} */
    "idle"
  );
  const operation = useRef(0);
  const ready = useReady();
  useEffect(() => {
    if (status === "idle" || status === "copying") return;
    const timer = setTimeout(() => setStatus("idle"), 5e3);
    return () => clearTimeout(timer);
  }, [status]);
  useEffect(() => {
    setStatus("idle");
    return () => {
      operation.current += 1;
    };
  }, [text]);
  async function copy() {
    const current = ++operation.current;
    setStatus("copying");
    try {
      await navigator.clipboard.writeText(text);
      if (current === operation.current) setStatus("copied");
    } catch {
      if (current !== operation.current) return;
      const element = target.current;
      if (element instanceof HTMLTextAreaElement) {
        element.focus();
        element.select();
      } else if (element) {
        const range2 = document.createRange();
        range2.selectNodeContents(element);
        const selection2 = window.getSelection();
        selection2?.removeAllRanges();
        selection2?.addRange(range2);
      }
      setStatus("manual");
    }
  }
  return /* @__PURE__ */ jsxs("div", { className: "copy-control", children: [
    ready && /* @__PURE__ */ jsxs("button", { type: "button", className: "text-link", onClick: copy, disabled: status === "copying", children: [
      status === "copied" ? /* @__PURE__ */ jsx(Check, { size: 17, "aria-hidden": true }) : /* @__PURE__ */ jsx(Copy, { size: 17, "aria-hidden": true }),
      label
    ] }),
    /* @__PURE__ */ jsx("span", { className: "block text-sm", role: "status", children: status === "copying" ? "Copying…" : status === "copied" ? "Copied." : status === "manual" ? "Use your device’s Copy command to copy the selected text." : "" })
  ] });
}
function DirectChannels() {
  const address = useRef(
    /** @type {HTMLAnchorElement | null} */
    null
  );
  if (!contactEmail && !socials.length) return null;
  return /* @__PURE__ */ jsxs("aside", { className: "contact-sidebar on-dark", "aria-labelledby": "direct-channels", children: [
    /* @__PURE__ */ jsx("h2", { className: "type-meta", id: "direct-channels", children: contactEmail ? "Email me directly" : "Elsewhere" }),
    contactEmail && /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("a", { ref: address, className: "text-link contact-address", href: "mailto:" + contactEmail, children: contactEmail }),
      /* @__PURE__ */ jsx(CopyButton, { text: contactEmail, label: "Copy email address", target: address })
    ] }),
    socials.map(({ name, href }) => /* @__PURE__ */ jsxs(ExternalLink, { href, className: "contact-social", children: [
      name,
      " ",
      /* @__PURE__ */ jsx(ArrowUpRight, { size: 18, "aria-hidden": true })
    ] }, href))
  ] });
}
function ContactField({ field, index, value, error, onChange }) {
  const [id, label, max, type, autoComplete] = field;
  const multiline = type === "textarea";
  const described = [multiline && max > 0 && id + "-count", error && id + "-error"].filter(Boolean).join(" ");
  const props = {
    className: "contact-field",
    id,
    name: id,
    required: true,
    maxLength: max > 0 ? max : void 0,
    autoComplete,
    value,
    onChange,
    "aria-invalid": Boolean(error),
    "aria-describedby": described || void 0
  };
  return /* @__PURE__ */ jsxs("div", { className: index > 1 || multiline ? "wide" : void 0, children: [
    /* @__PURE__ */ jsxs("div", { className: "field-heading", children: [
      /* @__PURE__ */ jsx("label", { htmlFor: id, children: label }),
      multiline && max > 0 && /* @__PURE__ */ jsxs("span", { className: "type-meta field-count", id: id + "-count", children: [
        value.length,
        " / ",
        max,
        /* @__PURE__ */ jsx("span", { className: "sr-only", children: " characters" })
      ] })
    ] }),
    multiline ? /* @__PURE__ */ jsx("textarea", { ...props, rows: 6 }) : /* @__PURE__ */ jsx("input", { ...props, type: type || "text" }),
    error && /* @__PURE__ */ jsx("p", { className: "field-error", id: id + "-error", children: error })
  ] });
}
function Content() {
  usePageHead(contactMeta);
  const { mode } = delivery;
  const {
    ready,
    intent,
    form,
    formRef,
    draftRef,
    statusRef,
    edit,
    submit,
    errors,
    status,
    copy,
    pending: pending2
  } = useContact();
  return /* @__PURE__ */ jsxs("article", { className: "site-container page-shell contact-page", children: [
    /* @__PURE__ */ jsx(Heading, { title: "Let’s talk", label: "Contact / Enquiries", children: /* @__PURE__ */ jsx("p", { children: intent?.[2] || "What are you working on? Tell me who it’s for and when you’d like to start." }) }),
    /* @__PURE__ */ jsxs("div", { className: "contact-grid", children: [
      /* @__PURE__ */ jsx(DirectChannels, {}),
      /* @__PURE__ */ jsxs("section", { className: "contact-form-panel", "aria-labelledby": "form-heading", children: [
        /* @__PURE__ */ jsx("h2", { className: "type-section", id: "form-heading", children: mode === "draft" ? "Prepare a brief" : "Write to me" }),
        /* @__PURE__ */ jsxs("p", { className: "reading-copy", id: "form-info", children: [
          "All fields are required. ",
          explanations[mode],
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
            onFocus: prepareClient,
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
        /* @__PURE__ */ jsxs(
          "p",
          {
            role: "status",
            ref: statusRef,
            tabIndex: -1,
            className: "form-status",
            "data-status": status,
            children: [
              status === "success" && "Thanks. Your message was accepted for delivery.",
              status === "error" && (mode === "send" ? "Delivery wasn’t confirmed. Keep a copy of your message before trying again." : "Your draft couldn’t open. Your message is still here."),
              pending2 && "Sending your message…",
              status === "draft" && (mode === "mail" ? "Review and send the draft in your email app. A copy is available below." : "Draft prepared. No message has been sent.")
            ]
          }
        ),
        status === "invalid" && /* @__PURE__ */ jsx("p", { role: "alert", children: "Check the marked fields." }),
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
function Contact() {
  return /* @__PURE__ */ jsx(PageBoundary, { children: /* @__PURE__ */ jsx(Content, {}) });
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
const storageKey = "portfolio-theme";
function readTheme() {
  const initial = document.documentElement.dataset.theme;
  try {
    return (localStorage.getItem(storageKey) || initial) === "dark";
  } catch {
    return initial === "dark";
  }
}
function ThemeToggle() {
  const [{ dark, state }, setPreference] = useState(
    /** @type {Preference} */
    { dark: false, state: "saved" }
  );
  useEffect(() => {
    const update = () => {
      const active = readTheme();
      document.documentElement.dataset.theme = active ? "dark" : "light";
      setPreference({ dark: active, state: "saved" });
    };
    const sync = (event) => {
      if (event.key === storageKey) update();
    };
    update();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  useEffect(() => {
    if (state !== "optimistic") return;
    try {
      localStorage.setItem(storageKey, dark ? "dark" : "light");
      setPreference({ dark, state: "saved" });
    } catch {
      setPreference({ dark, state: "session" });
    }
  }, [dark, state]);
  function toggle() {
    document.documentElement.dataset.theme = dark ? "light" : "dark";
    setPreference({ dark: !dark, state: "optimistic" });
  }
  return /* @__PURE__ */ jsxs("div", { className: "theme-control", children: [
    /* @__PURE__ */ jsxs("button", { type: "button", className: "motion-toggle", "aria-pressed": dark, onClick: toggle, children: [
      "Dark theme ",
      /* @__PURE__ */ jsx("span", { "aria-hidden": true, children: dark ? "On" : "Off" })
    ] }),
    /* @__PURE__ */ jsx("p", { role: "status", children: state === "session" ? "Theme changed for this visit only." : "" })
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
        /* @__PURE__ */ jsx(Wordmark, {}),
        /* @__PURE__ */ jsx("p", { children: "Visual Designer" }),
        contactEmail && /* @__PURE__ */ jsx("a", { href: "mailto:" + contactEmail, className: "text-link", children: contactEmail })
      ] }),
      /* @__PURE__ */ jsxs("nav", { "aria-labelledby": "footer-index", children: [
        /* @__PURE__ */ jsx("h2", { className: "type-meta", id: "footer-index", children: "Index" }),
        navLinks.map(([to, label]) => /* @__PURE__ */ jsx(NavLink, { to, end: true, children: label }, to)),
        !navLinks.some(([to]) => to.replace(/\/+$/, "") === "/legal") && /* @__PURE__ */ jsx(NavLink, { to: "/legal/", end: true, children: "Privacy & credits" })
      ] }),
      socials.length > 0 && /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h2", { className: "type-meta", id: "footer-social", children: "Elsewhere" }),
        /* @__PURE__ */ jsx("ul", { "aria-labelledby": "footer-social", children: socials.map(({ name, href }) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(ExternalLink, { href, children: name }) }, href)) })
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
        /* @__PURE__ */ jsx(ThemeToggle, {}),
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
  const location2 = useLocation();
  const page = lookup(location2.pathname);
  const action = useNavigationType();
  const previous = useRef(null);
  usePageTitle(page);
  useEffect(() => {
    const before = previous.current;
    previous.current = location2;
    if (before?.key === location2.key) return;
    if (before && before.pathname === location2.pathname && before.hash === location2.hash && location2.search !== before.search)
      return;
    const hash = location2.hash.slice(1) || location2.state?.scrollTo;
    if (!before && !hash) return;
    if (before && before.pathname !== location2.pathname)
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
  }, [location2, action]);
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
