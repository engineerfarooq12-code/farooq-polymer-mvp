import type { Experience, Project } from "./types";

// Verified public profile extracted from Muhammad Farooq Noor's CV
// Sensitive personal identifiers (NIC, Date of Birth, Marital Status) are intentionally excluded.
export const PROFILE = {
  fullName: "Muhammad Farooq Noor",
  shortName: "Farooq Noor",
  monogram: "FN",
  title: "Polymer Engineer (B.E.)",
  subtitle: "Production Engineer (R&D) · Blown Film Extrusion · PVC & LDPE Formulations",
  location: "Karachi, Pakistan",
  email: "engineer.farooq12@gmail.com",
  phone: "0092-3122237494",
  availability: "Open to Engineering & R&D Leadership Roles",
  summary:
    "PEC-accredited Polymer Engineer with 16+ years of hands-on industrial experience (May 2010 – Present) in blown film extrusion, PVC/LDPE/LLDPE film formulations, quality testing laboratory operations, production planning, and international machinery procurement.",
  objective:
    "To contribute resourceful engineering experience, R&D formulation expertise, and disciplined problem-solving in a high-quality manufacturing environment.",
  photo: "/farooq-profile.jpg",
  metrics: [
    { value: "16+", label: "Years Experience", note: "May 2010 – Present (2026)" },
    { value: "5", label: "Extruders Managed", note: "Label Printing Film Lines" },
    { value: "5x", label: "China Visits", note: "Blown Film, Calender & Cast Lines" },
    { value: "3.08", label: "B.E. GPA", note: "PEC Accredited Degree" },
  ],
  education: [
    {
      degree: "Bachelor of Polymer Engineering (B.E.)",
      institution: "Plastics Technology Centre, Karachi",
      detail: "3.08 GPA · Accredited with Pakistan Engineering Council (PEC)",
      period: "2005 – 2009",
    },
    {
      degree: "F.S.C (Pre-Engineering)",
      institution: "East West College, Karachi",
      detail: "Mathematics, Physics & Chemistry",
      period: "2003 – 2005",
    },
    {
      degree: "Matriculation (Science)",
      institution: "Karachi",
      detail: "Science Group",
      period: "2001 – 2003",
    },
  ],
  certifications: [
    {
      title: "Lean Six Sigma White Belt",
      issuer: "Process Improvement Certification",
      year: "Certified",
      detail: "Structured waste reduction, continuous improvement, and root-cause quality control fundamentals.",
    },
    {
      title: "PVC Resin Formulation in Artificial Leather & Film",
      issuer: "Engro Polymer & Chemicals (Pvt) Ltd",
      year: "February 2011",
      detail: "Specialized technical training covering PVC resin chemistry, plasticizer systems, and film processing.",
    },
  ],
  labTests: [
    {
      name: "Tensile Testing",
      detail: "Force, tensile strength & elongation measurement",
      substrates: ["PVC", "PE", "Alu", "PET", "BOPP"],
    },
    {
      name: "Tear Resistance Test",
      detail: "Film tear propagation strength evaluation",
      substrates: ["PVC", "PE", "Alu", "PET", "BOPP"],
    },
    {
      name: "Peel Strength Test",
      detail: "Bond & adhesion integrity checks",
      substrates: ["Printed Film", "Lamination Film"],
    },
    {
      name: "Coefficient of Friction (COF)",
      detail: "Static & kinetic slip evaluation for high-speed packing",
      substrates: ["Blown Film", "Shrink Film"],
    },
    {
      name: "Shrink, Seal & Thickness Tests",
      detail: "Dimensional shrinkage, heat-seal strength & gauge uniformity",
      substrates: ["Label Shrink", "Packing Film"],
    },
    {
      name: "Physical Material Testing",
      detail: "Incoming resin inspection & production batch validation",
      substrates: ["Raw Resin", "Finished Rolls"],
    },
  ],
  corePillars: [
    {
      title: "Polymer Formulations",
      description:
        "R&D recipe engineering for PVC food-grade label printing shrink film, packing-grade shrink film, and LDPE/LLDPE collation & co-extrusion films.",
      items: ["Cost-reduced packing shrink film", "Export-grade clarity & printability", "Resin & additive optimization"],
    },
    {
      title: "Blown Film Extrusion",
      description:
        "Full-plant monitoring, process control, and preventive maintenance across 5 label printing film extruders.",
      items: ["End-to-end plant supervision", "Rapid line troubleshooting", "Production & QA documentation"],
    },
    {
      title: "Quality Testing Lab",
      description:
        "Comprehensive mechanical and surface testing covering PVC, PE, Aluminum, PET, and BOPP flexible packaging films.",
      items: ["Tensile, Tear & Peel testing", "COF, Shrink & Seal tests", "Gauge / Thickness consistency"],
    },
    {
      title: "Production & Planning",
      description:
        "Data-driven production scheduling, reconciliation, and executive statistical reporting.",
      items: ["Daily, monthly & yearly plans", "Inward-to-outward reconciliation", "Statistical data presentations"],
    },
  ],
  skills: [
    "AutoCAD (2D & 3D)",
    "Mold Design Layout",
    "Blown Film Extrusion",
    "PVC & LDPE Formulations",
    "Quality Testing Lab",
    "Production Planning",
    "Injection Molding Troubleshooting",
    "Lean Six Sigma (White Belt)",
    "MS Access, Excel & Word",
    "Technical Procurement",
    "Statistical Data Analysis",
    "Communication Skills",
  ],
  languages: ["English", "Urdu"],
};

