import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { renderToString } from "react-dom/server";
import { useLocation, Link, useSearchParams, NavLink, useNavigationType, StaticRouter } from "react-router-dom";
import { useEffect, useRef, useSyncExternalStore, useState, useCallback, Suspense, Component, memo, useId, useMemo } from "react";
import { ArrowUpRight } from "@phosphor-icons/react/ArrowUpRight";
import { List } from "@phosphor-icons/react/List";
import { X, ArrowUpRight as ArrowUpRight$1, ArrowDown as ArrowDown$1 } from "@phosphor-icons/react";
import { ArrowDown } from "@phosphor-icons/react/ArrowDown";
import { ArrowLeft } from "@phosphor-icons/react/ArrowLeft";
import { ArrowRight } from "@phosphor-icons/react/ArrowRight";
import { Rows } from "@phosphor-icons/react/Rows";
import { SquaresFour } from "@phosphor-icons/react/SquaresFour";
import { CaretLeft } from "@phosphor-icons/react/CaretLeft";
import { CaretRight } from "@phosphor-icons/react/CaretRight";
import { Pause } from "@phosphor-icons/react/Pause";
import { Play } from "@phosphor-icons/react/Play";
import { Printer } from "@phosphor-icons/react/Printer";
import { Check } from "@phosphor-icons/react/Check";
import { Copy } from "@phosphor-icons/react/Copy";
import { ArrowUp } from "@phosphor-icons/react/ArrowUp";
const base$1 = "/portfolio/";
const origin = "https://albertoscalia.github.io";
const indexable = true;
const email = "albscalia@gmail.com";
const cv = "Alberto-Scalia-CV.pdf";
const social = [{ "name": "LinkedIn", "href": "https://www.linkedin.com/in/alberto-scalia/" }, { "name": "Behance", "href": "https://www.behance.net/albescalia" }, { "name": "GitHub", "href": "https://github.com/AlbertoScalia" }];
const emailjs = null;
const year = 2026;
const media$1 = /* @__PURE__ */ JSON.parse('{"cover-project1.webp":{"src":"/portfolio/assets/images/cover-project1.webp","width":4000,"height":2250,"webp":"/portfolio/generated/cover-project1-400.webp 400w, /portfolio/generated/cover-project1-800.webp 800w, /portfolio/generated/cover-project1-1280.webp 1280w, /portfolio/generated/cover-project1-1920.webp 1920w, /portfolio/generated/cover-project1-2048.webp 2048w","avif":"/portfolio/generated/cover-project1-400.avif 400w, /portfolio/generated/cover-project1-800.avif 800w, /portfolio/generated/cover-project1-1280.avif 1280w, /portfolio/generated/cover-project1-1920.avif 1920w, /portfolio/generated/cover-project1-2048.avif 2048w","alt":"Isola Bio logo over a field of wheat."},"cover-project2.webp":{"src":"/portfolio/assets/images/cover-project2.webp","width":4000,"height":2250,"webp":"/portfolio/generated/cover-project2-400.webp 400w, /portfolio/generated/cover-project2-800.webp 800w, /portfolio/generated/cover-project2-1280.webp 1280w, /portfolio/generated/cover-project2-1920.webp 1920w, /portfolio/generated/cover-project2-2048.webp 2048w","avif":"/portfolio/generated/cover-project2-400.avif 400w, /portfolio/generated/cover-project2-800.avif 800w, /portfolio/generated/cover-project2-1280.avif 1280w, /portfolio/generated/cover-project2-1920.avif 1920w, /portfolio/generated/cover-project2-2048.avif 2048w","alt":"Glacier travel app screens under a teal title treatment."},"cover-project3.webp":{"src":"/portfolio/assets/images/cover-project3.webp","width":4000,"height":2250,"webp":"/portfolio/generated/cover-project3-400.webp 400w, /portfolio/generated/cover-project3-800.webp 800w, /portfolio/generated/cover-project3-1280.webp 1280w, /portfolio/generated/cover-project3-1920.webp 1920w, /portfolio/generated/cover-project3-2048.webp 2048w","avif":"/portfolio/generated/cover-project3-400.avif 400w, /portfolio/generated/cover-project3-800.avif 800w, /portfolio/generated/cover-project3-1280.avif 1280w, /portfolio/generated/cover-project3-1920.avif 1920w, /portfolio/generated/cover-project3-2048.avif 2048w","alt":"White Forward masthead on a textured orange field."},"cover-project4.webp":{"src":"/portfolio/assets/images/cover-project4.webp","width":4000,"height":2500,"webp":"/portfolio/generated/cover-project4-400.webp 400w, /portfolio/generated/cover-project4-800.webp 800w, /portfolio/generated/cover-project4-1280.webp 1280w, /portfolio/generated/cover-project4-1920.webp 1920w, /portfolio/generated/cover-project4-2048.webp 2048w","avif":"/portfolio/generated/cover-project4-400.avif 400w, /portfolio/generated/cover-project4-800.avif 800w, /portfolio/generated/cover-project4-1280.avif 1280w, /portfolio/generated/cover-project4-1920.avif 1920w, /portfolio/generated/cover-project4-2048.avif 2048w","alt":"White lay0ut magazine wordmark on a blue photographic background."},"cover-project5.webp":{"src":"/portfolio/assets/images/cover-project5.webp","width":4000,"height":2500,"webp":"/portfolio/generated/cover-project5-400.webp 400w, /portfolio/generated/cover-project5-800.webp 800w, /portfolio/generated/cover-project5-1280.webp 1280w, /portfolio/generated/cover-project5-1920.webp 1920w, /portfolio/generated/cover-project5-2048.webp 2048w","avif":"/portfolio/generated/cover-project5-400.avif 400w, /portfolio/generated/cover-project5-800.avif 800w, /portfolio/generated/cover-project5-1280.avif 1280w, /portfolio/generated/cover-project5-1920.avif 1920w, /portfolio/generated/cover-project5-2048.avif 2048w","alt":"Bilingual title of Le chitarre del Pedrollo over the wood grain of a guitar."},"cover-project6.webp":{"src":"/portfolio/assets/images/cover-project6.webp","width":4000,"height":2500,"webp":"/portfolio/generated/cover-project6-400.webp 400w, /portfolio/generated/cover-project6-800.webp 800w, /portfolio/generated/cover-project6-1280.webp 1280w, /portfolio/generated/cover-project6-1920.webp 1920w, /portfolio/generated/cover-project6-2048.webp 2048w","avif":"/portfolio/generated/cover-project6-400.avif 400w, /portfolio/generated/cover-project6-800.avif 800w, /portfolio/generated/cover-project6-1280.avif 1280w, /portfolio/generated/cover-project6-1920.avif 1920w, /portfolio/generated/cover-project6-2048.avif 2048w","alt":"Flacowski wordmark over a diagonal grid of book covers."},"cover-project7.webp":{"src":"/portfolio/assets/images/cover-project7.webp","width":4000,"height":2250,"webp":"/portfolio/generated/cover-project7-400.webp 400w, /portfolio/generated/cover-project7-800.webp 800w, /portfolio/generated/cover-project7-1280.webp 1280w, /portfolio/generated/cover-project7-1920.webp 1920w, /portfolio/generated/cover-project7-2048.webp 2048w","avif":"/portfolio/generated/cover-project7-400.avif 400w, /portfolio/generated/cover-project7-800.avif 800w, /portfolio/generated/cover-project7-1280.avif 1280w, /portfolio/generated/cover-project7-1920.avif 1920w, /portfolio/generated/cover-project7-2048.avif 2048w","alt":"Cassandra lettering superimposed on a dark installation photograph."},"cover-project8.webp":{"src":"/portfolio/assets/images/cover-project8.webp","width":4000,"height":2500,"webp":"/portfolio/generated/cover-project8-400.webp 400w, /portfolio/generated/cover-project8-800.webp 800w, /portfolio/generated/cover-project8-1280.webp 1280w, /portfolio/generated/cover-project8-1920.webp 1920w, /portfolio/generated/cover-project8-2048.webp 2048w","avif":"/portfolio/generated/cover-project8-400.avif 400w, /portfolio/generated/cover-project8-800.avif 800w, /portfolio/generated/cover-project8-1280.avif 1280w, /portfolio/generated/cover-project8-1920.avif 1920w, /portfolio/generated/cover-project8-2048.avif 2048w","alt":"Teal Sócrates festival identity with a football motif on yellow."},"cover-project9.webp":{"src":"/portfolio/assets/images/cover-project9.webp","width":4000,"height":2500,"webp":"/portfolio/generated/cover-project9-400.webp 400w, /portfolio/generated/cover-project9-800.webp 800w, /portfolio/generated/cover-project9-1280.webp 1280w, /portfolio/generated/cover-project9-1920.webp 1920w, /portfolio/generated/cover-project9-2048.webp 2048w","avif":"/portfolio/generated/cover-project9-400.avif 400w, /portfolio/generated/cover-project9-800.avif 800w, /portfolio/generated/cover-project9-1280.avif 1280w, /portfolio/generated/cover-project9-1920.avif 1920w, /portfolio/generated/cover-project9-2048.avif 2048w","alt":"Life Electronics lettering over red and white catalogue spreads."},"cover-project10.webp":{"src":"/portfolio/assets/images/cover-project10.webp","width":4000,"height":2500,"webp":"/portfolio/generated/cover-project10-400.webp 400w, /portfolio/generated/cover-project10-800.webp 800w, /portfolio/generated/cover-project10-1280.webp 1280w, /portfolio/generated/cover-project10-1920.webp 1920w, /portfolio/generated/cover-project10-2048.webp 2048w","avif":"/portfolio/generated/cover-project10-400.avif 400w, /portfolio/generated/cover-project10-800.avif 800w, /portfolio/generated/cover-project10-1280.avif 1280w, /portfolio/generated/cover-project10-1920.avif 1920w, /portfolio/generated/cover-project10-2048.avif 2048w","alt":"Exhibition title in white over a dark halftone portrait."},"cover-project11.webp":{"src":"/portfolio/assets/images/cover-project11.webp","width":3320,"height":2075,"webp":"/portfolio/generated/cover-project11-400.webp 400w, /portfolio/generated/cover-project11-800.webp 800w, /portfolio/generated/cover-project11-1280.webp 1280w, /portfolio/generated/cover-project11-1920.webp 1920w, /portfolio/generated/cover-project11-2048.webp 2048w","avif":"/portfolio/generated/cover-project11-400.avif 400w, /portfolio/generated/cover-project11-800.avif 800w, /portfolio/generated/cover-project11-1280.avif 1280w, /portfolio/generated/cover-project11-1920.avif 1920w, /portfolio/generated/cover-project11-2048.avif 2048w","alt":""},"cover-project12.webp":{"src":"/portfolio/assets/images/cover-project12.webp","width":3320,"height":2075,"webp":"/portfolio/generated/cover-project12-400.webp 400w, /portfolio/generated/cover-project12-800.webp 800w, /portfolio/generated/cover-project12-1280.webp 1280w, /portfolio/generated/cover-project12-1920.webp 1920w, /portfolio/generated/cover-project12-2048.webp 2048w","avif":"/portfolio/generated/cover-project12-400.avif 400w, /portfolio/generated/cover-project12-800.avif 800w, /portfolio/generated/cover-project12-1280.avif 1280w, /portfolio/generated/cover-project12-1920.avif 1920w, /portfolio/generated/cover-project12-2048.avif 2048w","alt":""},"detail1.webp":{"src":"/portfolio/assets/images/detail1.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail1-400.webp 400w, /portfolio/generated/detail1-800.webp 800w, /portfolio/generated/detail1-1280.webp 1280w, /portfolio/generated/detail1-1920.webp 1920w, /portfolio/generated/detail1-2048.webp 2048w","avif":"/portfolio/generated/detail1-400.avif 400w, /portfolio/generated/detail1-800.avif 800w, /portfolio/generated/detail1-1280.avif 1280w, /portfolio/generated/detail1-1920.avif 1920w, /portfolio/generated/detail1-2048.avif 2048w","alt":"Isola Bio discovery board with survey charts and a competitor comparison."},"detail2.webp":{"src":"/portfolio/assets/images/detail2.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail2-400.webp 400w, /portfolio/generated/detail2-800.webp 800w, /portfolio/generated/detail2-1280.webp 1280w, /portfolio/generated/detail2-1920.webp 1920w, /portfolio/generated/detail2-2048.webp 2048w","avif":"/portfolio/generated/detail2-400.avif 400w, /portfolio/generated/detail2-800.avif 800w, /portfolio/generated/detail2-1280.avif 1280w, /portfolio/generated/detail2-1920.avif 1920w, /portfolio/generated/detail2-2048.avif 2048w","alt":"Navigation hierarchy and wireframe sequences for the online shop."},"detail3.webp":{"src":"/portfolio/assets/images/detail3.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail3-400.webp 400w, /portfolio/generated/detail3-800.webp 800w, /portfolio/generated/detail3-1280.webp 1280w, /portfolio/generated/detail3-1920.webp 1920w, /portfolio/generated/detail3-2048.webp 2048w","avif":"/portfolio/generated/detail3-400.avif 400w, /portfolio/generated/detail3-800.avif 800w, /portfolio/generated/detail3-1280.avif 1280w, /portfolio/generated/detail3-1920.avif 1920w, /portfolio/generated/detail3-2048.avif 2048w","alt":"Design system reference with type samples, colour scales and reusable components."},"detail4.webp":{"src":"/portfolio/assets/images/detail4.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail4-400.webp 400w, /portfolio/generated/detail4-800.webp 800w, /portfolio/generated/detail4-1280.webp 1280w, /portfolio/generated/detail4-1920.webp 1920w, /portfolio/generated/detail4-2048.webp 2048w","avif":"/portfolio/generated/detail4-400.avif 400w, /portfolio/generated/detail4-800.avif 800w, /portfolio/generated/detail4-1280.avif 1280w, /portfolio/generated/detail4-1920.avif 1920w, /portfolio/generated/detail4-2048.avif 2048w","alt":"Annotated shopping flow and summary of the moderated usability tests."},"detail5.webp":{"src":"/portfolio/assets/images/detail5.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail5-400.webp 400w, /portfolio/generated/detail5-800.webp 800w, /portfolio/generated/detail5-1280.webp 1280w, /portfolio/generated/detail5-1920.webp 1920w, /portfolio/generated/detail5-2048.webp 2048w","avif":"/portfolio/generated/detail5-400.avif 400w, /portfolio/generated/detail5-800.avif 800w, /portfolio/generated/detail5-1280.avif 1280w, /portfolio/generated/detail5-1920.avif 1920w, /portfolio/generated/detail5-2048.avif 2048w","alt":"Desktop and mobile views of the shop against a wheat field."},"detail6.webp":{"src":"/portfolio/assets/images/detail6.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail6-400.webp 400w, /portfolio/generated/detail6-800.webp 800w, /portfolio/generated/detail6-1280.webp 1280w, /portfolio/generated/detail6-1920.webp 1920w, /portfolio/generated/detail6-2048.webp 2048w","avif":"/portfolio/generated/detail6-400.avif 400w, /portfolio/generated/detail6-800.avif 800w, /portfolio/generated/detail6-1280.avif 1280w, /portfolio/generated/detail6-1920.avif 1920w, /portfolio/generated/detail6-2048.avif 2048w","alt":"Glacier user research charts and two persona boards."},"detail7.webp":{"src":"/portfolio/assets/images/detail7.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail7-400.webp 400w, /portfolio/generated/detail7-800.webp 800w, /portfolio/generated/detail7-1280.webp 1280w, /portfolio/generated/detail7-1920.webp 1920w, /portfolio/generated/detail7-2048.webp 2048w","avif":"/portfolio/generated/detail7-400.avif 400w, /portfolio/generated/detail7-800.avif 800w, /portfolio/generated/detail7-1280.avif 1280w, /portfolio/generated/detail7-1920.avif 1920w, /portfolio/generated/detail7-2048.avif 2048w","alt":"App navigation diagrams alongside initial sketches and wireframes."},"detail8.webp":{"src":"/portfolio/assets/images/detail8.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail8-400.webp 400w, /portfolio/generated/detail8-800.webp 800w, /portfolio/generated/detail8-1280.webp 1280w, /portfolio/generated/detail8-1920.webp 1920w, /portfolio/generated/detail8-2048.webp 2048w","avif":"/portfolio/generated/detail8-400.avif 400w, /portfolio/generated/detail8-800.avif 800w, /portfolio/generated/detail8-1280.avif 1280w, /portfolio/generated/detail8-1920.avif 1920w, /portfolio/generated/detail8-2048.avif 2048w","alt":"Green colour scales, icons and interface components for Glacier."},"detail9.webp":{"src":"/portfolio/assets/images/detail9.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail9-400.webp 400w, /portfolio/generated/detail9-800.webp 800w, /portfolio/generated/detail9-1280.webp 1280w, /portfolio/generated/detail9-1920.webp 1920w, /portfolio/generated/detail9-2048.webp 2048w","avif":"/portfolio/generated/detail9-400.avif 400w, /portfolio/generated/detail9-800.avif 800w, /portfolio/generated/detail9-1280.avif 1280w, /portfolio/generated/detail9-1920.avif 1920w, /portfolio/generated/detail9-2048.avif 2048w","alt":"Angled grid of phones showing the expedition feed and destination pages."},"detail10.webp":{"src":"/portfolio/assets/images/detail10.webp","width":8000,"height":4500,"webp":"/portfolio/generated/detail10-400.webp 400w, /portfolio/generated/detail10-800.webp 800w, /portfolio/generated/detail10-1280.webp 1280w, /portfolio/generated/detail10-1920.webp 1920w, /portfolio/generated/detail10-2048.webp 2048w","avif":"/portfolio/generated/detail10-400.avif 400w, /portfolio/generated/detail10-800.avif 800w, /portfolio/generated/detail10-1280.avif 1280w, /portfolio/generated/detail10-1920.avif 1920w, /portfolio/generated/detail10-2048.avif 2048w","alt":"Eight Forward covers in two rows, each with a distinct colour and vertical title."},"detail11.webp":{"src":"/portfolio/assets/images/detail11.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail11-400.webp 400w, /portfolio/generated/detail11-800.webp 800w, /portfolio/generated/detail11-1280.webp 1280w, /portfolio/generated/detail11-1920.webp 1920w, /portfolio/generated/detail11-2048.webp 2048w","avif":"/portfolio/generated/detail11-400.avif 400w, /portfolio/generated/detail11-800.avif 800w, /portfolio/generated/detail11-1280.avif 1280w, /portfolio/generated/detail11-1920.avif 1920w, /portfolio/generated/detail11-2048.avif 2048w","alt":"Forward spread combining a headline about the future with green and red charts."},"detail12.webp":{"src":"/portfolio/assets/images/detail12.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail12-400.webp 400w, /portfolio/generated/detail12-800.webp 800w, /portfolio/generated/detail12-1280.webp 1280w, /portfolio/generated/detail12-1920.webp 1920w, /portfolio/generated/detail12-2048.webp 2048w","avif":"/portfolio/generated/detail12-400.avif 400w, /portfolio/generated/detail12-800.avif 800w, /portfolio/generated/detail12-1280.avif 1280w, /portfolio/generated/detail12-1920.avif 1920w, /portfolio/generated/detail12-2048.avif 2048w","alt":"Two-page feature on pharmaceutical spending with a red headline and line chart."},"detail13.webp":{"src":"/portfolio/assets/images/detail13.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail13-400.webp 400w, /portfolio/generated/detail13-800.webp 800w, /portfolio/generated/detail13-1280.webp 1280w, /portfolio/generated/detail13-1920.webp 1920w, /portfolio/generated/detail13-2048.webp 2048w","avif":"/portfolio/generated/detail13-400.avif 400w, /portfolio/generated/detail13-800.avif 800w, /portfolio/generated/detail13-1280.avif 1280w, /portfolio/generated/detail13-1920.avif 1920w, /portfolio/generated/detail13-2048.avif 2048w","alt":"Facing articles with orange and blue headlines and highlighted quotations."},"detail14.webp":{"src":"/portfolio/assets/images/detail14.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail14-400.webp 400w, /portfolio/generated/detail14-800.webp 800w, /portfolio/generated/detail14-1280.webp 1280w, /portfolio/generated/detail14-1920.webp 1920w, /portfolio/generated/detail14-2048.webp 2048w","avif":"/portfolio/generated/detail14-400.avif 400w, /portfolio/generated/detail14-800.avif 800w, /portfolio/generated/detail14-1280.avif 1280w, /portfolio/generated/detail14-1920.avif 1920w, /portfolio/generated/detail14-2048.avif 2048w","alt":"Close-up of the print grid and a yellow-to-red timeline."},"detail15.webp":{"src":"/portfolio/assets/images/detail15.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail15-400.webp 400w, /portfolio/generated/detail15-800.webp 800w, /portfolio/generated/detail15-1280.webp 1280w, /portfolio/generated/detail15-1920.webp 1920w, /portfolio/generated/detail15-2048.webp 2048w","avif":"/portfolio/generated/detail15-400.avif 400w, /portfolio/generated/detail15-800.avif 800w, /portfolio/generated/detail15-1280.avif 1280w, /portfolio/generated/detail15-1920.avif 1920w, /portfolio/generated/detail15-2048.avif 2048w","alt":"Three lay0ut magazine covers arranged on a blue background."},"detail16.webp":{"src":"/portfolio/assets/images/detail16.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail16-400.webp 400w, /portfolio/generated/detail16-800.webp 800w, /portfolio/generated/detail16-1280.webp 1280w, /portfolio/generated/detail16-1920.webp 1920w, /portfolio/generated/detail16-2048.webp 2048w","avif":"/portfolio/generated/detail16-400.avif 400w, /portfolio/generated/detail16-800.avif 800w, /portfolio/generated/detail16-1280.avif 1280w, /portfolio/generated/detail16-1920.avif 1920w, /portfolio/generated/detail16-2048.avif 2048w","alt":"Photographic cover alongside a spread pairing a single column of text with an illustration."},"detail17.webp":{"src":"/portfolio/assets/images/detail17.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail17-400.webp 400w, /portfolio/generated/detail17-800.webp 800w, /portfolio/generated/detail17-1280.webp 1280w, /portfolio/generated/detail17-1920.webp 1920w, /portfolio/generated/detail17-2048.webp 2048w","avif":"/portfolio/generated/detail17-400.avif 400w, /portfolio/generated/detail17-800.avif 800w, /portfolio/generated/detail17-1280.avif 1280w, /portfolio/generated/detail17-1920.avif 1920w, /portfolio/generated/detail17-2048.avif 2048w","alt":"Cover and interior spread with oversized black type and a multicolour image."},"detail18.webp":{"src":"/portfolio/assets/images/detail18.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail18-400.webp 400w, /portfolio/generated/detail18-800.webp 800w, /portfolio/generated/detail18-1280.webp 1280w, /portfolio/generated/detail18-1920.webp 1920w, /portfolio/generated/detail18-2048.webp 2048w","avif":"/portfolio/generated/detail18-400.avif 400w, /portfolio/generated/detail18-800.avif 800w, /portfolio/generated/detail18-1280.avif 1280w, /portfolio/generated/detail18-1920.avif 1920w, /portfolio/generated/detail18-2048.avif 2048w","alt":"Pale blue cover and an interior layout with a cyan image and bold headline."},"detail19.webp":{"src":"/portfolio/assets/images/detail19.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail19-400.webp 400w, /portfolio/generated/detail19-800.webp 800w, /portfolio/generated/detail19-1280.webp 1280w, /portfolio/generated/detail19-1920.webp 1920w, /portfolio/generated/detail19-2048.webp 2048w","avif":"/portfolio/generated/detail19-400.avif 400w, /portfolio/generated/detail19-800.avif 800w, /portfolio/generated/detail19-1280.avif 1280w, /portfolio/generated/detail19-1920.avif 1920w, /portfolio/generated/detail19-2048.avif 2048w","alt":"Wood-grain guitar book cover and open spread with instrument photographs and captions."},"detail20.webp":{"src":"/portfolio/assets/images/detail20.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail20-400.webp 400w, /portfolio/generated/detail20-800.webp 800w, /portfolio/generated/detail20-1280.webp 1280w, /portfolio/generated/detail20-1920.webp 1920w, /portfolio/generated/detail20-2048.webp 2048w","avif":"/portfolio/generated/detail20-400.avif 400w, /portfolio/generated/detail20-800.avif 800w, /portfolio/generated/detail20-1280.avif 1280w, /portfolio/generated/detail20-1920.avif 1920w, /portfolio/generated/detail20-2048.avif 2048w","alt":"Sample interior pages and a grid of Flacowski covers on purple wood."},"detail21.webp":{"src":"/portfolio/assets/images/detail21.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail21-400.webp 400w, /portfolio/generated/detail21-800.webp 800w, /portfolio/generated/detail21-1280.webp 1280w, /portfolio/generated/detail21-1920.webp 1920w, /portfolio/generated/detail21-2048.webp 2048w","avif":"/portfolio/generated/detail21-400.avif 400w, /portfolio/generated/detail21-800.avif 800w, /portfolio/generated/detail21-1280.avif 1280w, /portfolio/generated/detail21-1920.avif 1920w, /portfolio/generated/detail21-2048.avif 2048w","alt":"Cassandra identity and folded poster design over a dark installation view."},"detail22.webp":{"src":"/portfolio/assets/images/detail22.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail22-400.webp 400w, /portfolio/generated/detail22-800.webp 800w, /portfolio/generated/detail22-1280.webp 1280w, /portfolio/generated/detail22-1920.webp 1920w, /portfolio/generated/detail22-2048.webp 2048w","avif":"/portfolio/generated/detail22-400.avif 400w, /portfolio/generated/detail22-800.avif 800w, /portfolio/generated/detail22-1280.avif 1280w, /portfolio/generated/detail22-1920.avif 1920w, /portfolio/generated/detail22-2048.avif 2048w","alt":"Two views of the folded programme showing text panels and the photographic front."},"detail23.webp":{"src":"/portfolio/assets/images/detail23.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail23-400.webp 400w, /portfolio/generated/detail23-800.webp 800w, /portfolio/generated/detail23-1280.webp 1280w, /portfolio/generated/detail23-1920.webp 1920w, /portfolio/generated/detail23-2048.webp 2048w","avif":"/portfolio/generated/detail23-400.avif 400w, /portfolio/generated/detail23-800.avif 800w, /portfolio/generated/detail23-1280.avif 1280w, /portfolio/generated/detail23-1920.avif 1920w, /portfolio/generated/detail23-2048.avif 2048w","alt":"Sócrates logo beside the yellow and teal football festival poster."},"detail24.webp":{"src":"/portfolio/assets/images/detail24.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail24-400.webp 400w, /portfolio/generated/detail24-800.webp 800w, /portfolio/generated/detail24-1280.webp 1280w, /portfolio/generated/detail24-1920.webp 1920w, /portfolio/generated/detail24-2048.webp 2048w","avif":"/portfolio/generated/detail24-400.avif 400w, /portfolio/generated/detail24-800.avif 800w, /portfolio/generated/detail24-1280.avif 1280w, /portfolio/generated/detail24-1920.avif 1920w, /portfolio/generated/detail24-2048.avif 2048w","alt":"Festival programme with a green portrait, event schedule and football illustration."},"detail25.webp":{"src":"/portfolio/assets/images/detail25.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail25-400.webp 400w, /portfolio/generated/detail25-800.webp 800w, /portfolio/generated/detail25-1280.webp 1280w, /portfolio/generated/detail25-1920.webp 1920w, /portfolio/generated/detail25-2048.webp 2048w","avif":"/portfolio/generated/detail25-400.avif 400w, /portfolio/generated/detail25-800.avif 800w, /portfolio/generated/detail25-1280.avif 1280w, /portfolio/generated/detail25-1920.avif 1920w, /portfolio/generated/detail25-2048.avif 2048w","alt":"Life Electronics printed brochures and red-framed technical sheets."},"detail26.webp":{"src":"/portfolio/assets/images/detail26.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail26-400.webp 400w, /portfolio/generated/detail26-800.webp 800w, /portfolio/generated/detail26-1280.webp 1280w, /portfolio/generated/detail26-1920.webp 1920w, /portfolio/generated/detail26-2048.webp 2048w","avif":"/portfolio/generated/detail26-400.avif 400w, /portfolio/generated/detail26-800.avif 800w, /portfolio/generated/detail26-1280.avif 1280w, /portfolio/generated/detail26-1920.avif 1920w, /portfolio/generated/detail26-2048.avif 2048w","alt":"Stacked Life product packaging and a technical device box."},"detail27.webp":{"src":"/portfolio/assets/images/detail27.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail27-400.webp 400w, /portfolio/generated/detail27-800.webp 800w, /portfolio/generated/detail27-1280.webp 1280w, /portfolio/generated/detail27-1920.webp 1920w, /portfolio/generated/detail27-2048.webp 2048w","avif":"/portfolio/generated/detail27-400.avif 400w, /portfolio/generated/detail27-800.avif 800w, /portfolio/generated/detail27-1280.avif 1280w, /portfolio/generated/detail27-1920.avif 1920w, /portfolio/generated/detail27-2048.avif 2048w","alt":"Black, white and red exhibition wordmark with monochrome variations."},"detail28.webp":{"src":"/portfolio/assets/images/detail28.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail28-400.webp 400w, /portfolio/generated/detail28-800.webp 800w, /portfolio/generated/detail28-1280.webp 1280w, /portfolio/generated/detail28-1920.webp 1920w, /portfolio/generated/detail28-2048.webp 2048w","avif":"/portfolio/generated/detail28-400.avif 400w, /portfolio/generated/detail28-800.avif 800w, /portfolio/generated/detail28-1280.avif 1280w, /portfolio/generated/detail28-1920.avif 1920w, /portfolio/generated/detail28-2048.avif 2048w","alt":"Dark exhibition poster with a halftone portrait in a red street frame."},"detail29.webp":{"src":"/portfolio/assets/images/detail29.webp","width":4000,"height":2250,"webp":"/portfolio/generated/detail29-400.webp 400w, /portfolio/generated/detail29-800.webp 800w, /portfolio/generated/detail29-1280.webp 1280w, /portfolio/generated/detail29-1920.webp 1920w, /portfolio/generated/detail29-2048.webp 2048w","avif":"/portfolio/generated/detail29-400.avif 400w, /portfolio/generated/detail29-800.avif 800w, /portfolio/generated/detail29-1280.avif 1280w, /portfolio/generated/detail29-1920.avif 1920w, /portfolio/generated/detail29-2048.avif 2048w","alt":"Exhibition banners, signboards and printed stationery shown in elevation."},"detail30.webp":{"src":"/portfolio/assets/images/detail30.webp","width":3320,"height":1867,"webp":"/portfolio/generated/detail30-400.webp 400w, /portfolio/generated/detail30-800.webp 800w, /portfolio/generated/detail30-1280.webp 1280w, /portfolio/generated/detail30-1920.webp 1920w, /portfolio/generated/detail30-2048.webp 2048w","avif":"/portfolio/generated/detail30-400.avif 400w, /portfolio/generated/detail30-800.avif 800w, /portfolio/generated/detail30-1280.avif 1280w, /portfolio/generated/detail30-1920.avif 1920w, /portfolio/generated/detail30-2048.avif 2048w","alt":""},"detail31.webp":{"src":"/portfolio/assets/images/detail31.webp","width":3320,"height":1867,"webp":"/portfolio/generated/detail31-400.webp 400w, /portfolio/generated/detail31-800.webp 800w, /portfolio/generated/detail31-1280.webp 1280w, /portfolio/generated/detail31-1920.webp 1920w, /portfolio/generated/detail31-2048.webp 2048w","avif":"/portfolio/generated/detail31-400.avif 400w, /portfolio/generated/detail31-800.avif 800w, /portfolio/generated/detail31-1280.avif 1280w, /portfolio/generated/detail31-1920.avif 1920w, /portfolio/generated/detail31-2048.avif 2048w","alt":""},"detail32.webp":{"src":"/portfolio/assets/images/detail32.webp","width":3320,"height":1867,"webp":"/portfolio/generated/detail32-400.webp 400w, /portfolio/generated/detail32-800.webp 800w, /portfolio/generated/detail32-1280.webp 1280w, /portfolio/generated/detail32-1920.webp 1920w, /portfolio/generated/detail32-2048.webp 2048w","avif":"/portfolio/generated/detail32-400.avif 400w, /portfolio/generated/detail32-800.avif 800w, /portfolio/generated/detail32-1280.avif 1280w, /portfolio/generated/detail32-1920.avif 1920w, /portfolio/generated/detail32-2048.avif 2048w","alt":""},"detail33.webp":{"src":"/portfolio/assets/images/detail33.webp","width":3320,"height":1867,"webp":"/portfolio/generated/detail33-400.webp 400w, /portfolio/generated/detail33-800.webp 800w, /portfolio/generated/detail33-1280.webp 1280w, /portfolio/generated/detail33-1920.webp 1920w, /portfolio/generated/detail33-2048.webp 2048w","avif":"/portfolio/generated/detail33-400.avif 400w, /portfolio/generated/detail33-800.avif 800w, /portfolio/generated/detail33-1280.avif 1280w, /portfolio/generated/detail33-1920.avif 1920w, /portfolio/generated/detail33-2048.avif 2048w","alt":""},"Logo1.webp":{"src":"/portfolio/assets/images/Logo1.webp","width":300,"height":60,"webp":"/portfolio/generated/Logo1-300.webp 300w","avif":"/portfolio/generated/Logo1-300.avif 300w","alt":""},"Logo2.webp":{"src":"/portfolio/assets/images/Logo2.webp","width":701,"height":225,"webp":"/portfolio/generated/Logo2-400.webp 400w, /portfolio/generated/Logo2-701.webp 701w","avif":"/portfolio/generated/Logo2-400.avif 400w, /portfolio/generated/Logo2-701.avif 701w","alt":""},"Logo3.webp":{"src":"/portfolio/assets/images/Logo3.webp","width":500,"height":52,"webp":"/portfolio/generated/Logo3-400.webp 400w, /portfolio/generated/Logo3-500.webp 500w","avif":"/portfolio/generated/Logo3-400.avif 400w, /portfolio/generated/Logo3-500.avif 500w","alt":""},"Logo4.webp":{"src":"/portfolio/assets/images/Logo4.webp","width":534,"height":200,"webp":"/portfolio/generated/Logo4-400.webp 400w, /portfolio/generated/Logo4-534.webp 534w","avif":"/portfolio/generated/Logo4-400.avif 400w, /portfolio/generated/Logo4-534.avif 534w","alt":""},"Logo5.webp":{"src":"/portfolio/assets/images/Logo5.webp","width":400,"height":134,"webp":"/portfolio/generated/Logo5-400.webp 400w","avif":"/portfolio/generated/Logo5-400.avif 400w","alt":""},"Logo6.webp":{"src":"/portfolio/assets/images/Logo6.webp","width":1800,"height":273,"webp":"/portfolio/generated/Logo6-400.webp 400w, /portfolio/generated/Logo6-800.webp 800w, /portfolio/generated/Logo6-1280.webp 1280w, /portfolio/generated/Logo6-1800.webp 1800w","avif":"/portfolio/generated/Logo6-400.avif 400w, /portfolio/generated/Logo6-800.avif 800w, /portfolio/generated/Logo6-1280.avif 1280w, /portfolio/generated/Logo6-1800.avif 1800w","alt":""},"Logo7.webp":{"src":"/portfolio/assets/images/Logo7.webp","width":757,"height":387,"webp":"/portfolio/generated/Logo7-400.webp 400w, /portfolio/generated/Logo7-757.webp 757w","avif":"/portfolio/generated/Logo7-400.avif 400w, /portfolio/generated/Logo7-757.avif 757w","alt":""},"Logo8.webp":{"src":"/portfolio/assets/images/Logo8.webp","width":1177,"height":395,"webp":"/portfolio/generated/Logo8-400.webp 400w, /portfolio/generated/Logo8-800.webp 800w, /portfolio/generated/Logo8-1177.webp 1177w","avif":"/portfolio/generated/Logo8-400.avif 400w, /portfolio/generated/Logo8-800.avif 800w, /portfolio/generated/Logo8-1177.avif 1177w","alt":""},"Logo9.webp":{"src":"/portfolio/assets/images/Logo9.webp","width":177,"height":77,"webp":"/portfolio/generated/Logo9-177.webp 177w","avif":"/portfolio/generated/Logo9-177.avif 177w","alt":""},"Logo10.webp":{"src":"/portfolio/assets/images/Logo10.webp","width":472,"height":237,"webp":"/portfolio/generated/Logo10-400.webp 400w, /portfolio/generated/Logo10-472.webp 472w","avif":"/portfolio/generated/Logo10-400.avif 400w, /portfolio/generated/Logo10-472.avif 472w","alt":""},"Logo12.webp":{"src":"/portfolio/assets/images/Logo12.webp","width":1773,"height":231,"webp":"/portfolio/generated/Logo12-400.webp 400w, /portfolio/generated/Logo12-800.webp 800w, /portfolio/generated/Logo12-1280.webp 1280w, /portfolio/generated/Logo12-1773.webp 1773w","avif":"/portfolio/generated/Logo12-400.avif 400w, /portfolio/generated/Logo12-800.avif 800w, /portfolio/generated/Logo12-1280.avif 1280w, /portfolio/generated/Logo12-1773.avif 1773w","alt":""},"Logo13.webp":{"src":"/portfolio/assets/images/Logo13.webp","width":1299,"height":353,"webp":"/portfolio/generated/Logo13-400.webp 400w, /portfolio/generated/Logo13-800.webp 800w, /portfolio/generated/Logo13-1280.webp 1280w, /portfolio/generated/Logo13-1299.webp 1299w","avif":"/portfolio/generated/Logo13-400.avif 400w, /portfolio/generated/Logo13-800.avif 800w, /portfolio/generated/Logo13-1280.avif 1280w, /portfolio/generated/Logo13-1299.avif 1299w","alt":""},"profile.webp":{"src":"/portfolio/assets/images/profile.webp","width":1298,"height":1294,"webp":"/portfolio/generated/profile-400.webp 400w, /portfolio/generated/profile-800.webp 800w, /portfolio/generated/profile-1280.webp 1280w, /portfolio/generated/profile-1298.webp 1298w","avif":"/portfolio/generated/profile-400.avif 400w, /portfolio/generated/profile-800.avif 800w, /portfolio/generated/profile-1280.avif 1280w, /portfolio/generated/profile-1298.avif 1298w","alt":""}}');
const config = {
  base: base$1,
  origin,
  indexable,
  email,
  cv,
  social,
  emailjs,
  year,
  media: media$1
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
const base = "https://localhost/";
const invalid = (s) => /[\\\u0000-\u001f\u007f]/u.test(s) || s.startsWith("//");
function webURL(raw, local = false) {
  const value = typeof raw === "string" ? raw.trim() : "";
  if (!value || invalid(value)) return;
  try {
    const url = new URL(value, base);
    if (url.username || url.password || url.protocol !== "https:") return;
    if (/^https:\/\//i.test(value)) return url.href;
    if (local && url.origin + "/" === base && !/^[a-z][a-z\d+.\-]*:/i.test(value)) return value;
  } catch {
    return;
  }
}
function internal(path) {
  return typeof path === "string" && path.startsWith("/") && !invalid(path) && !/%(?:0a|0d|5c)/i.test(path);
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
function project(id, slug, title, group, badges, range2, subtitle, constraint, process, outcome, credit, options = {}) {
  const [first, last] = range2;
  const details = options.details ?? Array.from({ length: last - first + 1 }, (_, i) => `detail${first + i}.webp`);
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
    image: options.image ?? `cover-project${id}.webp`,
    details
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
    "Across five moderated sessions, the recorded task completion rate was 100% and the System Usability Scale score was 87.2 out of 100. These results describe the prototype test.",
    "Personal project · Master in Growth Marketing e Agenti IA, start2impact"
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
    "The prototype connects onboarding to a feed of expeditions, from ice fishing to the northern lights in Iceland.",
    "Personal project · UX Design Course"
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
    "Il Pensiero Scientifico Editore · 2025–Present"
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
  ),
  project(
    11,
    "editori-riuniti-ricca-editore",
    "Editori Riuniti & Ricca Editore",
    "editorial",
    ["Editorial Design", "Layout"],
    [30, 31],
    "A selection of book covers and interior layouts for fiction and non-fiction titles across diverse genres.",
    "Fiction, essays, and dense scientific field guides each require distinct reading rhythms, often combining long-form text with maps, species labels, and detailed illustrations.",
    "I developed modular interior grids and tailored typographic hierarchies for each genre, using color-coded headers and structured spacing to keep technical data and narrative text legible.",
    "The designs establish a cohesive editorial standard for both publishers while adapting flexibly to the specific content and visual demands of each title.",
    "Editori Riuniti · Ricca Editore · 2023–2025",
    {
      image: "cover-project11.webp",
      details: ["detail30.webp", "detail31.webp"]
    }
  ),
  project(
    12,
    "buchi-neri-vediamoci-chiaro",
    "Buchi neri, vediamoci chiaro",
    "editorial",
    ["Information Design", "Illustration"],
    [32, 33],
    "Scientific infographic simplifying the physics and history of black holes into an engaging visual narrative.",
    "Complex astrophysics concepts, formation phases, and historical milestones need to be immediately understandable to a non-specialist audience on a single poster.",
    "I structured the layout vertically using distinct horizontal sections, pairing a high-contrast central illustration with minimalist white line-art diagrams, classification scales, and a chronological timeline.",
    "The poster balances technical accuracy with clear visual hierarchy, guiding the viewer seamlessly from theory to visual structure.",
    "With Alessandro Gambino and Sebastiano Torrisi · 2021",
    {
      image: "cover-project12.webp",
      details: ["detail32.webp", "detail33.webp"]
    }
  )
];
const featured = [2, 3, 8, 9].map((n) => projects[n - 1]);
const projectURL = (p) => "/projects/" + p.slug + "/";
const categoryOf = (p) => disciplines.find((d) => d.id === p.group).title;
const numberOf = (p) => String(p.id).padStart(2, "0");
const sections$1 = [
  [
    "/",
    "Home",
    NAME + " — " + ROLE,
    "Editorial design, brand identities, packaging and digital interfaces by " + NAME + ", an independent visual designer based in Italy."
  ],
  [
    "/projects/",
    "Projects",
    "Projects — " + NAME,
    "Explore " + projects.length + " projects, from bilingual books and festival identities to packaging, online shops and travel apps."
  ],
  [
    "/bio/",
    "About",
    "About & CV — " + NAME,
    "Explore " + NAME + "’s editorial, visual and interface design experience, skills, training and printable CV."
  ],
  [
    "/contact/",
    "Contact",
    "Contact — " + NAME,
    "Prepare a project brief, discuss a studio collaboration or share a job opportunity with visual designer " + NAME + "."
  ],
  [
    "/legal/",
    "Privacy & credits",
    "Privacy & credits — " + NAME,
    "How this portfolio handles messages and motion preferences, plus design credits, font licences and image rights."
  ]
];
const [home, archive, bio, contact, legal] = sections$1.map(([path, label, title, description]) => ({
  path,
  label,
  title,
  description
}));
const homeMeta = { ...home, kind: "WebPage" };
const bioMeta = { ...bio, kind: "ProfilePage", cover: "profile.webp" };
const contactMeta = { ...contact, kind: "ContactPage" };
const archiveMeta = (items) => ({ ...archive, kind: "CollectionPage", items });
const projectMeta = (project2, path = projectURL(project2)) => ({
  path,
  project: project2,
  kind: "ItemPage",
  cover: project2.image,
  label: project2.title,
  title: project2.title + " — " + NAME,
  description: project2.subtitle || project2.constraint || project2.title + " — " + NAME
});
const catalogue = projects.map((p) => ({ name: p.title, path: projectURL(p) }));
const pages$1 = [
  homeMeta,
  archiveMeta(catalogue),
  bioMeta,
  contactMeta,
  legal,
  ...projects.map((p) => projectMeta(p))
];
const missing = {
  path: "/404/",
  label: "Page not found",
  title: "Page not found — " + NAME,
  description: "Return to " + NAME + "’s project index.",
  missing: true
};
const index = new Map(pages$1.map((page) => [page.path, page]));
if (index.size !== pages$1.length) throw new Error("Duplicate portfolio route");
function lookup(path) {
  return index.get(path.replace(/\/?$/, "/")) || missing;
}
function filterOf(search) {
  const query = search instanceof URLSearchParams ? search : new URLSearchParams(search);
  const id = query.get("discipline");
  return disciplines.some((item) => item.id === id) ? id : "";
}
const absolute = (path, origin2 = config.origin) => origin2 ? origin2 + config.base + path.replace(/^\//, "") : "";
const serialize = (value) => JSON.stringify(value).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
function person(origin2) {
  return {
    "@type": "Person",
    name: NAME,
    jobTitle: ROLE,
    ...origin2 ? { "@id": absolute("/#person", origin2), url: absolute("/bio/", origin2) } : {},
    ...socials.length ? { sameAs: socials.map((s) => s.href) } : {}
  };
}
function authorFor(origin2) {
  return origin2 ? { "@id": absolute("/#person", origin2) } : person(origin2);
}
const profilePageLd = (origin2 = config.origin) => ({
  "@type": "ProfilePage",
  mainEntity: authorFor(origin2)
});
const contactPageLd = (origin2 = config.origin) => ({
  "@type": "ContactPage",
  about: authorFor(origin2)
});
function graph(page, origin2 = config.origin) {
  const url = (path) => absolute(path, origin2);
  const author = authorFor(origin2);
  const site = { "@type": "WebSite", name: NAME + " — " + ROLE, author, inLanguage: "en" };
  const project2 = page.project;
  const listing = page.items;
  const kind = page.path === "/bio/" ? profilePageLd(origin2) : page.path === "/contact/" ? contactPageLd(origin2) : { "@type": page.kind || (listing ? "CollectionPage" : project2 ? "ItemPage" : "WebPage") };
  const web = { ...kind, name: page.title, description: page.description, inLanguage: "en" };
  const nodes = [person(origin2), site, web];
  if (origin2) {
    Object.assign(site, { "@id": url("/#website"), url: url("/") });
    Object.assign(web, { url: url(page.path), isPartOf: { "@id": site["@id"] } });
    if (page.path !== "/") {
      const trail = [["Home", "/"]];
      if (project2) trail.push(["Projects", "/projects/"]);
      trail.push([page.label || page.title, page.path]);
      nodes.push({
        "@type": "BreadcrumbList",
        itemListElement: trail.map(([name, path], i) => ({
          "@type": "ListItem",
          name,
          position: i + 1,
          item: url(path)
        }))
      });
    }
  }
  if (project2) {
    web.mainEntity = {
      "@type": "CreativeWork",
      name: project2.title,
      description: project2.subtitle,
      creator: author,
      genre: categoryOf(project2)
    };
    if (origin2) {
      web.mainEntity.url = web.url;
      const cover = asset(project2.image);
      if (cover) web.mainEntity.image = new URL(cover.src, url("/")).href;
    }
  } else if (listing) {
    web.mainEntity = {
      "@type": "ItemList",
      itemListElement: listing.filter((item) => internal(item.path)).map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        ...origin2 ? { url: url(item.path) } : {}
      }))
    };
  }
  return { "@context": "https://schema.org", "@graph": nodes };
}
function resolveOrigin(value) {
  if (!value) return "";
  const url = new URL(value);
  const development = url.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if (url.protocol !== "https:" && !development || url.username || url.password)
    throw new Error("Invalid portfolio origin.");
  return url.origin;
}
function headData(page, options = {}) {
  if (!internal(page.path)) throw new Error("Invalid portfolio path.");
  const origin2 = resolveOrigin(options.origin ?? config.origin);
  const canonical = page.missing ? "" : absolute(page.path, origin2);
  const items = [
    ["name", "description", page.description],
    ["name", "author", NAME],
    ["name", "robots", config.indexable && !page.missing ? "index,follow" : "noindex,follow"],
    ["property", "og:title", page.title],
    ["property", "og:type", page.project ? "article" : "website"],
    ["property", "og:description", page.description],
    ["property", "og:site_name", NAME],
    ["property", "og:locale", "en_GB"],
    ["name", "twitter:card", canonical ? "summary_large_image" : "summary"],
    ["name", "twitter:title", page.title],
    ["name", "twitter:description", page.description]
  ];
  if (canonical) {
    const file = page.cover || page.project?.image;
    const cover = file ? asset(file) : void 0;
    const src = cover?.src || webURL(options.shareImage, true) || "og-image.png";
    const image = new URL(src, absolute("/", origin2)).href;
    const alt = cover ? cover.alt || page.title : options.shareAlt || NAME + " — " + ROLE;
    items.push(
      ["property", "og:url", canonical],
      ["property", "og:image", image],
      ["property", "og:image:alt", alt],
      ["name", "twitter:image", image],
      ["name", "twitter:image:alt", alt]
    );
    if (cover?.width && cover.height)
      items.push(
        ["property", "og:image:width", String(cover.width)],
        ["property", "og:image:height", String(cover.height)]
      );
  }
  return {
    title: page.title,
    items,
    canonical,
    ld: page.missing ? "" : serialize(graph(page, origin2))
  };
}
const escape = (text) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const renderHead = (page, options) => serializeHead(headData(page, options));
function serializeHead(head) {
  const tags = ["<title>" + escape(head.title) + "</title>"];
  for (const [key2, value, content] of head.items) {
    tags.push(`<meta data-portfolio ${key2}="${escape(value)}" content="${escape(content)}">`);
  }
  if (head.canonical)
    tags.push(`<link data-portfolio rel="canonical" href="${escape(head.canonical)}">`);
  if (head.ld) tags.push(`<script data-portfolio type="application/ld+json">${head.ld}<\/script>`);
  return tags.join("\n");
}
function usePageTitle(page) {
  useEffect(() => {
    const { siteOrigin, shareImage, shareAlt } = document.documentElement.dataset;
    const data = headData(page, { origin: siteOrigin, shareImage, shareAlt });
    document.title = data.title;
    const fragment = document.createDocumentFragment();
    function add(tag, attrs, text = "") {
      const el = document.createElement(tag);
      el.dataset.portfolio = "";
      for (const [key2, value] of Object.entries(attrs)) el.setAttribute(key2, value);
      el.textContent = text;
      fragment.append(el);
    }
    for (const [key2, value, content] of data.items) add("meta", { [key2]: value, content });
    if (data.canonical) add("link", { rel: "canonical", href: data.canonical });
    if (data.ld) add("script", { type: "application/ld+json" }, data.ld);
    document.head.querySelectorAll("[data-portfolio],[data-portfolio-head]").forEach((node) => node.remove());
    document.head.append(fragment);
  }, [page]);
}
function canDialog() {
  return typeof HTMLDialogElement !== "undefined" && typeof HTMLDialogElement.prototype.showModal === "function";
}
function Modal({ id, title, open, onClose, onNavigate, children }) {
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
function RollText({ children, className = "" }) {
  const classes = className ? "roll-text " + className : "roll-text";
  return /* @__PURE__ */ jsx("span", { className: classes, children });
}
function Cursor() {
  const ref = useRef(
    /** @type {HTMLSpanElement|null} */
    null
  );
  useEffect(() => {
    const node = ref.current;
    if (!node || !window.matchMedia) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const controller = new AbortController();
    const options = { signal: controller.signal, passive: true };
    let frame = 0;
    let size = 0;
    let x = 0;
    let y = 0;
    let label = "";
    const hide = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      if (!node.hidden) node.hidden = true;
    };
    const paint = () => {
      frame = 0;
      if (node.textContent !== label) node.textContent = label;
      if (node.hidden) {
        node.hidden = false;
        size = node.offsetWidth;
      }
      const left = x + size + 20 > window.innerWidth ? x - size - 14 : x + 14;
      const top = y + size + 20 > window.innerHeight ? y - size - 14 : y + 14;
      node.style.transform = `translate3d(${Math.max(left, 4)}px,${Math.max(top, 4)}px,0)`;
    };
    function move(event) {
      if (event.buttons || event.pointerType !== "mouse") return hide();
      const target = event.target instanceof Element && event.target.closest("[data-cursor]");
      const text = target && target.getAttribute("data-cursor");
      if (!text) return hide();
      x = event.clientX;
      y = event.clientY;
      label = text;
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function sync2() {
      hide();
      if (fine.matches) window.addEventListener("pointermove", move, options);
      else window.removeEventListener("pointermove", move);
    }
    sync2();
    fine.addEventListener?.("change", sync2, options);
    document.documentElement.addEventListener("pointerleave", hide, options);
    document.addEventListener("visibilitychange", hide, options);
    window.addEventListener("scroll", hide, { ...options, capture: true });
    for (const type of ["pointerdown", "pointercancel", "keydown", "blur", "resize"])
      window.addEventListener(type, hide, options);
    return () => {
      controller.abort();
      hide();
    };
  }, []);
  return /* @__PURE__ */ jsx("span", { className: "cursor-ring", hidden: true, "aria-hidden": true, ref });
}
const key = "reduce-motion";
const listeners = /* @__PURE__ */ new Set();
const client$2 = typeof window !== "undefined";
const media = client$2 ? window.matchMedia?.("(prefers-reduced-motion: reduce)") : null;
let off = false;
function update() {
  if (client$2) document.documentElement.classList.toggle("no-motion", off);
  listeners.forEach((listener) => listener());
}
function sync(event) {
  if (event.key !== key && event.key !== null) return;
  off = event.newValue === "1";
  update();
}
if (client$2) {
  try {
    off = window.localStorage.getItem(key) === "1";
  } catch {
    off = false;
  }
  update();
}
function subscribe$1(listener) {
  if (!listeners.size) {
    media?.addEventListener("change", update);
    window.addEventListener("storage", sync);
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      media?.removeEventListener("change", update);
      window.removeEventListener("storage", sync);
    }
  };
}
function setMotionOff(value) {
  off = Boolean(value);
  if (client$2) {
    try {
      if (off) window.localStorage.setItem(key, "1");
      else window.localStorage.removeItem(key);
    } catch {
    }
  }
  update();
}
function useMotionOff() {
  return useSyncExternalStore(
    subscribe$1,
    () => off,
    () => false
  );
}
function useMotionPref() {
  return useSyncExternalStore(
    subscribe$1,
    () => off || Boolean(media?.matches),
    () => true
  );
}
const subscribe = () => () => {
};
const client$1 = () => true;
const server = () => false;
function useReady() {
  return useSyncExternalStore(subscribe, client$1, server);
}
function plainClick(event) {
  return !event.defaultPrevented && event.button === 0 && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey;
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
        NAME.toLowerCase(),
        /* @__PURE__ */ jsx("span", { className: "wordmark-mark", "aria-hidden": true, children: "." })
      ]
    }
  );
}
const normalize = (path) => path.replace(/\/+$/, "") || "/";
const menuLinks = navLinks.filter(([to]) => normalize(to) !== "/");
function skipToContent(event) {
  const main = document.getElementById("main");
  if (!main || !plainClick(event)) return;
  event.preventDefault();
  main.focus({ preventScroll: true });
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}
function Navbar({ page }) {
  const [open, setOpen] = useState(false);
  const ready = useReady();
  const reduce = useMotionPref();
  const { pathname, key: key2 } = useLocation();
  const path = normalize(page?.path || pathname);
  const close = useCallback(() => setOpen(false), []);
  useEffect(close, [close, key2]);
  useEffect(() => {
    if (!open || !window.matchMedia) return;
    const desktop = window.matchMedia("(min-width: 48rem)");
    const update2 = () => {
      if (desktop.matches) setOpen(false);
    };
    update2();
    desktop.addEventListener?.("change", update2);
    return () => desktop.removeEventListener?.("change", update2);
  }, [open]);
  const links = menuLinks.map(([to, label]) => {
    const target = normalize(to);
    const contact2 = target === "/contact";
    const inProjects = target === "/projects" && (Boolean(page?.project) || path.startsWith("/projects/"));
    return /* @__PURE__ */ jsxs(
      Link,
      {
        to,
        onClick: (event) => {
          if (plainClick(event)) close();
        },
        "aria-current": inProjects ? "location" : path === target ? "page" : void 0,
        className: contact2 ? "nav-contact" : "nav-link",
        children: [
          /* @__PURE__ */ jsx(RollText, { children: label }),
          contact2 && /* @__PURE__ */ jsx(ArrowUpRight, { size: 17, "aria-hidden": true })
        ]
      },
      to
    );
  });
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("a", { className: "skip", href: "#main", onClick: skipToContent, children: "Skip to content" }),
    /* @__PURE__ */ jsx("header", { className: "site-nav", children: /* @__PURE__ */ jsxs("nav", { "aria-label": "Main", className: "site-container nav-inner", children: [
      /* @__PURE__ */ jsx(Wordmark, { current: path === "/" }),
      /* @__PURE__ */ jsx("div", { className: "desktop-nav-links", children: links }),
      ready && canDialog() ? /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          className: "menu-toggle",
          "aria-label": "Menu",
          onClick: (event) => {
            event.currentTarget.focus({ preventScroll: true });
            setOpen(true);
          },
          "aria-expanded": open,
          "aria-haspopup": "dialog",
          "aria-controls": open ? "mobile-menu" : void 0,
          children: /* @__PURE__ */ jsx(List, { "aria-hidden": true, size: 24 })
        }
      ) : /* @__PURE__ */ jsxs(
        "details",
        {
          className: "native-menu",
          onKeyDown: (event) => {
            const menu = event.currentTarget;
            if (event.key !== "Escape" || !menu.open) return;
            event.preventDefault();
            menu.open = false;
            menu.querySelector("summary")?.focus({ preventScroll: true });
          },
          children: [
            /* @__PURE__ */ jsx("summary", { className: "menu-toggle", "aria-label": "Menu", children: /* @__PURE__ */ jsx(List, { "aria-hidden": true, size: 24 }) }),
            /* @__PURE__ */ jsx("div", { children: links })
          ]
        },
        key2
      ),
      !reduce && /* @__PURE__ */ jsx("span", { className: "progress", "aria-hidden": true })
    ] }) }),
    /* @__PURE__ */ jsx(Modal, { id: "mobile-menu", title: "Menu", open, onClose: close, children: /* @__PURE__ */ jsx("nav", { "aria-label": "Mobile", children: links }) }),
    !reduce && !open && /* @__PURE__ */ jsx(Cursor, {}, key2)
  ] });
}
const number = (value) => String(value).padStart(2, "0");
function useSwipe(step) {
  const start = useRef(
    /** @type {{ x: number; y: number } | null} */
    null
  );
  function onTouchStart(event) {
    const point = event.touches[0];
    start.current = point && event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
  }
  function onTouchCancel() {
    start.current = null;
  }
  function onTouchEnd(event) {
    const from = start.current;
    start.current = null;
    const to = event.changedTouches[0];
    if (!from || !to || event.touches.length || event.changedTouches.length !== 1 || (window.visualViewport?.scale ?? 1) > 1)
      return;
    const dx = to.clientX - from.x;
    const dy = to.clientY - from.y;
    if (Math.abs(dx) >= 48 && Math.abs(dx) >= Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
  }
  return { onTouchStart, onTouchCancel, onTouchEnd };
}
function Period() {
  return /* @__PURE__ */ jsx("span", { className: "hero-period", "aria-hidden": true, children: "." });
}
function SectionTitle({ id, children }) {
  return /* @__PURE__ */ jsxs("h2", { id, className: "type-display", children: [
    children,
    /* @__PURE__ */ jsx(Period, {})
  ] });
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
  return /* @__PURE__ */ jsx(CatchRender, { children: /* @__PURE__ */ jsx(
    Suspense,
    {
      fallback: /* @__PURE__ */ jsx("div", { className: "site-container page-shell", role: "status", children: "Loading page…" }),
      children
    }
  ) });
}
function PortfolioMain({ children }) {
  const { pathname } = useLocation();
  return /* @__PURE__ */ jsx("main", { id: "main", tabIndex: -1, children: /* @__PURE__ */ jsx(PageBoundary, { children }) }, pathname);
}
const pending = /* @__PURE__ */ new Map();
let observer;
function stop(node) {
  if (!pending.delete(node)) return;
  observer?.unobserve(node);
  if (pending.size === 0) {
    observer?.disconnect();
    observer = void 0;
  }
}
function Reveal({ as: Tag = "div", children, className = "", delay = 0, ...rest }) {
  const element = useRef(
    /** @type {HTMLElement | null} */
    null
  );
  const attach = useCallback(
    /** @param {HTMLElement | null} node */
    (node) => {
      element.current = node;
    },
    []
  );
  const reduce = useMotionPref();
  useEffect(() => {
    const node = element.current;
    if (reduce || !node?.animate || !window.IntersectionObserver) return;
    let enteredFromBelow = false;
    let animation;
    const cancel = () => animation?.cancel();
    observer ??= new IntersectionObserver((entries) => {
      for (const entry of entries) pending.get(entry.target)?.(entry);
    });
    pending.set(node, (entry) => {
      if (!entry.isIntersecting && entry.boundingClientRect.top >= (entry.rootBounds?.bottom ?? window.innerHeight)) {
        enteredFromBelow = true;
        return;
      }
      stop(node);
      if (!enteredFromBelow || !entry.isIntersecting || document.hidden || node.matches(":focus-within"))
        return;
      const style = getComputedStyle(node);
      const duration = Number.parseFloat(style.getPropertyValue("--motion-reveal"));
      if (!(duration > 0)) return;
      animation = node.animate([{ transform: "translateY(8px)" }, { transform: "none" }], {
        duration,
        delay: Number.isFinite(delay) ? Math.min(120, Math.max(0, delay * 1e3)) : 0,
        easing: style.getPropertyValue("--site-ease").trim() || "ease-out",
        fill: "backwards"
      });
      node.addEventListener("focusin", cancel, { once: true });
      animation.onfinish = () => node.removeEventListener("focusin", cancel);
    });
    observer.observe(node);
    return () => {
      stop(node);
      node.removeEventListener("focusin", cancel);
      cancel();
    };
  }, [Tag, reduce, delay]);
  return /* @__PURE__ */ jsx(Tag, { ref: attach, className: ("reveal " + className).trim(), ...rest, children });
}
function Magnetic({ children, strength = 0.12 }) {
  const inner = useRef(
    /** @type {HTMLSpanElement|null} */
    null
  );
  const frame = useRef(0);
  const point = useRef({ x: 0, y: 0 });
  const reduce = useMotionPref();
  const reset = useCallback(() => {
    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = 0;
    inner.current?.style.removeProperty("transform");
  }, []);
  useEffect(() => {
    if (reduce) return;
    window.addEventListener("blur", reset);
    return () => {
      window.removeEventListener("blur", reset);
      reset();
    };
  }, [reduce, reset, strength]);
  function move({ currentTarget, clientX, clientY, pointerType, buttons }) {
    if (reduce || pointerType !== "mouse" || buttons || !Number.isFinite(strength)) return;
    point.current.x = clientX;
    point.current.y = clientY;
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const node = inner.current;
      if (!node || currentTarget.closest(":disabled")) return;
      const { left, top, width, height } = currentTarget.getBoundingClientRect();
      const offset = (delta) => Math.min(3, Math.max(-3, delta * strength));
      const x = offset(point.current.x - left - width / 2);
      const y = offset(point.current.y - top - height / 2);
      node.style.transform = `translate(${x}px, ${y}px)`;
    });
  }
  return /* @__PURE__ */ jsx(
    "span",
    {
      className: "magnetic-wrap",
      onPointerMove: move,
      onPointerDown: reset,
      onPointerCancel: reset,
      onPointerLeave: reset,
      onFocus: reset,
      onBlur: reset,
      children: /* @__PURE__ */ jsx("span", { ref: inner, className: "magnetic", children })
    }
  );
}
function studyOf(id) {
  return id === "ui" ? "interface" : id === "brand" ? "brand" : "editorial";
}
const disciplineName = (item) => item.title || item.label;
const disciplinePath = (id) => "/projects/?discipline=" + encodeURIComponent(id);
function leaf(side, angle) {
  const x = side * 217 * Math.cos(angle);
  const y = x * 0.3 - 217 * Math.sin(angle);
  const curl = 23 * Math.cos(angle);
  const a = Math.round(x * 0.3);
  const b = Math.round(y * 0.3 - curl);
  const c = Math.round(x * 0.73);
  const d = Math.round(y * 0.73 - curl);
  return `M0 0C${a} ${b} ${c} ${d} ${Math.round(x)} ${Math.round(y)}l136 -139C${c + 136} ${d - 139} ${a + 136} ${b - 139} 136 -139Z`;
}
const pages = [-1, 1].flatMap(
  (side) => Array.from({ length: 12 }, (_, i) => leaf(side, (side < 0 ? 1.53 : 0.62) * i / 11))
);
function Book() {
  return /* @__PURE__ */ jsxs("g", { transform: "translate(232 361)", children: [
    /* @__PURE__ */ jsx(
      "path",
      {
        d: "M-225 -63 0 4 222 70 358 -69V-59L222 80 0 14 -225 -53Z",
        fill: "var(--site-ink)",
        stroke: "none"
      }
    ),
    pages.map((d) => /* @__PURE__ */ jsx("path", { d }, d))
  ] });
}
function Mark() {
  return /* @__PURE__ */ jsxs("g", { transform: "translate(300 225)", children: [
    Array.from({ length: 16 }, (_, i) => /* @__PURE__ */ jsx("g", { transform: `rotate(${i * 22.5})`, children: /* @__PURE__ */ jsx("path", { d: "M0 -214C-88 -199 -105 -87 -39 -22L-28 -35C-61 -83 -37 -158 0 -214Z" }) }, i)),
    /* @__PURE__ */ jsx("circle", { r: "37", fill: "var(--site-ink)", stroke: "none" })
  ] });
}
function Interface() {
  return /* @__PURE__ */ jsxs("g", { transform: "matrix(1 -.28 .56 .78 -3 141)", children: [
    Array.from({ length: 8 }, (_, i) => /* @__PURE__ */ jsx(
      "rect",
      {
        y: i * -14 + 98,
        width: "402",
        height: "271",
        rx: "8",
        fill: i === 0 ? "var(--site-ink)" : "currentColor"
      },
      i
    )),
    /* @__PURE__ */ jsxs("g", { fill: "var(--site-paper)", stroke: "none", children: [
      [20, 34, 48].map((x) => /* @__PURE__ */ jsx("circle", { cx: x, cy: "18", r: "4" }, x)),
      /* @__PURE__ */ jsx("path", { d: "M0 34H402V37H0Z M20 55H185V248H20Z M208 58H372V79H208Z M208 91H314V112H208Z M208 145H367V151H208Z M208 162H356V168H208Z M208 179H327V185H208Z" }),
      /* @__PURE__ */ jsx(
        "path",
        {
          d: "M102 91V212M42 151H162M59 108L145 194M59 194L145 108",
          stroke: "currentColor",
          strokeWidth: "17"
        }
      ),
      /* @__PURE__ */ jsx("rect", { x: "208", y: "214", width: "93", height: "32", rx: "16", fill: "var(--site-ink)" })
    ] }),
    /* @__PURE__ */ jsx("path", { d: "M270 231L380 283 331 294 309 345Z", fill: "var(--site-ink)", strokeWidth: "5" })
  ] });
}
const plates = { editorial: memo(Book), brand: memo(Mark), interface: memo(Interface) };
function DisciplineSign({ id, className = "folio-discipline-sign" }) {
  const Plate = plates[studyOf(id)];
  return /* @__PURE__ */ jsx(
    "svg",
    {
      viewBox: "-12 -22 624 476",
      fill: "currentColor",
      stroke: "var(--site-paper)",
      strokeWidth: "2.6",
      className,
      "aria-hidden": "true",
      preserveAspectRatio: "xMidYMid meet",
      focusable: "false",
      children: /* @__PURE__ */ jsx(Plate, {})
    }
  );
}
function Manifesto({ items = disciplines }) {
  if (!items.length) return null;
  return /* @__PURE__ */ jsxs("section", { id: "expertise", "aria-labelledby": "approach-title", className: "folio-expertise", children: [
    /* @__PURE__ */ jsx("h3", { id: "approach-title", className: "sr-only", children: "How I work" }),
    /* @__PURE__ */ jsx("dl", { className: "discipline-list", children: items.map((item) => /* @__PURE__ */ jsxs("div", { className: "discipline-entry", children: [
      /* @__PURE__ */ jsx("dt", { children: /* @__PURE__ */ jsxs(Link, { to: disciplinePath(item.id), className: "folio-link", children: [
        /* @__PURE__ */ jsxs("span", { children: [
          disciplineName(item),
          /* @__PURE__ */ jsx("span", { className: "sr-only", children: " projects" })
        ] }),
        /* @__PURE__ */ jsx(ArrowUpRight, { size: 17, "aria-hidden": true })
      ] }) }),
      /* @__PURE__ */ jsx("dd", { children: item.copy })
    ] }, item.id)) })
  ] });
}
function Guides({ className = "", marks = false }) {
  const classes = marks ? "guides guides-marks" : "guides";
  return /* @__PURE__ */ jsx("span", { "aria-hidden": "true", className: className ? classes + " " + className : classes });
}
function Tape({ items = disciplines }) {
  const ready = useReady();
  const [index2, setIndex] = useState(0);
  const labelId = useId();
  const swipe = useSwipe(step);
  const active = index2 % Math.max(items.length, 1);
  const item = items[active];
  if (!item) return null;
  const destination = disciplinePath(item.id);
  const label = disciplineName(item);
  function step(delta) {
    if (items.length < 2) return;
    setIndex((value) => (value + delta + items.length) % items.length);
  }
  function navigate(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || items.length < 2) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    step(event.key === "ArrowRight" ? 1 : -1);
  }
  return /* @__PURE__ */ jsxs("figure", { className: "studies", "aria-label": "Projects by discipline", onKeyDown: navigate, ...swipe, children: [
    /* @__PURE__ */ jsxs("div", { className: "study-plate", children: [
      /* @__PURE__ */ jsx(Guides, { marks: true }),
      /* @__PURE__ */ jsx(DisciplineSign, { id: item.id }, item.id)
    ] }),
    /* @__PURE__ */ jsxs("figcaption", { className: "study-caption", children: [
      /* @__PURE__ */ jsxs("div", { className: "study-label", "aria-live": "polite", "aria-atomic": "true", id: labelId, children: [
        /* @__PURE__ */ jsxs("span", { className: "type-meta", children: [
          number(active + 1),
          " / ",
          number(items.length)
        ] }),
        /* @__PURE__ */ jsxs(Link, { className: "folio-link", to: destination, children: [
          /* @__PURE__ */ jsxs("span", { children: [
            label,
            /* @__PURE__ */ jsx("span", { className: "sr-only", children: " projects" })
          ] }),
          /* @__PURE__ */ jsx(ArrowUpRight, { size: 16, "aria-hidden": true })
        ] })
      ] }),
      ready && items.length > 1 && /* @__PURE__ */ jsxs("div", { className: "study-controls", children: [
        /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            className: "icon-button",
            "aria-label": "Previous discipline",
            "aria-controls": labelId,
            onClick: () => step(-1),
            children: /* @__PURE__ */ jsx(ArrowLeft, { size: 20, "aria-hidden": true })
          }
        ),
        /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            className: "icon-button",
            "aria-label": "Next discipline",
            "aria-controls": labelId,
            onClick: () => step(1),
            children: /* @__PURE__ */ jsx(ArrowRight, { size: 20, "aria-hidden": true })
          }
        )
      ] })
    ] })
  ] });
}
function HeroParallax({ items = disciplines }) {
  return /* @__PURE__ */ jsxs("section", { className: "site-container folio-hero", "aria-labelledby": "hero-title", children: [
    /* @__PURE__ */ jsxs("div", { className: "hero-copy", children: [
      /* @__PURE__ */ jsxs("h1", { id: "hero-title", className: "folio-title", children: [
        /* @__PURE__ */ jsx("span", { children: "Books, " }),
        /* @__PURE__ */ jsx("span", { children: "brands & " }),
        /* @__PURE__ */ jsxs("span", { children: [
          "interfaces",
          /* @__PURE__ */ jsx(Period, {})
        ] })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "folio-hero-intro", children: "I’m Alberto Scalia, an independent visual designer with roots in publishing." }),
      /* @__PURE__ */ jsxs("div", { className: "folio-hero-actions", children: [
        /* @__PURE__ */ jsx(Magnetic, { strength: 0.06, children: /* @__PURE__ */ jsxs("a", { className: "folio-button primary-action", href: "#work", children: [
          "View work ",
          /* @__PURE__ */ jsx(ArrowDown, { size: 19, "aria-hidden": true })
        ] }) }),
        /* @__PURE__ */ jsxs(Link, { className: "folio-link", to: "/bio/", children: [
          "About me ",
          /* @__PURE__ */ jsx(ArrowUpRight, { size: 17, "aria-hidden": true })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Tape, { items })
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
function StudioAbout({ children }) {
  return /* @__PURE__ */ jsxs(
    "section",
    {
      id: "about-intro",
      className: "site-container folio-about",
      "aria-labelledby": "about-intro-title",
      children: [
        /* @__PURE__ */ jsx("div", { className: "split-heading", children: /* @__PURE__ */ jsx(SectionTitle, { id: "about-intro-title", children: "I start with the reader" }) }),
        /* @__PURE__ */ jsxs("div", { className: "studio-about-grid", children: [
          /* @__PURE__ */ jsxs(Reveal, { as: "figure", className: "about-portrait", children: [
            /* @__PURE__ */ jsx("div", { className: "studio-portrait-frame", children: /* @__PURE__ */ jsx(
              Media,
              {
                file: "profile.webp",
                alt: "Portrait of " + NAME,
                sizes: "(min-width: 100rem) 536px, (min-width: 48rem) 34vw, (min-width: 32rem) 448px, 92vw",
                fallback: /* @__PURE__ */ jsxs(Fragment, { children: [
                  /* @__PURE__ */ jsx(Guides, {}),
                  /* @__PURE__ */ jsxs("span", { className: "portrait-initials", "aria-hidden": true, children: [
                    "AS",
                    /* @__PURE__ */ jsx("span", { children: "." })
                  ] })
                ] })
              }
            ) }),
            /* @__PURE__ */ jsxs("figcaption", { className: "portrait-caption", children: [
              /* @__PURE__ */ jsx("span", { className: "type-meta", children: NAME }),
              /* @__PURE__ */ jsxs(Link, { to: "/bio/", className: "folio-link", children: [
                "Experience & CV ",
                /* @__PURE__ */ jsx(ArrowUpRight, { size: 17, "aria-hidden": true })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "studio-about-copy", children: [
            /* @__PURE__ */ jsx("p", { className: "reading-copy", children: "A page turn, a label on a shelf, a button on a screen. I look at what people notice first and where their eyes go next." }),
            children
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
function galleryItems(project2) {
  const available = [...new Set(project2.details ?? [])].flatMap((file) => {
    const data = asset(file);
    return data ? [{ file, ...data }] : [];
  });
  return available.map(({ file, src, alt }, index2) => ({
    file,
    src,
    alt: alt?.trim() || project2.title + ", detail " + (index2 + 1) + " of " + available.length
  }));
}
function GalleryImage({ photo, onNavigate }) {
  const source = asset(photo.file);
  const variants = source && "webp" in source && typeof source.webp === "string" ? source.webp : void 0;
  const [status, setStatus] = useState(
    /** @type {'loading' | 'ready' | 'error'} */
    "loading"
  );
  const swipe = useSwipe(onNavigate);
  return /* @__PURE__ */ jsxs("div", { className: "lightbox-stage", ...swipe, children: [
    status !== "ready" && /* @__PURE__ */ jsx("p", { role: "status", children: status === "error" ? "Image unavailable." : "Loading image…" }),
    status !== "error" && /* @__PURE__ */ jsx(
      "img",
      {
        className: "lightbox-image",
        draggable: false,
        src: photo.src,
        srcSet: variants,
        sizes: variants ? "(min-width: 90rem) 1290px, 92vw" : void 0,
        width: source?.width,
        height: source?.height,
        alt: photo.alt,
        decoding: "async",
        onLoad: () => setStatus("ready"),
        onError: () => setStatus("error")
      }
    )
  ] });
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
  const step = useCallback(
    (direction) => {
      setActive((i) => i === null || count < 2 ? i : (i + direction + count) % count);
    },
    [count]
  );
  const current = active === null ? void 0 : files[active];
  if (!count)
    return archiveLink ? /* @__PURE__ */ jsxs("section", { className: "case-section", "aria-labelledby": "project-gallery", children: [
      /* @__PURE__ */ jsx("h2", { id: "project-gallery", className: "type-meta", children: "Portfolio" }),
      /* @__PURE__ */ jsx(ExternalLink, { href: archiveLink, className: "site-action", children: "Explore the portfolio on Behance" })
    ] }) : null;
  return /* @__PURE__ */ jsxs("section", { "aria-labelledby": "project-gallery", className: "case-gallery", children: [
    /* @__PURE__ */ jsx("div", { className: "split-heading", children: /* @__PURE__ */ jsx("h2", { className: "type-section", id: "project-gallery", tabIndex: -1, children: "Project details" }) }),
    /* @__PURE__ */ jsx("div", { className: "gallery-grid", children: files.map(({ file, src, alt }, index2) => {
      const wide = index2 === 0 || count % 2 === 0 && index2 === count - 1;
      return /* @__PURE__ */ jsx("figure", { className: wide ? "wide" : void 0, children: /* @__PURE__ */ jsx(
        "a",
        {
          href: src,
          "aria-label": "Enlarge " + alt,
          "aria-haspopup": enabled ? "dialog" : void 0,
          "aria-controls": enabled && current && active === index2 ? "gallery-dialog" : void 0,
          onClick: (event) => {
            if (!enabled || !plainClick(event)) return;
            event.preventDefault();
            event.currentTarget.focus({ preventScroll: true });
            setActive(index2);
          },
          children: /* @__PURE__ */ jsx(
            Media,
            {
              file,
              alt,
              sizes: wide ? "(min-width: 100rem) 1472px, 92vw" : "(min-width: 100rem) 712px, (min-width: 48rem) 45vw, 92vw",
              fallback: /* @__PURE__ */ jsxs("span", { children: [
                "Image unavailable — ",
                alt
              ] })
            }
          )
        }
      ) }, file);
    }) }),
    /* @__PURE__ */ jsx(
      Modal,
      {
        id: "gallery-dialog",
        title: project2.title,
        open: Boolean(current),
        onClose: close,
        onNavigate: count > 1 ? step : void 0,
        children: current && active !== null && /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx(GalleryImage, { photo: current, onNavigate: step }, current.file),
          /* @__PURE__ */ jsx("div", { className: "lightbox-toolbar", children: /* @__PURE__ */ jsxs("div", { className: "gallery-controls", children: [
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
            /* @__PURE__ */ jsxs("p", { className: "type-meta", role: "status", "aria-label": "Image", "aria-atomic": "true", children: [
              active + 1,
              " / ",
              count,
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
          ] }) })
        ] })
      }
    )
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
function selection(query) {
  const current = filterOf(query) || "";
  return {
    current,
    compact: query.get("view") === "list",
    visible: current ? byGroup.get(current) ?? [] : projects
  };
}
function archiveReturn(state) {
  const input = state && typeof state === "object" ? state : {};
  const current = "filter" in input ? input.filter : void 0;
  const filter = filters.find((item) => item.id && item.id === current);
  const list = "view" in input && input.view === "list";
  const query = new URLSearchParams();
  if (filter) query.set("discipline", filter.id);
  if (list) query.set("view", "list");
  const suffix = query.toString();
  return { filter, list, back: "/projects/" + (suffix ? "?" + suffix : "") };
}
function relatedTo(project2) {
  const start = projects.findIndex((item) => item.slug === project2.slug) + 1;
  const same = [];
  const other = [];
  for (let offset = 0; offset < projects.length; offset++) {
    const item = projects[(start + offset) % projects.length];
    if (!item || item.slug === project2.slug) continue;
    if (item.group === project2.group) same.push(item);
    else if (other.length < 2) other.push(item);
    if (same.length === 2) return same;
  }
  return same.concat(other).slice(0, 2);
}
const gridSizes = "(min-width: 100rem) 712px, (min-width: 48rem) 45vw, 92vw";
const listSizes = "(min-width: 48rem) clamp(80px, 8vw, 112px), clamp(60px, 17vw, 72px)";
const soloSizes = "(min-width: 100rem) 1018px, (min-width: 48rem) 64vw, 92vw";
const caseSizes = "(min-width: 100rem) 1072px, (min-width: 64rem) 67vw, (min-width: 48rem) 61vw, 92vw";
function Cover({ project: project2, ...props }) {
  return /* @__PURE__ */ jsx(Media, { file: project2.image, fallback: /* @__PURE__ */ jsx(IndexArt, { project: project2 }), ...props });
}
function ProjectCard({
  project: project2,
  archive: archive2 = false,
  featuredCard = false,
  solo = false,
  index: index2 = 0,
  filter = "",
  compact = false,
  returnView = compact ? "list" : "grid"
}) {
  const Title = archive2 ? "h2" : "h3";
  const path = projectURL(project2);
  if (!internal(path)) return null;
  return /* @__PURE__ */ jsx(
    Reveal,
    {
      as: "article",
      className: solo ? "studio-project-card project-solo" : "studio-project-card",
      delay: compact ? 0 : index2 % 2 * 0.045,
      children: /* @__PURE__ */ jsxs(
        Link,
        {
          to: path,
          id: "card-" + project2.slug,
          className: "studio-project-link",
          state: { filter, view: returnView },
          children: [
            /* @__PURE__ */ jsx("div", { className: "project-cover", "data-cursor": compact ? void 0 : "View", children: /* @__PURE__ */ jsx(
              Cover,
              {
                project: project2,
                className: "project-image",
                alt: "",
                eager: archive2 && index2 < (compact ? 4 : 2) || featuredCard && index2 === 0,
                sizes: compact ? listSizes : solo ? soloSizes : gridSizes
              }
            ) }),
            /* @__PURE__ */ jsxs("div", { className: "studio-project-caption", children: [
              /* @__PURE__ */ jsxs("div", { className: "project-label", children: [
                /* @__PURE__ */ jsx(Title, { className: "type-project", children: project2.title }),
                /* @__PURE__ */ jsx("p", { children: categoryOf(project2) })
              ] }),
              /* @__PURE__ */ jsx("span", { className: "project-open", "aria-hidden": "true", children: /* @__PURE__ */ jsx(ArrowUpRight, { size: 20 }) })
            ] })
          ]
        }
      )
    }
  );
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
          /* @__PURE__ */ jsxs("h2", { className: "type-section", id: "work-title", children: [
            "Selected works",
            /* @__PURE__ */ jsx(Period, {})
          ] }),
          /* @__PURE__ */ jsxs(Link, { to: "/projects/", className: "folio-link archive-link", children: [
            "All projects",
            /* @__PURE__ */ jsx(ArrowUpRight, { size: 18, "aria-hidden": true })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { id: "project-results", className: "studio-project-grid studio-feature-grid", children: [
          highlights2.map((project2, index2) => /* @__PURE__ */ jsx(
            ProjectCard,
            {
              project: project2,
              index: index2,
              featuredCard: true,
              solo: index2 === highlights2.length - 1 && index2 % 2 === 0
            },
            project2.slug
          )),
          !highlights2.length && /* @__PURE__ */ jsx("p", { className: "wide", children: "No projects have been published yet." })
        ] })
      ]
    }
  );
}
function ArchiveControls({ current, compact, onChange, ready }) {
  return /* @__PURE__ */ jsxs("div", { className: "archive-tools", children: [
    /* @__PURE__ */ jsx("div", { className: "work-filters", role: "group", "aria-label": "Filter projects by discipline", children: filters.map(({ id, label }) => /* @__PURE__ */ jsx(
      "button",
      {
        type: "button",
        className: "work-filter",
        disabled: !ready,
        "aria-pressed": current === id,
        "aria-controls": "project-results",
        onClick: () => onChange("discipline", id),
        children: label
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
    })
  ] });
}
function Archive({ initialSearch = "" }) {
  const [query, setQuery] = useSearchParams();
  const ready = useReady();
  const { current, compact, visible } = selection(
    ready ? query : new URLSearchParams(initialSearch)
  );
  function changeOption(key2, value) {
    if ((query.get(key2) || "") === value && query.getAll(key2).length < 2) return;
    const next = new URLSearchParams(query);
    if (value) next.set(key2, value);
    else next.delete(key2);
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
        /* @__PURE__ */ jsxs("header", { className: "archive-heading", children: [
          /* @__PURE__ */ jsxs("h1", { id: "work-title", className: "studio-page-title", children: [
            "Projects",
            /* @__PURE__ */ jsx(Period, {})
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "sr-only", role: "status", "aria-atomic": "true", children: [
            number(visible.length),
            " of ",
            number(projects.length),
            " ",
            projects.length === 1 ? "project" : "projects",
            current && " · " + filters.find((item) => item.id === current)?.label,
            compact ? ", list view" : ", grid view"
          ] }),
          /* @__PURE__ */ jsx(
            ArchiveControls,
            {
              current,
              compact,
              onChange: changeOption,
              ready
            }
          )
        ] }),
        /* @__PURE__ */ jsxs(
          "div",
          {
            id: "project-results",
            className: compact ? "studio-project-list" : "studio-project-grid studio-archive-grid",
            children: [
              visible.map((project2, index2) => /* @__PURE__ */ jsx(
                ProjectCard,
                {
                  archive: true,
                  filter: current,
                  project: project2,
                  compact,
                  index: index2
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
function ProjectDetail({ project: p }) {
  const { pathname, search, state } = useLocation();
  const { filter, list, back } = archiveReturn(state);
  const related = relatedTo(p);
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
  const hasBrief = Boolean(p.subtitle || roles.length || p.credit);
  const narrative = sections2.filter(([, copy]) => Boolean(copy));
  return /* @__PURE__ */ jsxs("article", { className: "site-container page-shell studio-case", "aria-labelledby": "case-title", children: [
    /* @__PURE__ */ jsxs("header", { className: "case-heading", children: [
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
              if (!target) return;
              if (window.location.hash === "#project-gallery") event.preventDefault();
              target.focus({ preventScroll: true });
              target.scrollIntoView({ block: "start" });
            },
            children: [
              "Project details ",
              /* @__PURE__ */ jsx(ArrowDown, { size: 17, "aria-hidden": true })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "case-title-row", children: [
        /* @__PURE__ */ jsxs("h1", { className: "studio-page-title studio-case-title", id: "case-title", children: [
          p.title,
          !/[.!?…]$/.test(p.title) && /* @__PURE__ */ jsx(Period, {})
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "case-meta type-meta", children: [
          /* @__PURE__ */ jsx("span", { className: "section-index", children: "Case study" }),
          /* @__PURE__ */ jsx("span", { children: categoryOf(p) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "case-lead", children: [
      hasBrief && /* @__PURE__ */ jsxs("div", { className: "case-brief", children: [
        p.subtitle && /* @__PURE__ */ jsx("p", { className: "case-intro", children: p.subtitle }),
        (roles.length > 0 || p.credit) && /* @__PURE__ */ jsxs("div", { className: "case-facts", children: [
          roles.length > 0 && /* @__PURE__ */ jsxs("section", { className: "case-role", children: [
            /* @__PURE__ */ jsx("h2", { className: "type-meta", children: "My role" }),
            /* @__PURE__ */ jsx("p", { children: roles.join(" / ") })
          ] }),
          p.credit && /* @__PURE__ */ jsxs("section", { className: "case-credit", children: [
            /* @__PURE__ */ jsx("h2", { className: "type-meta", children: "Credits" }),
            /* @__PURE__ */ jsx("div", { className: "reading-copy", children: p.credit })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("figure", { className: "studio-case-cover", children: /* @__PURE__ */ jsx(
        Cover,
        {
          project: p,
          alt: asset(p.image)?.alt || [p.title, ...roles].join(", "),
          eager: true,
          sizes: hasBrief ? caseSizes : "(min-width: 100rem) 1472px, 92vw"
        }
      ) })
    ] }),
    narrative.length > 0 && /* @__PURE__ */ jsx("div", { className: "case-notes", children: narrative.map(([label, copy]) => /* @__PURE__ */ jsxs(Reveal, { as: "section", className: "case-note", children: [
      /* @__PURE__ */ jsx("h2", { className: "type-meta", children: label }),
      /* @__PURE__ */ jsx("p", { children: copy })
    ] }, label)) }),
    /* @__PURE__ */ jsx(ProjectGallery, { project: p, files }, p.slug),
    /* @__PURE__ */ jsxs("section", { className: "studio-related", "aria-labelledby": "more-projects", children: [
      /* @__PURE__ */ jsxs("div", { className: "split-heading", children: [
        /* @__PURE__ */ jsx("h2", { className: "type-section", id: "more-projects", children: related.length ? "More projects" : "Get in touch" }),
        /* @__PURE__ */ jsxs(Link, { className: "folio-button", to: "/contact/?intent=project", children: [
          "Discuss a project ",
          /* @__PURE__ */ jsx(ArrowUpRight, { size: 18, "aria-hidden": true })
        ] })
      ] }),
      related.length > 0 && /* @__PURE__ */ jsx("div", { className: "studio-project-grid", children: related.map((next, index2) => /* @__PURE__ */ jsx(
        ProjectCard,
        {
          project: next,
          index: index2,
          solo: related.length === 1,
          filter: filter?.id || "",
          returnView: list ? "list" : "grid"
        },
        next.slug
      )) })
    ] })
  ] });
}
function Work({ archive: archive2 = false, initialSearch = "" }) {
  return archive2 ? /* @__PURE__ */ jsx(Archive, { initialSearch }) : /* @__PURE__ */ jsx(SelectedWork, {});
}
const highlights = [
  { value: "50", label: "Editorial and brand projects" },
  { value: "12", label: "Publishers and academic institutions" }
];
function Stats() {
  return /* @__PURE__ */ jsxs("section", { id: "experience", "aria-labelledby": "stats-title", children: [
    /* @__PURE__ */ jsx("h3", { id: "stats-title", className: "sr-only", children: "Experience" }),
    /* @__PURE__ */ jsx("dl", { className: "stats-grid", children: highlights.map(({ value, label }) => /* @__PURE__ */ jsxs("div", { className: "stat", children: [
      /* @__PURE__ */ jsx("dt", { children: label }),
      /* @__PURE__ */ jsxs("dd", { children: [
        value,
        /* @__PURE__ */ jsx("span", { children: "+" })
      ] })
    ] }, label)) })
  ] });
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
  return /* @__PURE__ */ jsx("ul", { role: "list", "aria-hidden": duplicate || void 0, children: clients.map(({ id, name }) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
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
  const canPlay = ready && !reduce && clients.length > 1;
  const moving = play && canPlay;
  useEffect(() => {
    if (reduce) {
      setPlay(false);
      return;
    }
    if (!moving) return;
    const node = viewport.current;
    if (!node) return;
    let visible = !window.IntersectionObserver;
    const sync2 = () => {
      node.classList.toggle("reel-paused", document.hidden || !visible);
    };
    const observer2 = window.IntersectionObserver ? new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      sync2();
    }) : null;
    document.addEventListener("visibilitychange", sync2);
    sync2();
    observer2?.observe(node);
    return () => {
      observer2?.disconnect();
      document.removeEventListener("visibilitychange", sync2);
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
        /* @__PURE__ */ jsx("div", { className: "client-window", id: "client-logos", ref: viewport, children: /* @__PURE__ */ jsxs("div", { className: moving ? "marquee-track" : "static-logos", children: [
          /* @__PURE__ */ jsx(ClientLogos, {}),
          moving && /* @__PURE__ */ jsx(ClientLogos, { duplicate: true })
        ] }) })
      ]
    }
  );
}
function ClientsMarquee() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    clients.length > 0 && /* @__PURE__ */ jsx(ClientReel, {}),
    /* @__PURE__ */ jsx("section", { id: "enquiries", className: "cta-section on-accent", "aria-labelledby": "cta-title", children: /* @__PURE__ */ jsx("div", { className: "site-container studio-section", children: /* @__PURE__ */ jsx("h2", { className: "type-display", id: "cta-title", children: /* @__PURE__ */ jsxs(Link, { className: "cta-link", to: "/contact/?intent=project", children: [
      /* @__PURE__ */ jsx("span", { className: "cta-label", children: "Let’s work together." }),
      /* @__PURE__ */ jsx(ArrowUpRight, { className: "cta-arrow", "aria-hidden": true })
    ] }) }) }) })
  ] });
}
const coverOrder = /* @__PURE__ */ new Map([
  ["editorial", 0],
  ["brand", 1],
  ["ui", 2]
]);
const coverItems = [...disciplines].sort(
  (a, b) => (coverOrder.get(a.id) ?? coverOrder.size) - (coverOrder.get(b.id) ?? coverOrder.size)
);
function Home() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(HeroParallax, { items: coverItems }),
    /* @__PURE__ */ jsx(SelectedWork, {}),
    /* @__PURE__ */ jsxs(StudioAbout, { children: [
      /* @__PURE__ */ jsx(Manifesto, { items: coverItems }),
      /* @__PURE__ */ jsx(Stats, {})
    ] }),
    /* @__PURE__ */ jsx(ClientsMarquee, {})
  ] });
}
function prepareStaticPage(requestPath, options) {
  if (!internal(requestPath)) return void 0;
  const path = requestPath.replace(/[?#].*$/, "").replace(/\/+$/, "") || "/";
  const page = lookup(path);
  if ("missing" in page) return void 0;
  const hints = [
    '<link rel="preload" href="' + config.base + 'generated/inter-latin.woff2" as="font" type="font/woff2" crossorigin>'
  ];
  for (const src of new Set(options.modules ?? [])) {
    if (!internal(src) || !/^\/[A-Za-z0-9._~\/-]+\.m?js$/.test(src) || /\/\.{1,2}\//.test(src))
      throw new Error("Invalid module path");
    hints.push('<link rel="modulepreload" href="' + src + '">');
  }
  return {
    path: page.path,
    head: hints.join("\n") + "\n" + renderHead(page, options),
    headers: { "Cache-Control": "public, max-age=0, must-revalidate" }
  };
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
const cn = (...parts) => parts.filter(Boolean).join(" ");
function Action({
  to = void 0,
  children,
  primary = false,
  icon: Icon = ArrowUpRight$1,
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
function EntryDetails({ item }) {
  if (item.groups) {
    return item.groups.map(({ label, items }) => /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h3", { className: "type-meta", children: label }),
      /* @__PURE__ */ jsx("ul", { className: "skills", role: "list", children: items.map((value) => /* @__PURE__ */ jsx("li", { children: value }, value)) })
    ] }, label));
  }
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    item.sub && /* @__PURE__ */ jsx("p", { className: "cv-subtitle", children: item.sub }),
    item.place && /* @__PURE__ */ jsx("p", { className: "text-sm", children: item.place }),
    item.points && item.points.length > 0 && /* @__PURE__ */ jsx("ul", { className: "cv-points", children: item.points.map(([key2, text]) => /* @__PURE__ */ jsx("li", { children: text }, key2)) })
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
  function sync2() {
    const root = container.current;
    if (root) setAll(!root.querySelector("details:not([open])"));
  }
  function toggleAll() {
    const root = container.current;
    if (!root) return;
    const next = Boolean(root.querySelector("details:not([open])"));
    root.querySelectorAll("details").forEach((node) => {
      if (node.open !== next) node.open = next;
    });
    setAll(next);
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
          "aria-expanded": all,
          children: action
        }
      )
    ] }),
    /* @__PURE__ */ jsx("div", { ref: container, id: id + "-entries", className: "cv-entries", children: items.map((item, index2) => /* @__PURE__ */ jsxs(
      "details",
      {
        open: index2 === 0,
        className: item.date ? "cv-dated" : void 0,
        onToggle: sync2,
        children: [
          /* @__PURE__ */ jsxs("summary", { children: [
            item.date && /* @__PURE__ */ jsx("span", { className: "type-meta", children: item.date }),
            /* @__PURE__ */ jsx("span", { className: "type-project", children: item.title }),
            /* @__PURE__ */ jsx("span", { className: "cv-indicator", "aria-hidden": "true" })
          ] }),
          /* @__PURE__ */ jsx("div", { id: id + "-" + index2, className: "cv-details", children: /* @__PURE__ */ jsx(EntryDetails, { item }) })
        ]
      },
      [item.title, item.date, index2].join("-")
    )) })
  ] });
}
function Bio() {
  const ready = useReady();
  const page = useRef(
    /** @type {HTMLElement | null} */
    null
  );
  useEffect(() => {
    const closed = /* @__PURE__ */ new Set();
    function prepare() {
      page.current?.querySelectorAll("details").forEach((entry) => {
        if (entry.open) return;
        closed.add(entry);
        entry.open = true;
      });
    }
    function restore() {
      closed.forEach((entry) => {
        entry.open = false;
      });
      closed.clear();
    }
    window.addEventListener("beforeprint", prepare);
    window.addEventListener("afterprint", restore);
    return () => {
      window.removeEventListener("beforeprint", prepare);
      window.removeEventListener("afterprint", restore);
      closed.clear();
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
      cvLink ? /* @__PURE__ */ jsx(Action, { primary: true, href: cvLink, download: CV_FILE, children: "Download CV (PDF)" }) : ready && /* @__PURE__ */ jsx(Action, { type: "button", primary: true, icon: Printer, onClick: () => window.print(), children: "Print or save CV" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "bio-grid", children: [
      skillCategories.length > 0 && /* @__PURE__ */ jsx("aside", { className: "bio-sidebar", "aria-label": "Skills and tools", children: /* @__PURE__ */ jsx(Entries, { items: skillCategories, id: "skills", title: "Skills & tools" }) }),
      /* @__PURE__ */ jsxs("div", { className: skillCategories.length ? "bio-history" : "bio-history wide", children: [
        /* @__PURE__ */ jsx(Entries, { items: experiences, id: "exp", title: "Experience" }),
        /* @__PURE__ */ jsx(Entries, { items: education, id: "edu", title: "Education & training" }),
        /* @__PURE__ */ jsx(Action, { to: "/contact/?intent=role", primary: true, children: "Discuss a role" })
      ] })
    ] })
  ] });
}
const fields = (
  /** @type {const} */
  [
    ["name", "Name", 150, "text", "name"],
    ["email", "Email", 254, "email", "email"],
    ["subject", "Subject", 180, "text", "off"],
    ["message", "Message", 5e3, "textarea", "off"]
  ]
);
const empty = { name: "", email: "", subject: "", message: "", website: "" };
function validate(input) {
  const errors = {};
  const values = {};
  for (const [key2, label, max] of fields) {
    const v = typeof input[key2] === "string" ? input[key2].trim() : "";
    values[key2] = v;
    if (!v) errors[key2] = "Please fill in this field.";
    else if (v.length > max) errors[key2] = label + " must be " + max + " characters or fewer.";
    else if (key2 !== "message" && /[\r\n]/.test(v)) errors[key2] = "Use a single line.";
    else if (key2 === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
      errors[key2] = "Enter a complete email address, including the domain.";
  }
  return { values, errors };
}
const draft = (v) => [v.subject, "", v.message, "", v.name, v.email].join("\n");
function chooseDelivery() {
  const keys = (
    /** @type {readonly string[] | null | undefined} */
    config.emailjs
  );
  if (Array.isArray(keys) && keys.length === 3) {
    const [service, template, publicKey] = keys;
    if (typeof service === "string" && service.trim() && typeof template === "string" && template.trim() && typeof publicKey === "string" && publicKey.trim()) {
      return { mode: "send", keys: [service.trim(), template.trim(), publicKey.trim()] };
    }
  }
  return contactEmail ? { mode: "mail", email: contactEmail } : { mode: "draft" };
}
const delivery = chooseDelivery();
const labels = { send: "Send message", mail: "Continue to email", draft: "Prepare draft" };
const explanations = {
  draft: "You can copy your draft here. Nothing is sent from this page.",
  mail: "You’ll review and send your message in your email app.",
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
  if (delivery.mode === "send" && !client) void loadClient().catch(() => {
  });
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
const names = new Set(Object.keys(empty));
function readForm(element, base2) {
  const data = new FormData(element);
  const input = { ...base2 };
  for (const name of names) {
    const value = data.get(name);
    if (typeof value === "string") input[name] = value;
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
    /** @type {Values} */
    empty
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
    else if (["draft", "success", "error"].includes(result.status)) statusRef.current?.focus();
  }, [result]);
  function edit(event) {
    const { name, value } = event.currentTarget;
    if (locked.current || !names.has(name)) return;
    if (name === "subject") setCustom(true);
    setForm((prev) => ({ ...prev, [name]: value }));
    setResult((prev) => {
      if (prev.status === "idle") return prev;
      if (prev.status !== "invalid") return { status: "idle" };
      if (!prev.errors[name]) return prev;
      const errors2 = { ...prev.errors };
      delete errors2[name];
      return Object.keys(errors2).length ? { status: "invalid", errors: errors2 } : { status: "idle" };
    });
  }
  async function submit(event) {
    event.preventDefault();
    if (!ready || locked.current) return;
    const input = readForm(event.currentTarget, values);
    if (input.website?.trim()) {
      setResult({ status: "error", copy: "" });
      return;
    }
    const current = ++revision.current;
    let body = "";
    try {
      const checked = validate(input);
      const { errors: errors2 } = checked;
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
      if (current === revision.current) locked.current = false;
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
    if (status === "copying") return;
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
  const messages = {
    idle: "",
    copying: "Copying…",
    copied: "Copied.",
    manual: "Use your device’s Copy command to copy the selected text."
  };
  const Icon = status === "copied" ? Check : Copy;
  return /* @__PURE__ */ jsxs("div", { className: "copy-control", children: [
    ready && /* @__PURE__ */ jsxs("button", { type: "button", className: "text-link", onClick: copy, disabled: status === "copying", children: [
      /* @__PURE__ */ jsx(Icon, { size: 17, "aria-hidden": true }),
      label
    ] }),
    /* @__PURE__ */ jsx("span", { className: "block text-sm", role: "status", "aria-atomic": "true", children: messages[status] })
  ] });
}
function DirectChannels() {
  const address = useRef(
    /** @type {HTMLAnchorElement | null} */
    null
  );
  if (!contactEmail && !socials.length) return null;
  return /* @__PURE__ */ jsxs("aside", { className: "contact-sidebar", "aria-labelledby": "direct-channels", children: [
    /* @__PURE__ */ jsx("h2", { className: "type-meta", id: "direct-channels", children: contactEmail ? "Email me directly" : "Elsewhere" }),
    contactEmail && /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("a", { ref: address, className: "text-link contact-address", href: "mailto:" + contactEmail, children: contactEmail }),
      /* @__PURE__ */ jsx(CopyButton, { text: contactEmail, label: "Copy email address", target: address })
    ] }),
    socials.length > 0 && /* @__PURE__ */ jsx("ul", { className: "contact-socials", role: "list", children: socials.map(({ name, href }) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(ExternalLink, { href, className: "contact-social", children: [
      name,
      " ",
      /* @__PURE__ */ jsx(ArrowUpRight, { size: 18, "aria-hidden": true })
    ] }) }, href)) })
  ] });
}
function ContactField({ field, index: index2, value, error, onChange }) {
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
    autoCapitalize: type === "email" ? "none" : void 0,
    spellCheck: type === "email" ? false : void 0,
    value,
    onChange,
    "aria-invalid": Boolean(error),
    "aria-describedby": described || void 0
  };
  return /* @__PURE__ */ jsxs("div", { className: index2 > 1 || multiline ? "form-field wide" : "form-field", children: [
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
function Contact() {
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
    /* @__PURE__ */ jsx(Heading, { title: "Let’s talk", label: "Contact", children: /* @__PURE__ */ jsx("p", { children: intent?.[2] || "Tell me about your project, who it’s for and when you’d like to start." }) }),
    /* @__PURE__ */ jsxs("div", { className: "contact-grid", children: [
      /* @__PURE__ */ jsx(DirectChannels, {}),
      /* @__PURE__ */ jsxs("section", { className: "contact-form-panel", "aria-labelledby": "form-heading", children: [
        /* @__PURE__ */ jsx("h2", { className: "sr-only", id: "form-heading", children: mode === "draft" ? "Prepare a brief" : "Write to me" }),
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
            "aria-labelledby": "form-heading",
            "aria-describedby": "form-info",
            children: [
              /* @__PURE__ */ jsxs("fieldset", { disabled: !ready || pending2, className: "form-grid", children: [
                /* @__PURE__ */ jsx("legend", { className: "sr-only", children: "Your contact details and message" }),
                fields.map((field, index2) => /* @__PURE__ */ jsx(
                  ContactField,
                  {
                    field,
                    index: index2,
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
                  "aria-disabled": !ready || pending2,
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
            "aria-atomic": "true",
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
              spellCheck: false,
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
function LegalSection({ index: index2, children }) {
  const [id, title] = sections[index2];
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
      /* @__PURE__ */ jsx(ArrowDown$1, { size: 16, "aria-hidden": true })
    ] }, id)) }),
    /* @__PURE__ */ jsxs(LegalSection, { index: 0, children: [
      /* @__PURE__ */ jsx("p", { children: "This portfolio uses no advertising or analytics cookies. It saves your theme choice and the “Reduce motion” setting in this browser when local storage is available. Turning “Reduce motion” off removes that preference. Your device’s motion setting still applies." }),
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
const hasLegalLink = navLinks.some(([to]) => to.replace(/\/+$/, "") === "/legal");
function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const [temporary, setTemporary] = useState(false);
  function apply(value) {
    document.documentElement.dataset.theme = value ? "dark" : "light";
    setDark(value);
  }
  useEffect(() => {
    const initial = document.documentElement.dataset.theme;
    try {
      const saved = localStorage.getItem(storageKey);
      apply(saved === "dark" || saved !== "light" && initial === "dark");
    } catch {
      apply(initial === "dark");
    }
    function sync2(event) {
      if (event.key !== storageKey && event.key !== null) return;
      if (event.newValue && event.newValue !== "light" && event.newValue !== "dark") return;
      apply(event.newValue === "dark");
      setTemporary(false);
    }
    window.addEventListener("storage", sync2);
    return () => window.removeEventListener("storage", sync2);
  }, []);
  function toggle() {
    const next = !dark;
    apply(next);
    try {
      localStorage.setItem(storageKey, next ? "dark" : "light");
      setTemporary(false);
    } catch {
      setTemporary(true);
    }
  }
  return /* @__PURE__ */ jsxs("div", { className: "theme-control", children: [
    /* @__PURE__ */ jsxs("button", { type: "button", className: "theme-toggle", "aria-pressed": dark, onClick: toggle, children: [
      "Dark theme ",
      /* @__PURE__ */ jsx("span", { "aria-hidden": true, children: dark ? "On" : "Off" })
    ] }),
    /* @__PURE__ */ jsx("p", { role: "status", children: temporary ? "Theme changed for this visit only." : "" })
  ] });
}
function Footer() {
  const reduce = useMotionPref();
  const off2 = useMotionOff();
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
        /* @__PURE__ */ jsxs("ul", { children: [
          navLinks.map(([to, label]) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(NavLink, { to, end: true, children: label }) }, to)),
          !hasLegalLink && /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(NavLink, { to: "/legal/", end: true, children: "Privacy & credits" }) })
        ] })
      ] }),
      socials.length > 0 && /* @__PURE__ */ jsxs("div", { className: "footer-social", children: [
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
        /* @__PURE__ */ jsxs("div", { className: "footer-preferences", children: [
          /* @__PURE__ */ jsx(ThemeToggle, {}),
          /* @__PURE__ */ jsxs(
            "button",
            {
              className: "motion-toggle",
              type: "button",
              "aria-pressed": off2,
              "aria-describedby": reduce && !off2 ? "system-motion" : void 0,
              onClick: () => setMotionOff(!off2),
              children: [
                "Reduce motion ",
                /* @__PURE__ */ jsx("span", { "aria-hidden": true, children: off2 ? "On" : reduce ? "System" : "Off" })
              ]
            }
          ),
          reduce && !off2 && /* @__PURE__ */ jsx("span", { className: "sr-only", id: "system-motion", children: "Motion is already reduced by your device settings." })
        ] }),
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
    /* @__PURE__ */ jsx(PortfolioMain, { children: /* @__PURE__ */ jsx(View, { page }) }),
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
  pages$1 as pages,
  prepareStaticPage,
  render,
  serializeHead
};
