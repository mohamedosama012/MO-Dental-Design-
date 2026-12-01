# Case drafts — 12 missing write-ups

Status: drafts only. None of this is live — each case keeps its current (narrative-free) page until you approve its text below, at which point I'll add it to `app/cases/case-data.ts` with `published: true`.

Ground rules followed: every sentence below is either (a) visible directly in that case's own images, or (b) a restatement of method already described in one of the 7 existing write-ups (embrasure form, contact point rules, curve of Spee/Wilson, facial reference landmarks, border seal logic). No measurement, implant system, material, or patient detail has been invented — those are marked `[TODO: Dr. Mohamed to confirm]` and must be filled in or the line removed before publishing.

---

## 1. Immediate Denture (`immediate-denture`) — Featured

**Clinical Problem**
The patient needed a denture ready to seat immediately after extraction, before the ridge has started to remodel. An immediate denture has to be designed against a arch that won't look like this again — the moment the natural teeth come out, the tissue underneath starts changing shape.

**Diagnostic Reasoning**
Because there's no healed ridge to reference, the setup is built from the position of the teeth being replaced and the patient's existing occlusion, captured before extraction. [TODO: Dr. Mohamed to confirm — pre-extraction scan protocol used, tooth numbers involved]. The base has to anticipate the resorption that follows extraction, not just fit the ridge as scanned on day one.

**Digital Solution**
The design carries the setup and base contours through from initial scan to final appliance in exocad, matching the images on this case (initial scan, design, setup, and final). [TODO: Dr. Mohamed to confirm — specific relief or extraction-socket accommodation built into this case].

**Result**
[TODO: Dr. Mohamed to confirm outcome / fit at delivery]

**Software & modules used:** exocad DentalCAD [TODO: confirm specific denture module]
**Turnaround:** 24 hours [TODO: confirm if this case followed the standard two-stage denture delivery]

---

## 2. Anterior Smile Redesign — Case 1 (`smile-design-case`) — Featured

**Clinical Problem**
The case moved through photo analysis, digital mock-up, tooth proportion study, gingival contour, and final render — the five stages shown in this case's gallery — for an anterior smile redesign. [TODO: Dr. Mohamed to confirm the specific esthetic concern that started the case, e.g. proportion, shade, gingival levels].

**Diagnostic Reasoning**
Photo analysis comes first because smile design is judged against the face, not the arch in isolation — the same principle behind the facial-reference approach used on the full-denture midline case on this site. Tooth proportions and gingival contour are planned from that photo analysis before any digital mock-up is built, so the mock-up is answering a specific esthetic question rather than defaulting to a generic tooth library shape.

**Digital Solution**
The mock-up is built and refined in exocad against the photo analysis, then the gingival contour is adjusted to frame the new tooth proportions before the final render is produced. [TODO: Dr. Mohamed to confirm the specific proportion system or guide used, if any, e.g. golden proportion, RED proportion].

**Result**
[TODO: Dr. Mohamed to confirm patient/case outcome]

**Software & modules used:** exocad DentalCAD, Smile Design module [TODO: confirm]
**Turnaround:** 24 hours

---

## 3. Full-Arch Implant Restoration (`full-arch-case`) — Featured

**Clinical Problem**
A full-arch implant-supported restoration needed a prosthetic design that reads correctly from implant position through to the occlusal surface — the gallery shows implant positions, prosthetic design, an occlusal view, and the final design. [TODO: Dr. Mohamed to confirm arch (upper/lower), number of implants, and implant system].

**Diagnostic Reasoning**
On a full-arch case the prosthetic design has to be planned around where the implants actually sit, not around where teeth would ideally go — the implant positions set the limits the prosthetic has to work within. The occlusal scheme then has to be verified the same way it would be on any other restoration: checked from the occlusal view before the design is called final, so forces land where the implants can carry them rather than where a default tooth library places a cusp.

**Digital Solution**
The restoration was designed around the confirmed implant positions in exocad, with the occlusal view used to verify the final scheme before export. [TODO: Dr. Mohamed to confirm abutment type, screw- vs cement-retained, and material].

**Result**
[TODO: Dr. Mohamed to confirm outcome]

**Software & modules used:** exocad DentalCAD, implant library [TODO: confirm which]
**Turnaround:** 24 hours

---

## 4. Bite Splint / Night Guard (`bite-splint`) — Featured

**Clinical Problem**
The patient needed a bite splint designed to distribute occlusal contacts evenly across the appliance rather than concentrating force on a few teeth — the gallery shows the digital design, the fit on model, the occlusal contacts, and the splint seated on the model.

**Diagnostic Reasoning**
A splint that contacts unevenly just redirects the same forces it's meant to disperse, onto fewer teeth, at the same or higher load. So the occlusal contact pattern across the appliance is checked directly against the opposing arch before the design is finalized, the same way occlusion is verified on any restoration on this site — not assumed from the scan alone.

