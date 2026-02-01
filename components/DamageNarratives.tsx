
import React, { useState } from 'react';
import { BookOpen, Copy, Check, Hash, MapPin, Search, Activity, ShieldCheck, ClipboardList } from 'lucide-react';

interface NarrativeTemplate {
  id: string;
  category: string;
  title: string;
  narrative: string;
}

const DamageNarratives: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const templates: NarrativeTemplate[] = [
    {
      id: "N-01",
      category: "Roofing / Wind",
      title: "Wind-Induced Shingle Displacement",
      narrative: `ITEM ID: [CASE_ID]-R-01
LOCATION: [DIRECTIONAL_ELEVATION] - Slope [NUMBER]
OBSERVED CONDITION: Shingle mat fractured at the fastener line. Loss of thermal seal bond between shingle layers. Visible crease patterns at the top of the shingle exposure.
INDICATOR CORRELATION: Surface-level observations are technically consistent with the atmospheric records from [NWS_STATION] indicating peak gusts of [X] mph on [DATE].
MITIGATION: Temporary tarping applied to prevent secondary substrate saturation as per policy duties.`
    },
    {
      id: "N-02",
      category: "Soft Metals / Hail",
      title: "Hail Impact on HVAC (Soft Metals)",
      narrative: `ITEM ID: [CASE_ID]-M-01
LOCATION: Exterior Ground Unit / [N/S/E/W] Elevation
OBSERVED CONDITION: High-density impact deforming the condenser unit's soft metal cooling fins. Deformities measure approximately [SIZE] in diameter.
INDICATOR CORRELATION: Observed fin deformation is technically consistent with kinetic energy release values associated with [SIZE] inch hail reported at [STATION_ID] on [DATE].
MITIGATION: No immediate mitigation required; documentation of pre-existing functionality noted.`
    },
    {
      id: "N-03",
      category: "Interior / Water",
      title: "Secondary Water Intrusion (Ceiling)",
      narrative: `ITEM ID: [CASE_ID]-I-01
LOCATION: Master Bedroom / Northeast Ceiling Quadrant
OBSERVED CONDITION: Visible hygroscopic staining. Moisture-meter mapping indicates active saturation levels of [X]% at the perimeter of the stain. Paint delamination observed.
INDICATOR CORRELATION: Intrusion point aligns spatially with the exterior shingle displacement documented in Item [ID].
MITIGATION: Commercial dehumidification and air filtration established on [DATE] to preserve interior finishes.`
    },
    {
      id: "N-04",
      category: "Perimeter / Wind",
      title: "Fence & Accessory Structure Displacement",
      narrative: `ITEM ID: [CASE_ID]-P-01
LOCATION: West Perimeter Boundary
OBSERVED CONDITION: Structural failure of [X] linear feet of fencing. Post lean exceeds [X] degrees from vertical. Symmetrical structural stress observed at the connection points.
INDICATOR CORRELATION: Observed failure is consistent with wind-loading patterns recorded during the peak event on [DATE].
MITIGATION: Temporary bracing installed to preserve remaining structural integrity and site security.`
    },
    {
      id: "N-05",
      category: "Envelope / Siding",
      title: "Siding Fracture & Delamination",
      narrative: `ITEM ID: [CASE_ID]-S-01
LOCATION: [DIRECTIONAL_ELEVATION] - Second Story
OBSERVED CONDITION: Impact-induced fractures in [MATERIAL] siding. Circular fracture patterns with associated surface scoring. Loss of overlap seal at the [DIRECTION] boundary.
INDICATOR CORRELATION: Patterns are consistent with a directional storm path of [DEGREES] recorded on [DATE].
MITIGATION: Sealed fractures with technical weather-resistant barrier tape to prevent moisture ingress.`
    },
    {
      id: "N-06",
      category: "Glazing / Hail",
      title: "Window Frame Deformity (Cladding)",
      narrative: `ITEM ID: [CASE_ID]-G-01
LOCATION: [ROOM_NAME] Window - [DIRECTION] Elevation
OBSERVED CONDITION: Indentations in the aluminum window cladding. Surface scoring on the glazing perimeter. Screen mesh delamination at the fastener points.
INDICATOR CORRELATION: Deformity depth and density correlate with the atmospheric profile of the [DATE] event.
MITIGATION: Preservation of original seal documented; no functional compromise to glazing observed at this stage.`
    },
    {
      id: "N-07",
      category: "Drainage / Hail",
      title: "Gutter & Downspout Deformity",
      narrative: `ITEM ID: [CASE_ID]-D-01
LOCATION: [N/S/E/W] Eave Line
OBSERVED CONDITION: Numerous impact indentations on the upper gutter flange. Deformities are approximately [X]mm deep. Downspout cladding shows evidence of high-velocity scoring.
INDICATOR CORRELATION: Findings are consistent with documented collateral indicators in soft metals across the property.
MITIGATION: Debris cleared to ensure continuous flow and prevent ice-damming potential.`
    },
    {
      id: "N-08",
      category: "Garage / Mechanical",
      title: "Garage Door Cladding Impact",
      narrative: `ITEM ID: [CASE_ID]-GA-01
LOCATION: Main Garage - [DIRECTION] Elevation
OBSERVED CONDITION: Structural scoring and indentation on the [X] top panels. Observed deflection of the cladding material consistent with atmospheric impact.
INDICATOR CORRELATION: Impact markers align with property-wide collateral audit findings.
MITIGATION: Verified mechanical operation of door track and motor on [DATE].`
    },
    {
      id: "N-09",
      category: "Flooring / Substrate",
      title: "Substrate Saturation & Swelling",
      narrative: `ITEM ID: [CASE_ID]-F-01
LOCATION: Kitchen / Main Entrance
OBSERVED CONDITION: Cupping and crowning in [MATERIAL] flooring. Substrate moisture readings exceed [X]% dry-standard. Visible warping at the transition strips.
INDICATOR CORRELATION: Swelling follows the path of water ingress documented from the [WINDOW/DOOR] seal failure on [DATE].
MITIGATION: Affected flooring removed for drying of subfloor on [DATE].`
    },
    {
      id: "N-10",
      category: "Accessory / Shed",
      title: "Shed / Outbuilding Roof Failure",
      narrative: `ITEM ID: [CASE_ID]-A-01
LOCATION: Accessory Structure / Rear Yard
OBSERVED CONDITION: Partial delamination of roof cladding. Exposed substrate showing early signs of saturation. Fastener withdrawal at the eave boundary.
INDICATOR CORRELATION: Damage is consistent with wind-uplift pressures documented during the [DATE] event.
MITIGATION: Temporary cover applied to prevent total loss of interior stored contents.`
    }
  ];

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-[10px] font-black uppercase tracking-widest mb-6">
            <BookOpen size={14} />
            Forensic Lexicon v1.1
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">Damage <span className="text-indigo-600">Narratives.</span></h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium">
            10 technically neutral narrative blocks for evidence packets. Zero causation claims, maximum professional weight.
          </p>
        </div>

        <div className="grid gap-8">
          {templates.map((t) => (
            <div key={t.id} className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden group hover:border-indigo-500 transition-all">
              <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center font-black text-xs">
                    {t.id}
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900">{t.title}</h3>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t.category}</span>
                  </div>
                </div>
                <button 
                  onClick={() => handleCopy(t.id, t.narrative)}
                  className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-100"
                >
                  {copiedId === t.id ? <Check size={14} /> : <Copy size={14} />}
                  {copiedId === t.id ? 'Copied' : 'Copy Block'}
                </button>
              </div>
              <div className="p-10 bg-slate-50/50">
                <div className="bg-slate-900 rounded-3xl p-8 relative">
                   <pre className="text-indigo-100 font-mono text-sm leading-relaxed whitespace-pre-wrap">
                    {t.narrative}
                   </pre>
                </div>
                <div className="mt-8 grid md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-400">
                    <Search size={14} /> Observational tone
                  </div>
                  <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-400">
                    <ShieldCheck size={14} /> No causation claims
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DamageNarratives;
