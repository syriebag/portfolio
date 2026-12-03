# Symarie Bagalso — UX/UI portfolio (revised)

## Open the site
Extract the ZIP, then open the `ART352-Portfolio` folder in VS Code. Use Live Server on `index.html` for the best experience, or open that file directly in a browser. No npm install or build step is needed.

## Changes in this revision
- Restored the original homepage introduction, pink decorative circles, circular portrait, and animated role titles: Interaction Designer, UX/UI Designer, Graphic Designer. The animation uses local JavaScript and honors reduced-motion settings.
- Restored the four original CSS brand variables: `--bg-color: #fcfcfc`, `--second-bg-color: #fff4f4`, `--text-color: #4d4d4d`, `--main-color: rgba(250, 154, 154, 0.836)`. The darker pink text accent improves readability; project-specific colors remain on the case study visuals.
- LinkedIn and Gmail icons are present on the homepage, About Me, Contact and every footer. The contact form opens a prefilled Gmail compose window; it does not send email automatically. An email client link is also provided.
- Added the supplied résumé PDF unchanged. The homepage Download CV and About Me résumé actions point to the local file. Review the résumé's personal contact details (including phone number) before publishing publicly.
- Polari credits Symarie as Lead Designer. The Figma prototype is embedded on the page immediately, with no external navigation button. Team research and testing remain attributed to the team.
- Involve includes its original high- and low-fidelity designs directly in embedded Figma viewers and local images. The source links were design files, not verified interactive prototype URLs. To replace the embeds with true interactive prototype links, copy the relevant Figma prototype share URL and use Figma's embed URL in the iframe `src` in `html/involve.html`.
- Kamsa includes the original grayscale wireflow, styled screens, eight individual screen crops and an embedded 3:19 video walkthrough. The MOV was transcoded to H.264/AAC MP4 with fast start for browser compatibility. Kamsa is a recorded prototype rather than a live interactive embed.
- All three detailed case studies and original research artifacts from the previous version are retained. No launch or testing metrics have been invented.

## Files to edit
- `index.html`: home hero, case study cards, CV download.
- `html/projects.html`: case study gallery.
- `html/polari.html`, `html/involve.html`, `html/kamsa.html`: case study content, research visuals, and inline prototype sections.
- `html/aboutMe.html`, `html/contact.html`: bio, résumé and contact.
- `styles.css`: shared layout, original brand variables, responsive design, case-study visual styling.
- `script.js`: typing animation, mobile menu, active case-study links, image dialog, contact composer, back-to-top.
- `images/cases/`: original project graphics and the new Kamsa screen gallery.
- `media/`: résumé PDF and local Kamsa MP4.

## Publishing checks
Set Polari and Involve Figma access to anyone with the link can view, where appropriate. Figma embeds require internet and sharing permissions; external access was not verified. The Involve local screenshots remain available offline. The Kamsa video and all local images are included and do not require Figma. Google Fonts requires internet, with Arial/sans-serif fallback. Check that third-party images and team project materials can be shared publicly. Raw Polari interview notes and recordings are intentionally not included. Confirm résumé privacy and review the video before publication.

## Validation
Local HTML links, anchors, assets and video references were checked. `node --check script.js` passed. Chromium direct local navigation was blocked by the environment; an offline HTML/CSS/JS render (with local images inlined and external resources disabled) passed layout-overflow checks for all seven pages at 1440px and 390px. The homepage role animation and mobile menu were exercised. The MP4 was checked with ffprobe (H.264/AAC, 199.28 seconds). Live Figma, network font loading, Gmail and LinkedIn destinations, and full browser playback were not verified in the environment.