**Digital Solution**
The splint was designed in exocad with the occlusal contacts mapped and adjusted for even distribution, then verified seated on the model before the design was finalized. [TODO: Dr. Mohamed to confirm splint type — stabilization/Michigan-style vs other, and material].

**Result**
[TODO: Dr. Mohamed to confirm outcome / adjustment notes]

**Software & modules used:** exocad DentalCAD [TODO: confirm specific module]
**Turnaround:** 24 hours

---

## 5. Full Mouth Rehabilitation (`full-mouth-rehab`)

**Clinical Problem**
A full mouth rehabilitation case, carried from an initial scan through design, an upper-arch stage, to a final result — meaning the occlusal scheme had to be planned across the whole mouth at once rather than tooth by tooth. [TODO: Dr. Mohamed to confirm the clinical reason the full mouth needed rehabilitation — wear, collapsed vertical dimension, or other].

**Diagnostic Reasoning**
Across a full rehabilitation, every unit has to agree with every other unit in the same three planes used to check a single crown or a three-unit bridge elsewhere on this site — sagittal, frontal, and horizontal — because there's no untouched tooth left to use as a reference. [TODO: Dr. Mohamed to confirm if vertical dimension was changed, and by how much].

**Digital Solution**
The full arch (or arches) were designed as one connected occlusal system in exocad, verified stage by stage from the initial scan through to the finished design shown in this case. [TODO: Dr. Mohamed to confirm sequencing — provisional phase, if any, before the final design shown].

**Result**
[TODO: Dr. Mohamed to confirm outcome]

**Software & modules used:** exocad DentalCAD [TODO: confirm which modules — e.g. Model Creator, full mouth rehabilitation workflow]
**Turnaround:** 24 hours [TODO: confirm — full rehab cases may run longer]

---

## 6. Crown & Bridge (`crown-bridge`)

**Clinical Problem**
This case combines single crown preparation work with a separate bridge span, shown across the preparation, design, anatomy, and final stages for the crown, and the overview, pontic design, connectors, and occlusal stages for the bridge. [TODO: Dr. Mohamed to confirm tooth numbers and span length for the bridge].

**Diagnostic Reasoning**
The crown follows the same contact-location and embrasure rules described on the single-unit crown case on this site — occlusal third, buccal to the central fossa, open gingival embrasures. The bridge adds pontic design and connector dimensioning on top of that: the pontic has to seat against the ridge without creating a cleaning trap, and the connectors have to be sized to survive occlusal load without over-bulking the embrasure space.

**Digital Solution**
Both units were designed in exocad with contact points and embrasure form checked individually, then the bridge's connectors and pontic were verified against the ridge and the occlusal scheme before export. [TODO: Dr. Mohamed to confirm pontic design type — ovate, ridge-lap, or other].

**Result**
[TODO: Dr. Mohamed to confirm outcome]

**Software & modules used:** exocad DentalCAD
**Turnaround:** 24 hours

---

## 7. Full Mouth Crown Reconstruction (`full-mouth-crown`)

**Clinical Problem**
A full mouth reconstruction built entirely from crowns rather than a mix of restoration types, carried from scan through design, anatomy, and final stages. [TODO: Dr. Mohamed to confirm the clinical reason for a full-mouth crown approach — generalized wear, multiple failing restorations, or other].

**Diagnostic Reasoning**
With every tooth being restored at once, the occlusal scheme has to be built from a plan rather than copied from whatever the patient's existing (likely worn or uneven) occlusion looked like — the same reasoning behind leveling the occlusal plane on the full-denture midline case on this site, applied here across a full fixed reconstruction. [TODO: Dr. Mohamed to confirm if an articulator protocol or digital bite registration specifically guided the plane].

**Digital Solution**
Each unit's anatomy was designed individually in exocad, then checked against the shared occlusal plane and the adjacent units before the case was finalized. [TODO: Dr. Mohamed to confirm material and whether the case was staged (provisionals first) or designed to final in one pass].

**Result**
[TODO: Dr. Mohamed to confirm outcome]

**Software & modules used:** exocad DentalCAD
**Turnaround:** 24 hours [TODO: confirm — full-mouth fixed cases may run longer]

---

## 8. Partial Denture Framework (`partial-denture`)

**Clinical Problem**
A removable partial denture framework needed to be designed around the patient's remaining natural teeth — the gallery shows the survey, framework, setup, clasps, and final stages, meaning the design had to accommodate existing dentition rather than an edentulous arch.

**Diagnostic Reasoning**
A partial framework lives or dies on the survey line: clasps placed without respecting the path of insertion either fail to retain or bind against the abutment teeth on removal. [TODO: Dr. Mohamed to confirm Kennedy classification and which teeth serve as abutments]. The framework also has to clear the soft tissue and the opposing occlusion without over-bulking, the same border-awareness used on the full denture cases on this site, just constrained by the standing teeth instead of open ridge.

