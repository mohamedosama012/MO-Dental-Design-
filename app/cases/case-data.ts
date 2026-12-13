export interface CaseInfo {
  type: string;
  title: string;
  heroImage: string;
  images: { src: string; alt: string }[];
  nextSlug?: string;
  nextTitle?: string;
  hidden?: boolean;
  narrative?: {
    clinicalProblem?: string;
    diagnosticReasoning?: string;
    digitalSolution?: string;
  };
}

export const caseData: Record<string, CaseInfo> = {
  "single-unit-restoration": {
    type: "Crown & Bridge",
    title: "Single Unit Crown",
    heroImage: "/images/cases/single-unit-restoration/01-crown-design-cad-vs-final.webp",
    images: [
      { src: "/images/cases/single-unit-restoration/01-crown-design-cad-vs-final.webp", alt: "Crown design — CAD design and final milled crown, #46 lower first molar" },
      { src: "/images/cases/single-unit-restoration/02-embrasure-buccal-lingual.webp", alt: "Embrasure architecture — buccal and lingual embrasure, occlusal view" },
      { src: "/images/cases/single-unit-restoration/03-embrasure-occlusal-gingival.webp", alt: "Embrasure architecture — occlusal and gingival embrasure, proximal view" },
      { src: "/images/cases/single-unit-restoration/04-height-of-contour.webp", alt: "Height of contour — buccal and lingual, occlusal/middle/gingival thirds" },
      { src: "/images/cases/single-unit-restoration/05-three-plane-occlusal-verification.webp", alt: "Three-plane occlusal verification against the adjacent teeth" },
      { src: "/images/cases/single-unit-restoration/06-ridge-level-proximal-integration.webp", alt: "Ridge-level precision — seamless proximal integration" },
      { src: "/images/cases/single-unit-restoration/07-curve-of-spee.webp", alt: "Curve of Spee checked against the adjacent arch" },
    ],
    nextSlug: "full-denture-occlusal-midline-correction",
    nextTitle: "Full Denture — Occlusal Plane & Midline Correction",
    narrative: {
      diagnosticReasoning:
        "On a single crown, there is no adjacent restoration to hide behind — the contact area, embrasure form, and occlusal contacts are judged against the natural dentition on both sides. Contact location follows the same evidence-based placement as any fixed restoration: occlusal third of the crown, buccal to the central fossa. The gingival embrasure has to stay open to protect the papilla and avoid a plaque trap. The occlusal scheme is checked against the same three planes used on any restoration — sagittal, frontal, and horizontal — because a single crown that's high in one of those planes creates exactly the same interference and abutment stress a full bridge would.",
      digitalSolution:
        "On this lower first molar, that reasoning gets built in stages. The buccal and lingual embrasures are opened enough to let plaque clear and to shield the papilla, while the occlusal and gingival embrasures are shaped so the contact doesn't trap tissue underneath it. Height of contour is checked separately on the buccal and lingual surfaces against the occlusal, middle, and gingival thirds, so the crown doesn't overcontour and choke the gingiva. The margins are aligned tight to the adjacent teeth for a seamless proximal fit at the ridge. Before the design is finalized, the occlusion is verified across all three planes against the neighboring teeth, and the crown is checked against the arch's existing curve of Spee — so one tooth doesn't sit proud of a curve the rest of the arch already follows.",
    },
  },
  "full-denture-occlusal-midline-correction": {
    type: "Digital Denture",
    title: "Full Denture — Occlusal Plane & Midline Correction",
    heroImage: "/images/cases/full-denture-occlusal-midline-correction/01-clinical-photo-midline-canine.webp",
    images: [
      { src: "/images/cases/full-denture-occlusal-midline-correction/01-clinical-photo-midline-canine.webp", alt: "Clinical photo — incorrect midline and canine position, corrected and verified at try-in" },
      { src: "/images/cases/full-denture-occlusal-midline-correction/02-cad-canine-occlusal-plane.webp", alt: "Canine position and occlusal plane, before and after" },
      { src: "/images/cases/full-denture-occlusal-midline-correction/03-cad-midline-frontal.webp", alt: "Midline correction, frontal view" },
      { src: "/images/cases/full-denture-occlusal-midline-correction/04-cad-occlusion-closeup.webp", alt: "Occlusal contacts, before and after" },
      { src: "/images/cases/full-denture-occlusal-midline-correction/05-cad-occlusion-closeup-2.webp", alt: "Occlusal contacts, alternate view" },
      { src: "/images/cases/full-denture-occlusal-midline-correction/06-finished-denture-frontal.webp", alt: "Finished denture design, frontal view" },
      { src: "/images/cases/full-denture-occlusal-midline-correction/07-finished-denture-lateral.webp", alt: "Finished denture design, lateral view" },
      { src: "/images/cases/full-denture-occlusal-midline-correction/08-final-result-smile.webp", alt: "Final result — patient smile" },
    ],
    nextSlug: "posterior-palatal-seal",
    nextTitle: "The Posterior Palatal Seal",
    narrative: {
      clinicalProblem:
        "The initial denture design carried four related errors: the midline was not aligned to the patient's facial midline, the canine position did not follow facial reference landmarks, the occlusal plane ran off-level relative to the correct reference plane, and the occlusal contacts themselves were incorrect. Any one of these throws off both the esthetics of the smile and the function of the bite — together, they compound.",
      diagnosticReasoning:
        "Each correction was made against a facial landmark, not against the arch in isolation. The midline was re-referenced to the patient's facial midline rather than an arbitrary point on the ridge. Canine position was re-set using facial reference lines toward the alar region of the nose — the classic width guide for where the canines should actually sit. The occlusal plane was leveled against its correct anatomical reference instead of following the tilt inherited from the original setup. Once those three references were corrected, the occlusion itself was rebuilt to seat properly against them.",
      digitalSolution:
        "The corrected design was verified clinically at try-in — the patient photos in this case are the actual try-in stage, confirming the midline and canine position against the face directly rather than relying on the screen alone.",
    },
  },
  "posterior-palatal-seal": {
    type: "Full Upper Denture · Digital Denture Design",
    title: "The Posterior Palatal Seal",
    heroImage: "/images/cases/posterior-palatal-seal/02-post-dam-seal-depths.webp",
    images: [
      { src: "/images/cases/posterior-palatal-seal/02-post-dam-seal-depths.webp", alt: "Posterior palatal seal — graded depth zones, tissue-side view" },
      { src: "/images/cases/posterior-palatal-seal/01-post-dam-landmarks.webp", alt: "Landmarks of the post dam area — maxillary tuberosity, hamular notch, fovea palatinae" },
      { src: "/images/cases/posterior-palatal-seal/04-tissue-side-overview.webp", alt: "Tissue side of the full upper denture, post dam area" },
      { src: "/images/cases/posterior-palatal-seal/03-anterior-teeth-detail.webp", alt: "Anterior teeth detail" },
      { src: "/images/cases/posterior-palatal-seal/05-buccal-detail.webp", alt: "Buccal detail" },
    ],
    nextSlug: "maxillary-limiting-structures",
    nextTitle: "The Six Limiting Structures — Maxillary Arch",
    narrative: {
      clinicalProblem:
        "Most full upper dentures that loosen weeks after delivery were never properly sealed to begin with. Retention in a full upper isn't suction in the way patients imagine it — it's a border seal along the posterior edge of the denture, sitting on tissue that can compress just enough to hold. Get that seal wrong — skip it, flatten it into a uniform ridge, or place it off the vibrating line — and the denture grips without ever truly retaining. That's the difference between a denture that stays put through a meal and one that drops the moment the patient laughs.",
      diagnosticReasoning:
        "The seal is not one uniform depth — it follows the tissue. Along the midline the seal runs 2–3 mm deep, because the tissue there is firmer and tolerates less compression. Moving laterally into the paramedian zone, where the soft tissue is thickest and most compressible, the seal deepens to 4–6 mm — this is the zone doing most of the retentive work, pressing into tissue that gives just enough to create the border seal. Then, as the seal approaches the hamular notch and the tissue thins out over firmer, less compressible structures, it tapers back to 0.5–1 mm. Carry a deep seal all the way to the lateral termination and you either dig into tissue that can't tolerate it or lift the denture off — the taper is what lets the seal die out gracefully where the anatomy no longer supports depth.\n\nEvery one of these depths is a function of what the tissue underneath can actually do — not a decorative line drawn along the back of the plate.",
      digitalSolution:
        "The seal was designed onto the tissue side directly in Exocad, referenced to the vibrating line rather than an arbitrary posterior border, with the depth graded across its length — 2–3 mm at the midline, 4–6 mm through the paramedian zone, tapering to 0.5–1 mm at the lateral termination near the hamular notch. Designing the tissue side first, before the teeth, is the order that matters here: the surface the patient never sees is the one that decides whether the denture retains.",
    },
  },
  "maxillary-limiting-structures": {
    type: "Full Denture · Digital Denture Design",
    title: "The Six Limiting Structures — Maxillary Arch",
    heroImage: "/images/cases/maxillary-limiting-structures/06-posterior-palatal-seal.webp",
    images: [
      { src: "/images/cases/maxillary-limiting-structures/01-labial-frenum.webp", alt: "Labial frenum — the first boundary" },
      { src: "/images/cases/maxillary-limiting-structures/02-labial-vestibule.webp", alt: "Labial vestibule" },
      { src: "/images/cases/maxillary-limiting-structures/03-buccal-frenum.webp", alt: "Buccal frenum" },
      { src: "/images/cases/maxillary-limiting-structures/04-buccal-vestibule.webp", alt: "Buccal vestibule" },
      { src: "/images/cases/maxillary-limiting-structures/05-hamular-notch.webp", alt: "Hamular notch" },
      { src: "/images/cases/maxillary-limiting-structures/06-posterior-palatal-seal.webp", alt: "Posterior palatal seal — the engineered seal" },
    ],
    nextSlug: "mandibular-limiting-structures",
    nextTitle: "The Six Limiting Structures — Mandibular Arch",
    narrative: {
      clinicalProblem:
        "Most upper dentures that fail don't fail at the teeth or the bite — they fail at the border. Every denture has to live inside an outline drawn by six anatomical landmarks: the labial frenum, the labial vestibule, the buccal frenum, the buccal vestibule, the hamular notch, and the posterior palatal seal. Treat them as a checklist and you'll miss what actually matters — they're one continuous boundary made of six parts, and the denture either respects every one of them or it doesn't seal. Fall short of any one and you lose peripheral seal. Overextend past any one and the denture lifts the moment the patient talks, chews, or smiles. That margin between contact and overextension is usually under a millimeter.",
      diagnosticReasoning:
        "Each of the six does a different job, and each has to be read clinically, not assumed from the cast:\n\nLabial frenum — the first boundary the flange has to clear. Move with the lip, and if the flange doesn't relieve it properly, the denture dislodges on the smallest lip movement.\n\nLabial vestibule — the hidden depth of the sulcus. Its depth changes with lip and cheek tone, not just the cast's static shape.\n\nBuccal frenum — a moving border, more variable than the labial frenum, and one of the more commonly under-relieved areas in a rushed design.\n\nBuccal vestibule — the widest reach of the flange, and the area most affected by muscle attachment height and cheek movement during function.\n\nHamular notch — soft, displaceable tissue, not bone. Extend the denture correctly into it and you gain posterior seal; overextend and you cause chronic soreness.\n\nPosterior palatal seal — the one structure on this list that doesn't exist until it's designed. The soft palate gives you a region bordered by the anterior and posterior vibrating lines; what happens inside that region is a design decision, not something copied from a textbook. A properly designed posterior seal makes a measurable difference to retention compared to a denture base with no functional seal at all — this is not a minor refinement, it's one of the highest-leverage decisions in the entire design.\n\nReading the soft palate's classification — a flatter, more tolerant palate versus a steeply-vaulted one that punishes overextension — changes how generously each of these six borders can be built. A design that works on one palate shape can overextend badly on another.",
      digitalSolution:
        "Each of the six structures is traced from the cast and read clinically before the flange is finalized in Exocad — not applied as a fixed template regardless of the individual case's anatomy. The frena are relieved rather than simply avoided. Vestibule depth is set to the functional depth the muscle attachments actually allow, not the deepest point visible on a static cast. The hamular notch extension and the posterior palatal seal are both graded to the specific soft palate classification of the case, rather than using one seal design across every patient. Read this way, the six borders stop being a checklist and become a single connected decision that determines whether the finished denture holds.",
    },
  },
  "mandibular-limiting-structures": {
    type: "Full Lower Denture · Digital Denture Design",
    title: "The Six Limiting Structures — Mandibular Arch",
    heroImage: "/images/cases/mandibular-limiting-structures/01-retromolar-pad.webp",
    images: [
      { src: "/images/cases/mandibular-limiting-structures/01-retromolar-pad.webp", alt: "Retromolar pad — the posterior limit" },
      { src: "/images/cases/mandibular-limiting-structures/02-buccal-vestibule.webp", alt: "Buccal vestibule" },
      { src: "/images/cases/mandibular-limiting-structures/03-buccal-frenum.webp", alt: "Buccal frenum" },
      { src: "/images/cases/mandibular-limiting-structures/05-lingual-frenum.webp", alt: "Lingual frenum" },
      { src: "/images/cases/mandibular-limiting-structures/06-labial-vestibule.webp", alt: "Labial vestibule" },
      { src: "/images/cases/mandibular-limiting-structures/04-labial-frenum.webp", alt: "Labial frenum" },
      { src: "/images/cases/mandibular-limiting-structures/07.webp", alt: "Finished lower denture, lateral view — CAD design and final result" },
      { src: "/images/cases/mandibular-limiting-structures/08.webp", alt: "Finished lower denture — CAD design and final result" },
    ],
    nextSlug: "optical-illusions-anterior-design",
    nextTitle: "Optical Illusions in Anterior Design",
    narrative: {
      clinicalProblem:
        "A lower denture has no palate to hold it down — no vacuum, no central support. Everything that keeps it seated comes from the borders, and most lower dentures that rock, lift, or feel loose failed at one of six specific limits, not at the teeth or the bite. Every flange extended, every notch cut, every millimeter carried forward or stopped short — that is where a lower denture is won or lost.",
      diagnosticReasoning:
        "Each of the six limits does a distinct job, and each has to be read from the cast rather than applied as a fixed template:\n\nRetromolar pad — the most stable, non-resorbing reference point in the entire lower arch, distal to the last standing molar. Covering at least its anterior two-thirds anchors the posterior seal and the occlusal plane orientation; stop short of it and the denture leaks posteriorly and tips forward during chewing — a failure that gets blamed on \"poor adaptation\" when it's actually a border that was never engaged.\n\nBuccal vestibule — the longest continuous border on the lower denture, running from the buccal frenum back to the retromolar pad area. Every millimeter of correct extension here is peripheral seal and stability; under-extend out of caution and the flange sits short of the sulcus floor, and the denture feels loose no matter how well everything else is designed.\n\nBuccal frenum — a lateral fold that moves with every smile, chew, and word. Left unrelieved, the cheek itself unseats the denture during function. The fix is two shallow, well-placed notches — one deep notch in this spot destroys the seal on both sides of it.\n\nRetromylohyoid fossa — a triangular pocket distal to the mylohyoid ridge, and the single most powerful retention zone in the lower arch. Most designs shorten the flange here out of fear of tongue interference — the actual result of that caution is a denture that lifts the moment the patient swallows. Filling this pocket correctly is what converts a floating denture into a stable one.\n\nLingual frenum — a midline fold on the floor of the mouth that contracts with every tongue movement and swallow. Miss the relief and the patient feels the denture lift the moment they speak; over-relieve it and you open a leak point at the most retention-critical part of the lingual border. A narrow, precisely placed V-shaped relief is the balance point.\n\nLabial vestibule — the anterior space that does three jobs at once: lip support, esthetics, and the peripheral seal holding the denture forward. Under-extending it to \"play safe\" collapses the lip and breaks the seal; over-thickening it pushes the lip out and ruins the esthetics — it has to fill the vestibule completely without restricting movement.\n\nNone of these six is optional, and none of them is read correctly from a static cast alone — each one moves with function, and the design has to account for that movement, not just the anatomy at rest.",
      digitalSolution:
        "Each of the six limits is traced from the cast and extended in Exocad according to what that specific patient's soft tissue actually allows — the retromolar pad coverage, the buccal and lingual flange depths, and both frenum reliefs are set individually rather than copied from a default template. Read this way, the six borders stop being anatomy on a cast and become the actual design decisions that determine whether the finished lower denture holds through a full range of function — talking, chewing, and swallowing — not just at rest.",
    },
  },
  "optical-illusions-anterior-design": {
    type: "Smile Design · Anterior Esthetics",
    title: "Optical Illusions in Anterior Design",
    heroImage: "/images/cases/optical-illusions-anterior-design/01-intro-same-width-same-length.webp",
    images: [
      { src: "/images/cases/optical-illusions-anterior-design/01-intro-same-width-same-length.webp", alt: "Same width, same length — different tooth" },
      { src: "/images/cases/optical-illusions-anterior-design/02-line-angles.webp", alt: "Line angles — wide vs narrow" },
      { src: "/images/cases/optical-illusions-anterior-design/05-facial-contour-width.webp", alt: "Facial contour — flat widening vs convex narrowing" },
      { src: "/images/cases/optical-illusions-anterior-design/04-facial-contour-length.webp", alt: "Facial contour — flat looks taller vs convex looks shorter" },
      { src: "/images/cases/optical-illusions-anterior-design/07-surface-texture-direction.webp", alt: "Surface texture direction — horizontal widening vs vertical lengthening" },
      { src: "/images/cases/optical-illusions-anterior-design/03-incisal-embrasures.webp", alt: "Incisal embrasures — narrow vs wide" },
      { src: "/images/cases/optical-illusions-anterior-design/06-light-reflection.webp", alt: "Light reflection — concave looks wider vs convex looks slimmer" },
    ],
    nextSlug: "three-unit-posterior-bridge",
    nextTitle: "3-Unit Posterior Bridge — Embrasure & Occlusal System Design",
    narrative: {
      clinicalProblem:
        "Two teeth can share the exact same width and length and still read as completely different teeth — one youthful, one aged; one wide, one narrow. The difference isn't in the measurements. It's in how the eye reads the surface. Most CAD designs I see stop at getting the dimensions right and never touch this layer at all — which is exactly the gap between a case that's technically finished and one that makes someone stop and look twice.",
      diagnosticReasoning:
        "The eye doesn't measure a tooth, it reads a handful of visual cues, and each one can be shaped deliberately:\n\nLine angles — the reflective zone between the mesiofacial line angles is the single most influential area in how wide a tooth reads. Widen that zone and the tooth looks broader without changing a single dimension; narrow it and the same outline reads slimmer.\n\nFacial contour (width) — a convex labial surface makes a tooth look wider, a concave surface makes it look slimmer, because of how each surface returns light to the eye.\n\nFacial contour (length) — the same convex-versus-flat relationship changes perceived length as much as width, which is why contour has to be judged as a whole shape, not a single measurement in isolation.\n\nSurface texture direction — horizontal texture (the perikymata running across the tooth) reads as widening; vertical texture (developmental depressions running down the tooth) reads as lengthening. The direction of a texture is a design choice with a measurable perceptual effect.\n\nIncisal embrasures — open, progressively larger embrasures from central to canine read as youthful; flat, closed embrasures read as aged. This is one of the fastest ways a design can add or subtract twenty perceived years from a smile without touching tooth length at all.\n\nLight reflection — a flatter surface returns light directly back to the observer's eye, which reinforces the \"wider\" perception; a curved surface scatters that same light away from the eye, reinforcing \"slimmer.\" Convexity and texture aren't just shape decisions, they're decisions about where light goes.\n\nNone of these six work in isolation — a design either uses them together deliberately, or ignores all of them and leaves the result to chance.",
      digitalSolution:
        "Each of these six is treated as a design lever inside Exocad, not an afterthought applied once the base anatomy is set: line angle placement is chosen to widen or narrow the reflective zone as the case calls for, facial contour is sculpted for the specific width and length the smile needs, texture direction is applied intentionally rather than symmetrically by default, and incisal embrasures are graded progressively from central to canine to read as natural rather than uniform. The result is a design where every surface is doing a specific job for how the eye perceives it — not just how it measures on a ruler.",
    },
  },
  "three-unit-posterior-bridge": {
    type: "Fixed Bridge · Teeth #5, #6, #7 · Crown & Bridge",
    title: "3-Unit Posterior Bridge — Embrasure & Occlusal System Design",
    heroImage: "/images/cases/three-unit-posterior-bridge/01-bridge-design-cad-vs-final.webp",
    images: [
      { src: "/images/cases/three-unit-posterior-bridge/01-bridge-design-cad-vs-final.webp", alt: "Bridge design — CAD design and final milled bridge, occlusal view" },
      { src: "/images/cases/three-unit-posterior-bridge/02-embrasure-buccal-lingual.webp", alt: "Embrasure architecture — buccal and lingual embrasure, where the bridge meets the gingiva" },
      { src: "/images/cases/three-unit-posterior-bridge/03-embrasure-occlusal-gingival.webp", alt: "Embrasure architecture — occlusal and gingival embrasure across the span" },
      { src: "/images/cases/three-unit-posterior-bridge/04-curve-of-spee.webp", alt: "Curve of Spee verified across the bridge span" },
      { src: "/images/cases/three-unit-posterior-bridge/05-curve-of-wilson.webp", alt: "Curve of Wilson verified across the bridge span" },
      { src: "/images/cases/three-unit-posterior-bridge/06-three-plane-occlusal-verification.webp", alt: "Three-plane occlusal verification across all three units" },
      { src: "/images/cases/three-unit-posterior-bridge/07-marginal-ridge-alignment.webp", alt: "Marginal ridge alignment at the interproximal contacts" },
      { src: "/images/cases/three-unit-posterior-bridge/08-bridge-design-frontal.webp", alt: "Bridge design — CAD design and final result, frontal view" },
      { src: "/images/cases/three-unit-posterior-bridge/09-bridge-design-fitted-on-model.webp", alt: "Bridge design — CAD design and final result, fitted on model" },
    ],
    nextSlug: "immediate-denture",
    nextTitle: "Immediate Denture",
    narrative: {
      clinicalProblem:
        "A posterior bridge isn't one restoration, it's a small system — and every part of that system has a job. On this case, the design had to get four things right at once: the embrasure form around each contact, the contact area location itself, the curve of Spee running through the span, and the curve of Wilson across it. Miss any one of them and the bridge either traps plaque, transmits force in the wrong direction, or creates an interference the patient will feel the first time they move their jaw.",
      diagnosticReasoning:
        "The embrasures had to stay open at the gingival aspect — close that space and you've built a plaque trap the patient can never fully clean, which is exactly how proximal bone loss starts around a \"perfect-looking\" bridge. The contact area itself needed to sit in the occlusal third of the crown and buccal to the central fossa, so that occlusal forces run down the long axis of the abutment teeth instead of tipping them.\n\nAcross the span, the curve of Spee had to stay intact so the patient gets full posterior disocclusion on protrusion — flatten that curve and you create posterior interference the moment the jaw moves forward, which shows up later as occlusal trauma or TMJ symptoms, not as an immediate complaint. The curve of Wilson needed the same attention mediolaterally, so lateral excursions clear the posterior teeth instead of loading the non-working side.\n\nEvery one of these was checked against three planes before calling the design finished: sagittal (the curve of Spee and protrusive contacts), frontal (the curve of Wilson and lateral contacts), and horizontal (contact location and embrasure form in intercuspal position).",
      digitalSolution:
        "Each of the four checks above was built into the design directly in Exocad rather than corrected after the fact. The embrasure form was shaped and verified from the buccal, lingual, and occlusal views before the contact points were finalized — the gingival third stayed open at every unit. Contact location was set and checked against the occlusal third / buccal-to-fossa rule on both mesial and distal contacts of the span. The curve of Spee and curve of Wilson were verified against the static articulator setup so the span sits correctly on both the anteroposterior and mediolateral curves — not just at maximum intercuspation, but through protrusive and lateral movement. The design was then checked one more time across the three planes — sagittal, frontal, horizontal — before export, the same verification pass used on every case regardless of span length.",
    },
  },
  "immediate-denture": {
    type: "Digital Denture",
    title: "Immediate Denture",
    heroImage: "/images/cases/immediate/immediate_1.webp",
    images: [
      { src: "/images/cases/immediate/immediate_1.webp", alt: "Immediate denture — initial" },
      { src: "/images/cases/immediate/immediate_2.webp", alt: "Immediate denture — design" },
      { src: "/images/cases/immediate/immediate_3.webp", alt: "Immediate denture — setup" },
      { src: "/images/cases/immediate/immediate_4.webp", alt: "Immediate denture — final" },
    ],
    nextSlug: "smile-design-case",
    nextTitle: "Anterior Smile Redesign — Case 1",
  },
  "smile-design-case": {
    type: "Smile Design",
    title: "Anterior Smile Redesign — Case 1",
    heroImage: "/images/cases/smile/smile_1_1.webp",
    images: [
      { src: "/images/cases/smile/smile_1_1.webp", alt: "Smile design — photo analysis" },
      { src: "/images/cases/smile/smile_1_2.webp", alt: "Smile design — digital mockup" },
      { src: "/images/cases/smile/smile_1_3.webp", alt: "Smile design — tooth proportions" },
      { src: "/images/cases/smile/smile_1_4.webp", alt: "Smile design — gingival contour" },
      { src: "/images/cases/smile/smile_1_5.webp", alt: "Smile design — final render" },
    ],
    nextSlug: "smile-design-2",
    nextTitle: "Anterior Smile Redesign — Case 2",
  },
  "smile-design-2": {
    type: "Smile Design",
    title: "Anterior Smile Redesign — Case 2",
    heroImage: "/images/cases/smile/smile_2_1.webp",
    images: [
      { src: "/images/cases/smile/smile_2_1.webp", alt: "Smile design 2 — analysis" },
      { src: "/images/cases/smile/smile_2_2.webp", alt: "Smile design 2 — mockup" },
      { src: "/images/cases/smile/smile_2_3.webp", alt: "Smile design 2 — design" },
      { src: "/images/cases/smile/smile_2_4.webp", alt: "Smile design 2 — overlay" },
      { src: "/images/cases/smile/smile_2_5.webp", alt: "Smile design 2 — final" },
    ],
    nextSlug: "full-arch-case-2",
    nextTitle: "Full-Arch Implant Restoration — Case 2",
  },
  "full-arch-case": {
    hidden: true,
    type: "Full-Arch",
    title: "Full-Arch Implant Restoration",
    heroImage: "/images/cases/implant/allon6_1.webp",
    images: [
      { src: "/images/cases/implant/allon6_1.webp", alt: "Full-arch — implant positions" },
      { src: "/images/cases/implant/allon6_2.webp", alt: "Full-arch — prosthetic design" },
      { src: "/images/cases/implant/allon6_3.webp", alt: "Full-arch — occlusal view" },
      { src: "/images/cases/implant/allon6_4.webp", alt: "Full-arch — final design" },
    ],
    nextSlug: "full-arch-lower",
    nextTitle: "Full-Arch Lower — Implant-Supported",
  },
  "full-arch-lower": {
    type: "Full-Arch",
    title: "Full-Arch Lower — Implant-Supported",
    heroImage: "/images/cases/implant/allonx_lower_3.webp",
    images: [
      { src: "/images/cases/implant/allonx_lower_3.webp", alt: "Lower arch — setup" },
      { src: "/images/cases/implant/allonx_lower_1.webp", alt: "Lower arch — scan" },
      { src: "/images/cases/implant/allonx_lower_2.webp", alt: "Lower arch — design" },
    ],
    nextSlug: "full-arch-case-2",
    nextTitle: "Full-Arch Implant Restoration — Case 2",
  },
  "full-arch-case-2": {
    type: "Full-Arch",
    title: "Full-Arch Implant Restoration — Case 2",
    heroImage: "/images/cases/implant/fullarch_c2_1.webp",
    images: [
      { src: "/images/cases/implant/fullarch_c2_1.webp", alt: "Full-arch implant case 2 — view 1" },
      { src: "/images/cases/implant/fullarch_c2_2.webp", alt: "Full-arch implant case 2 — view 2" },
      { src: "/images/cases/implant/fullarch_c2_3.webp", alt: "Full-arch implant case 2 — view 3" },
      { src: "/images/cases/implant/fullarch_c2_4.webp", alt: "Full-arch implant case 2 — view 4" },
      { src: "/images/cases/implant/fullarch_c2_5.webp", alt: "Full-arch implant case 2 — view 5" },
    ],
    nextSlug: "full-arch-case-3",
    nextTitle: "Full-Arch Implant Restoration — Case 3",
  },
  "full-arch-case-3": {
    type: "Full-Arch",
    title: "Full-Arch Implant Restoration — Case 3",
    heroImage: "/images/cases/implant/fullarch_c3_1.webp",
    images: [
      { src: "/images/cases/implant/fullarch_c3_1.webp", alt: "Full-arch implant case 3 — view 1" },
      { src: "/images/cases/implant/fullarch_c3_2.webp", alt: "Full-arch implant case 3 — view 2" },
      { src: "/images/cases/implant/fullarch_c3_3.webp", alt: "Full-arch implant case 3 — view 3" },
    ],
    nextSlug: "full-arch-case-4",
    nextTitle: "Full-Arch Implant Restoration — Case 4",
  },
  "full-arch-case-4": {
    type: "Full-Arch",
    title: "Full-Arch Implant Restoration — Case 4",
    heroImage: "/images/cases/implant/fullarch_c4_2.webp",
    images: [
      { src: "/images/cases/implant/fullarch_c4_2.webp", alt: "Full-arch implant case 4 — view 2" },
      { src: "/images/cases/implant/fullarch_c4_1.webp", alt: "Full-arch implant case 4 — view 1" },
      { src: "/images/cases/implant/fullarch_c4_3.webp", alt: "Full-arch implant case 4 — view 3" },
      { src: "/images/cases/implant/fullarch_c4_4.webp", alt: "Full-arch implant case 4 — view 4" },
    ],
    nextSlug: "full-mouth-rehab",
    nextTitle: "Full Mouth Rehabilitation",
  },
  "full-mouth-rehab": {
    type: "Full-Arch",
    title: "Full Mouth Rehabilitation",
    heroImage: "/images/cases/implant/fullmouth_3.webp",
    images: [
      { src: "/images/cases/implant/fullmouth_3.webp", alt: "Full mouth — upper" },
      { src: "/images/cases/implant/fullmouth_1.webp", alt: "Full mouth — initial" },
      { src: "/images/cases/implant/fullmouth_2.webp", alt: "Full mouth — design" },
      { src: "/images/cases/implant/fullmouth_4.webp", alt: "Full mouth — final" },
    ],
    nextSlug: "crown-bridge",
    nextTitle: "Crown & Bridge",
  },
  "crown-bridge": {
    type: "Crown & Bridge",
    title: "Crown & Bridge",
    heroImage: "/images/cases/crown/crown_1.webp",
    images: [
      { src: "/images/cases/crown/crown_1.webp", alt: "Crown — preparation" },
      { src: "/images/cases/crown/crown_2.webp", alt: "Crown — design" },
      { src: "/images/cases/crown/crown_3.webp", alt: "Crown — anatomy" },
      { src: "/images/cases/crown/crown_4.webp", alt: "Crown — final" },
      { src: "/images/cases/crown/bridge_1.webp", alt: "Bridge — overview" },
      { src: "/images/cases/crown/bridge_2.webp", alt: "Bridge — pontic design" },
      { src: "/images/cases/crown/bridge_3.webp", alt: "Bridge — connectors" },
      { src: "/images/cases/crown/bridge_4.webp", alt: "Bridge — occlusal" },
      { src: "/images/cases/crown/bridge_5.webp", alt: "Bridge — final" },
    ],
    nextSlug: "full-mouth-crown",
    nextTitle: "Full Mouth Crown Reconstruction",
  },
  "full-mouth-crown": {
    type: "Crown & Bridge",
    title: "Full Mouth Crown Reconstruction",
    heroImage: "/images/cases/crown/fullmouth_crown_1.webp",
    images: [
      { src: "/images/cases/crown/fullmouth_crown_1.webp", alt: "Full mouth crown — scan" },
      { src: "/images/cases/crown/fullmouth_crown_2.webp", alt: "Full mouth crown — design" },
      { src: "/images/cases/crown/fullmouth_crown_3.webp", alt: "Full mouth crown — anatomy" },
      { src: "/images/cases/crown/fullmouth_crown_4.webp", alt: "Full mouth crown — final" },
    ],
    nextSlug: "partial-denture",
    nextTitle: "Partial Denture Framework",
  },
  "partial-denture": {
    type: "Partial Denture",
    title: "Partial Denture Framework",
    heroImage: "/images/cases/partial/partial_1.webp",
    images: [
      { src: "/images/cases/partial/partial_1.webp", alt: "Partial denture — survey" },
      { src: "/images/cases/partial/partial_2.webp", alt: "Partial denture — framework" },
      { src: "/images/cases/partial/partial_3.webp", alt: "Partial denture — setup" },
      { src: "/images/cases/partial/partial_4.webp", alt: "Partial denture — clasps" },
      { src: "/images/cases/partial/partial_5.webp", alt: "Partial denture — final" },
    ],
    nextSlug: "single-unit",
    nextTitle: "Single Denture",
  },
  "single-unit": {
    type: "Single Denture",
    title: "Single Denture",
    heroImage: "/images/cases/single/single_1.webp",
    images: [
      { src: "/images/cases/single/single_1.webp", alt: "Single unit — preparation" },
      { src: "/images/cases/single/single_2.webp", alt: "Single unit — design" },
      { src: "/images/cases/single/single_3.webp", alt: "Single unit — anatomy" },
      { src: "/images/cases/single/single_4.webp", alt: "Single unit — final" },
    ],
    nextSlug: "custom-tray",
    nextTitle: "Custom Tray & Try-in",
  },
  "custom-tray": {
    type: "Digital Denture",
    title: "Custom Tray & Try-in",
    heroImage: "/images/cases/denture/tray_1.webp",
    images: [
      { src: "/images/cases/denture/tray_1.webp", alt: "Custom tray — design" },
      { src: "/images/cases/denture/tray_2.webp", alt: "Custom tray — borders" },
      { src: "/images/cases/denture/tray_3.webp", alt: "Custom tray — handle" },
      { src: "/images/cases/denture/tray_4.webp", alt: "Custom tray — final" },
    ],
    nextSlug: "bite-splint",
    nextTitle: "Bite Splint (Night Guard)",
  },
  "bite-splint": {
    type: "Bite Splint",
    title: "Bite Splint (Night Guard)",
    heroImage: "/images/cases/splint/splint_2.webp",
    images: [
      { src: "/images/cases/splint/splint_2.webp", alt: "Bite splint — fit on model" },
      { src: "/images/cases/splint/splint_1.webp", alt: "Bite splint — digital design" },
      { src: "/images/cases/splint/splint_3.webp", alt: "Bite splint — occlusal contacts" },
      { src: "/images/cases/splint/splint_4.webp", alt: "Bite splint — seated on model" },
    ],
    nextSlug: "single-unit-restoration",
    nextTitle: "Single Unit Crown",
  },
};

export const caseSlugs = Object.keys(caseData).filter((slug) => !caseData[slug].hidden);