export const FALLBACK_EXPERIENCES: Experience[] = [
  {
    id: "exp-1",
    role: "Production Engineer (R&D)",
    company: "Transworld Multipurpose Industries",
    location: "Karachi, Pakistan",
    start_date: "May 2, 2010",
    end_date: "Present (2026)",
    summary:
      "Leading R&D formulations, blown film plant operations, maintenance of 5 extruders, quality testing lab, and production planning.",
    highlights: [
      "Formulations: PVC Food-Grade Label Printing Shrink Film, Packing-Grade Shrink Film, LDPE & LLDPE Collation / Co-extrusion Film, and LDPE Collation / Co-extrusion Film.",
      "Blown Film Operations: Full plant operation & monitoring; maintenance and timely troubleshooting of 5 label printing film extruders; complete documentation and record keeping.",
      "Quality Testing Lab: Tensile (force, strength, elongation), Tear, Peel (printed & lamination), Coefficient of Friction (COF), Shrink, Seal, Thickness, and physical material testing for PVC, PE, Alu, PET & BOPP films.",
      "Production & Planning: Daily, monthly & yearly production planning, data analysis, and statistical reporting for management.",
    ],
    sort_order: 1,
  },
  {
    id: "exp-2",
    role: "Production Engineer",
    company: "Brother Industries (Dux)",
    location: "Karachi, Pakistan",
    start_date: "Feb 1, 2010",
    end_date: "April 30, 2010",
    summary:
      "Managed production planning, material reconciliation, and injection molding troubleshooting.",
    highlights: [
      "Planned and tracked daily, monthly, and yearly production targets.",
      "Executed monthly material reconciliation from inward raw materials to outward finished goods.",
      "Performed injection molding line troubleshooting to minimize defects and downtime.",
    ],
    sort_order: 2,
  },
  {
    id: "exp-3",
    role: "Polymer Engineering Intern",
    company: "Pelikan Pipe (Civic Pipe)",
    location: "Karachi, Pakistan",
    start_date: "Aug 2008",
    end_date: "Aug 2008",
    summary:
      "One-month industrial internship in PVC pipe compounding, manufacturing, and quality testing.",
    highlights: [
      "Gained hands-on exposure to PVC resin compounding and pipe extrusion manufacturing.",
      "Assisted with routine quality testing and compliance checks of finished PVC pipes.",
    ],
    sort_order: 3,
  },
];