**Digital Solution**
The arch was surveyed digitally in exocad to set the path of insertion, clasps were positioned on the confirmed survey line, and the framework was checked against the opposing occlusion before the tooth setup was finalized. [TODO: Dr. Mohamed to confirm clasp design and framework material — cast metal vs flexible].

**Result**
[TODO: Dr. Mohamed to confirm outcome]

**Software & modules used:** exocad DentalCAD, PartialCAD [TODO: confirm]
**Turnaround:** 24 hours

---

## 9. Single Denture (`single-unit`)

**Clinical Problem**
A single-arch denture case, carried from preparation through design, anatomy, to final — meaning only one arch needed a removable prosthesis while the opposing arch is presumably natural or already restored. [TODO: Dr. Mohamed to confirm which arch, and the condition of the opposing dentition].

**Diagnostic Reasoning**
A single denture opposing natural teeth has less room for occlusal error than a denture opposing another denture — natural teeth don't move to compensate for a high contact the way a flexible second denture base might. So the occlusal scheme has to be built to the opposing arch exactly as it exists, not to a generic setup. [TODO: Dr. Mohamed to confirm occlusal scheme chosen and why, following the ridge-condition logic described on the Digital Dentures page].

**Digital Solution**
The arch was designed in exocad with the occlusal anatomy set against the confirmed opposing arch, verified before the design was finalized. [TODO: Dr. Mohamed to confirm border extensions used, consistent with the limiting-structures method described elsewhere on this site].

**Result**
[TODO: Dr. Mohamed to confirm outcome]

**Software & modules used:** exocad DentalCAD, Full Denture module [TODO: confirm]
**Turnaround:** 24 hours, in two stages (try-in, then final) [TODO: confirm this case followed the standard two-stage delivery]

---

## 10. Custom Tray & Try-in (`custom-tray`)

**Clinical Problem**
A custom impression tray was needed to record an arch accurately before the denture design could proceed — the gallery shows the tray design, borders, handle, and final stages.

**Diagnostic Reasoning**
A stock tray under-records the depth and width of the sulcus, which is exactly the information the border-seal and limiting-structure work described elsewhere on this site depends on. A custom tray's borders have to be set short of the moving tissue (frena, vestibule) so the border-molding material — not the tray itself — defines the final extension.

**Digital Solution**
The tray was designed in exocad with borders set to the arch being recorded and a handle positioned for stable seating during the impression. [TODO: Dr. Mohamed to confirm material/printing method and whether spacer relief was built in for a wash impression].

**Result**
[TODO: Dr. Mohamed to confirm outcome / impression quality notes]

**Software & modules used:** exocad DentalCAD, Model Creator [TODO: confirm]
**Turnaround:** 24 hours

---

## 11. Full-Arch Lower — Implant-Supported (`full-arch-lower`)

**Clinical Problem**
A lower full-arch implant-supported restoration, carried from scan through design, setup, to final. [TODO: Dr. Mohamed to confirm number and position of implants, and implant system].

**Diagnostic Reasoning**
A lower full-arch case has no palate to help with retention or reference the way an upper case does, which is exactly the limiting-structure problem described for lower dentures elsewhere on this site — here, applied to an implant-supported prosthesis instead of a conventional base. The prosthetic design still has to resolve against the confirmed implant positions and the opposing arch before the occlusal scheme is finalized.

**Digital Solution**
The restoration was designed around the confirmed implant positions in exocad, with the setup verified against the opposing arch before the final design was exported. [TODO: Dr. Mohamed to confirm abutment type and material].

**Result**
[TODO: Dr. Mohamed to confirm outcome]

**Software & modules used:** exocad DentalCAD, implant library [TODO: confirm which]
**Turnaround:** 24 hours

---

## 12. Anterior Smile Redesign — Case 2 (`smile-design-2`)

**Clinical Problem**
A second anterior smile design case, carried through analysis, mockup, design, overlay, and final stages. [TODO: Dr. Mohamed to confirm the specific esthetic concern for this patient, distinct from Case 1].

**Diagnostic Reasoning**
As with Case 1, the design is judged against the face and existing smile line rather than the arch alone. The overlay stage in this case's gallery — comparing the new design directly against the original — is the same kind of before/after verification used on the full-denture midline case, applied here to confirm the new tooth proportions actually read correctly against the patient's own smile before finalizing.

**Digital Solution**
The mock-up was refined in exocad and checked against the overlay comparison before the final render was produced. [TODO: Dr. Mohamed to confirm number of units involved and whether this was a direct mock-up-to-restoration case or a planning-only smile design].

**Result**
[TODO: Dr. Mohamed to confirm outcome]

**Software & modules used:** exocad DentalCAD, Smile Design module [TODO: confirm]
**Turnaround:** 24 hours