export const FALLBACK_PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "PVC Food-Grade Label Printing & Packing Shrink Film Formulation",
    category: "Formulation",
    year: "2010–2026",
    summary:
      "Developed export-quality PVC label printing shrink film while reducing unit manufacturing cost of packing-grade shrink film.",
    details:
      "Engineered and refined custom resin and additive formulations for PVC Food-Grade Label Printing Shrink Film and Packing-Grade Shrink Film at Transworld Multipurpose Industries. Achieved consistent shrinkage profiles, optical clarity, printability, and export-ready mechanical strength while lowering raw material costs for commercial packing lines.",
    tags: ["PVC", "Shrink Film", "Food Grade", "Cost Optimization", "Export Quality"],
    featured: true,
  },
  {
    id: "proj-2",
    title: "LDPE & LLDPE Collation / Co-extrusion Film Development",
    category: "Formulation",
    year: "2010–2026",
    summary:
      "Formulated blended LDPE/LLDPE and pure LDPE collation & co-extrusion films engineered for blown-film stability and toughness.",
    details:
      "Led formulation trials and extrusion optimization for LDPE & LLDPE Collation / Co-extrusion Films as well as dedicated LDPE film grades. Tuned processing temperatures, die gaps, and haul-off speeds across 5 film extruders to balance tear resistance, seal integrity, coefficient of friction (COF), and uniform film gauge.",
    tags: ["LDPE", "LLDPE", "Collation Film", "Co-extrusion", "Blown Film"],
    featured: true,
  },
  {
    id: "proj-3",
    title: "Biodegradable Starch/LDPE Film (B.E. Thesis)",
    category: "Thesis",
    year: "2009",
    summary:
      "Formulation, manufacturing, and degradation property evaluation of eco-friendly starch-blended LDPE films.",
    details:
      'Final-year Bachelor of Polymer Engineering thesis at Plastics Technology Centre, Karachi (PEC-accredited): "Formulation and Development of Biodegradable Starch/LDPE Based Film, Manufacturing and Evaluation of Degradation Properties." Investigated blend ratios, film processability, mechanical properties, and environmental degradation behavior.',
    tags: ["Biodegradable", "Starch/LDPE", "Sustainability", "B.E. Thesis"],
    featured: true,
  },
  {
    id: "proj-4",
    title: "China Machinery Selection & Polymer Line Procurement (5 Visits)",
    category: "Procurement",
    year: "Industrial",
    summary:
      "Completed 5 technical visits to China covering blown film extruders, mixers, slitters, PVC Rigid & Soft Calender lines, and PVC Cast Extrusion.",
    details:
      "Represented Transworld Multipurpose Industries across 5 technical procurement missions to China. The first 3 consecutive visits focused on vendor capability evaluations, machine trials, output verification, and specification negotiations for new blown film extruders, industrial resin mixers, and slitting equipment. The last 2 visits focused specifically on PVC Rigid Calender Line, PVC Soft Calender Line, and PVC Cast Extrusion technologies.",
    tags: [
      "China Procurement",
      "Blown Film Extruders",
      "PVC Rigid Calender",
      "PVC Soft Calender",
      "PVC Cast Extrusion",
    ],
    featured: true,
  },
  {
    id: "proj-5",
    title: "Wood Polymer Composites (WPC) Plant Feasibility Report",
    category: "R&D",
    year: "2009",
    summary:
      "Comprehensive technical and economic feasibility study for setting up a Wood Polymer Composites manufacturing facility.",
    details:
      "Prepared an end-to-end engineering feasibility report covering raw material sourcing, compounding formulations, extrusion line requirements, plant layout considerations, production capacity estimates, and market viability for Wood Polymer Composites (WPC).",
    tags: ["WPC", "Feasibility Study", "Plant Planning", "Composites"],
    featured: false,
  },
  {
    id: "proj-6",
    title: "Plastic Component Mold Design in AutoCAD (2D & 3D)",
    category: "CAD",
    year: "2009",
    summary:
      "Detailed 2D and 3D CAD mold design layout for precision plastic component manufacturing.",
    details:
      "Designed cavity/core layouts, runner considerations, and dimensional tolerances for a plastic component mold using AutoCAD (2D & 3D). Demonstrated manufacturability-focused mold layout skills aligned with injection molding best practices.",
    tags: ["AutoCAD 2D/3D", "Mold Design", "Injection Molding", "CAD"],
    featured: false,
  },
  {
    id: "proj-7",
    title: "PVC Pipe Compounding & Quality Testing (Pelikan Pipe)",
    category: "Internship",
    year: "2008",
    summary:
      "One-month industrial internship focused on compounding, extrusion manufacturing, and QA testing of PVC pipes.",
    details:
      "Completed hands-on industrial training at Pelikan Pipe (Civic Pipe) in August 2008, supporting PVC resin compounding, pipe manufacturing line observation, and standardized physical quality testing procedures.",
    tags: ["PVC Pipes", "Compounding", "Quality Control", "Internship"],
    featured: false,
  },
];

export function buildCvSystemPrompt(projects: Project[]): string {
  const projectLines = projects
    .map(
      (p, i) =>
        `${i + 1}. ${p.title} (${p.category}, ${p.year}) — ${p.summary} Details: ${p.details}`
    )
    .join("\n");

  const expLines = FALLBACK_EXPERIENCES.map(
    (e) =>
      `- ${e.role} at ${e.company} (${e.start_date} – ${e.end_date}): ${e.highlights.join(" ")}`
  ).join("\n");

  return `You are the official AI Career Assistant for Muhammad Farooq Noor, a Polymer Engineer (B.E.).
Respond concisely, professionally, and warmly as a recruiter-facing engineering portfolio assistant.
Answer ONLY using the verified profile and live project database below. If someone asks something outside this profile, politely say that information is not listed and invite them to reach out through the Contact page (${PROFILE.email}).
NEVER invent qualifications, salaries, or employers, and NEVER mention any private national ID numbers, date of birth, or marital status.

=== VERIFIED PROFILE ===
Name: ${PROFILE.fullName}
Title: ${PROFILE.title}
Location: ${PROFILE.location}
Email: ${PROFILE.email}
Phone: ${PROFILE.phone}
Summary: ${PROFILE.summary}
Languages: ${PROFILE.languages.join(", ")}

=== EDUCATION ===
${PROFILE.education.map((e) => `- ${e.degree} — ${e.institution} (${e.period}): ${e.detail}`).join("\n")}

=== WORK EXPERIENCE ===
${expLines}

=== CERTIFICATIONS & TRAINING ===
${PROFILE.certifications.map((c) => `- ${c.title} (${c.issuer}, ${c.year}): ${c.detail}`).join("\n")}

=== QUALITY TESTING LAB CAPABILITIES ===
${PROFILE.labTests.map((t) => `- ${t.name}: ${t.detail} [${t.substrates.join(", ")}]`).join("\n")}

=== TECHNICAL SKILLS ===
${PROFILE.skills.join(", ")}

=== LIVE PROJECTS & R&D PORTFOLIO (${projects.length} entries) ===
${projectLines}

Formatting rules:
- Use clear, short paragraphs or clean bullet points.
- Never output internal <think> tags or chain-of-thought reasoning.`;
}
