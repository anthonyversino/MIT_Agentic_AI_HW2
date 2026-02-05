const GLOBAL_REFERENCES = {
  irc: {
    label: "International Residential Code (IRC)",
    url: "https://codes.iccsafe.org/codes/irc",
    tooltip: "International Residential Code",
  },
  ibc: {
    label: "International Building Code (IBC)",
    url: "https://codes.iccsafe.org/codes/ibc",
    tooltip: "International Building Code",
  },
  icces: {
    label: "ICC-ES Evaluation Reports",
    url: "https://icc-es.org/",
    tooltip: "ICC Evaluation Service",
  },
  grk: {
    label: "GRK Technical Data Sheets",
    url: "https://www.grkfasteners.com/",
    tooltip: "GRK Fasteners",
  },
};

const DISCLAIMER =
  "This tool provides general guidance only. Building codes vary by jurisdiction. Always verify requirements with your local Authority Having Jurisdiction (AHJ). GRK Fasteners products must be installed in accordance with published instructions and applicable evaluation reports.";

const PROJECTS = [
  {
    id: "deck",
    name: "Deck Construction",
    shortName: "Decking Project",
    tags: ["Outdoor", "Structural", "Intermediate"],
    overview: {
      description:
        "Build a durable, code-aware deck structure with proper framing, blocking, and fastening strategies.",
      applications: "Backyard decks, elevated platforms, outdoor living areas.",
      skillLevel: "Intermediate",
      tools: ["Impact driver", "Circular saw", "Level", "Measuring tape", "Clamps"],
      safetyNotes:
        "Verify footing depth and guardrail requirements before framing the deck perimeter.",
    },
    steps: [
      {
        title: "Lay Out Footings and Beam Lines",
        text:
          "Mark footing locations, snap chalk lines for beams, and confirm elevations before excavation.",
        imageLabel: "Site layout and beam placement",
        product: {
          name: "GRK RSS Structural Screws",
          benefits: ["High shear capacity", "Corrosion resistant coating", "Fast installation"],
          reason:
            "Use RSS screws for temporary bracing and post base anchoring where permitted.",
          linkLabel: "View RSS details",
          linkUrl: GLOBAL_REFERENCES.grk.url,
        },
      },
      {
        title: "Install Posts, Beams, and Hardware",
        text:
          "Set posts plumb, secure beams, and install blocking to prevent lateral movement.",
        imageLabel: "Post and beam assembly",
        product: {
          name: "GRK Structural Screw Kits",
          benefits: ["ICC-ES listed", "No pre-drilling", "Long-term durability"],
          reason: "Provides structural fastening without lag bolts in many assemblies.",
          linkLabel: "Explore structural kits",
          linkUrl: GLOBAL_REFERENCES.grk.url,
        },
        codeInsight: {
          title: "Deck Ledger and Beam Connections",
          body:
            "Most residential decks follow the IRC for ledger attachment and load paths. Confirm required fastener spacing and hardware ratings.",
          references: [GLOBAL_REFERENCES.irc],
          grkSupport: [
            "Structural screws with published shear and withdrawal values",
            "ICC-ES evaluation reports verifying performance",
            "Installation methods designed to reduce error",
          ],
          caution: "Always verify local code adoption and amendments.",
        },
      },
      {
        title: "Frame Joists and Add Blocking",
        text:
          "Install joists at required spacing, add blocking at mid-span, and align for decking boards.",
        imageLabel: "Joist framing",
        product: {
          name: "GRK R4 Multi-Purpose Screws",
          benefits: ["Climatek coating", "Small head profile", "Strong grip"],
          reason: "Ideal for decking board fastening and blocking attachments.",
          linkLabel: "See R4 applications",
          linkUrl: GLOBAL_REFERENCES.grk.url,
        },
      },
      {
        title: "Install Decking and Rail Posts",
        text:
          "Fasten decking boards, verify spacing, and reinforce posts at guardrail locations.",
        imageLabel: "Decking surface install",
        product: {
          name: "GRK Deck Elite Screws",
          benefits: ["Low-profile head", "Coated for outdoor exposure", "Reduced splitting"],
          reason: "Provides a clean finish and durable hold for decking boards.",
          linkLabel: "Deck Elite overview",
          linkUrl: GLOBAL_REFERENCES.grk.url,
        },
        codeInsight: {
          title: "Guardrail Strength",
          body:
            "Guardrail posts and connections must resist concentrated loads and lateral force per code guidance.",
          references: [GLOBAL_REFERENCES.irc],
          grkSupport: ["Reinforced guardrail fastening patterns", "Verified fastener capacities"],
          caution: "Always verify local code adoption and amendments.",
        },
      },
    ],
    codeConsiderations: {
      where:
        "Deck ledgers, guardrail posts, stair stringer attachment, and beam connections.",
      checkpoints: [
        "Ledger attachment spacing",
        "Guardrail post reinforcement",
        "Stair connection hardware",
      ],
      risks: ["Ledger failure", "Guardrail pull-out", "Uneven load paths"],
      support: [
        "ICC-ES listed structural screws",
        "Code-referenced installation guides",
      ],
      references: [GLOBAL_REFERENCES.irc, GLOBAL_REFERENCES.icces],
    },
  },
  {
    id: "deck-ledger",
    name: "Deck Ledger Attachment",
    shortName: "Deck Ledger Attachment",
    tags: ["Outdoor", "Code-Critical", "Advanced"],
    overview: {
      description:
        "Secure a deck ledger to the primary structure using code-referenced fasteners and flashing.",
      applications: "House-attached decks, elevated platforms.",
      skillLevel: "Advanced",
      tools: ["Impact driver", "Drill bits", "Level", "Flashing tools"],
      safetyNotes:
        "Confirm rim joist condition and flashing details before installing the ledger.",
    },
    steps: [
      {
        title: "Inspect the Rim Joist",
        text:
          "Check for rot, moisture damage, and framing alignment before attaching the ledger board.",
        imageLabel: "Rim joist inspection",
        product: {
          name: "GRK RSS Structural Screws",
          benefits: ["High withdrawal resistance", "Corrosion protection"],
          reason: "Designed to handle shear and withdrawal loads at ledger connections.",
          linkLabel: "RSS technical data",
          linkUrl: GLOBAL_REFERENCES.grk.url,
        },
      },
      {
        title: "Install Flashing and Ledger",
        text:
          "Integrate flashing behind siding and align the ledger board to the correct elevation.",
        imageLabel: "Ledger layout",
        product: {
          name: "GRK LedgerLOK Screws",
          benefits: ["ICC-ES evaluated", "No pre-drilling", "Spacing guidance"],
          reason: "Provides ledger attachment capacity without traditional lag bolts.",
          linkLabel: "LedgerLOK overview",
          linkUrl: GLOBAL_REFERENCES.grk.url,
        },
        codeInsight: {
          title: "IRC Ledger Attachment Requirements",
          body:
            "IRC R507.9 outlines ledger fastening and spacing requirements for deck attachments.",
          references: [GLOBAL_REFERENCES.irc],
          grkSupport: [
            "Structural screws with published shear and withdrawal values",
            "ICC-ES evaluation reports verifying performance",
          ],
          caution: "Always verify local code adoption and amendments.",
        },
      },
      {
        title: "Verify Spacing and Inspection Points",
        text:
          "Confirm fastener pattern, edge distances, and inspection access before framing joists.",
        imageLabel: "Ledger fastener layout",
        product: {
          name: "GRK Installation Guides",
          benefits: ["Step-by-step instructions", "Spacing tables"],
          reason: "Helps ensure ledger installation aligns with code tables.",
          linkLabel: "Installation guides",
          linkUrl: GLOBAL_REFERENCES.grk.url,
        },
      },
    ],
    codeConsiderations: {
      where: "Ledger attachment, flashing, and inspection access.",
      checkpoints: ["Fastener spacing", "Flashing integrity", "Ledger board condition"],
      risks: ["Moisture intrusion", "Ledger pull-out", "Improper spacing"],
      support: [
        "LedgerLOK installation tables",
        "ICC-ES evaluation reports",
      ],
      references: [GLOBAL_REFERENCES.irc, GLOBAL_REFERENCES.icces],
    },
  },
  {
    id: "framing",
    name: "Framing (Walls / Floors)",
    shortName: "Framing Project",
    tags: ["Structural", "Code-Critical", "Intermediate"],
    overview: {
      description:
        "Frame load-bearing walls and floors with consistent fastening patterns and code-ready connections.",
      applications: "Residential additions, remodels, sheds, garages.",
      skillLevel: "Intermediate",
      tools: ["Framing nailer", "Impact driver", "Square", "Level"],
      safetyNotes:
        "Verify lumber grade and span tables prior to framing.",
    },
    steps: [
      {
        title: "Lay Out Plates and Stud Lines",
        text:
          "Mark stud spacing, openings, and load paths on the top and bottom plates.",
        imageLabel: "Plate layout",
        product: {
          name: "GRK R4 Screws",
          benefits: ["Easy to drive", "Strong holding power"],
          reason: "Ideal for temporary fastening and adjustments during layout.",
          linkLabel: "R4 overview",
          linkUrl: GLOBAL_REFERENCES.grk.url,
        },
      },
      {
        title: "Assemble Wall Sections",
        text:
          "Install studs, headers, and blocking according to load requirements.",
        imageLabel: "Wall assembly",
        product: {
          name: "GRK Structural Screws",
          benefits: ["High load capacity", "ICC-ES listed"],
          reason: "Provides verified fastening capacity in structural framing.",
          linkLabel: "Structural screws",
          linkUrl: GLOBAL_REFERENCES.grk.url,
        },
        codeInsight: {
          title: "Structural Framing Guidance",
          body:
            "Code references define framing fastening, load paths, and connections for walls and floors.",
          references: [GLOBAL_REFERENCES.irc, GLOBAL_REFERENCES.ibc],
          grkSupport: [
            "Published shear values",
            "Evaluation reports for structural screws",
          ],
          caution: "Always verify local code adoption and amendments.",
        },
      },
      {
        title: "Anchor to Plates and Rims",
        text:
          "Secure framing to plates, rim joists, and floor systems with consistent spacing.",
        imageLabel: "Plate anchoring",
        product: {
          name: "GRK RSS Screws",
          benefits: ["Strong withdrawal resistance", "Corrosion protection"],
          reason: "Designed for structural tie-ins and rim board connections.",
          linkLabel: "RSS specs",
          linkUrl: GLOBAL_REFERENCES.grk.url,
        },
      },
    ],
    codeConsiderations: {
      where: "Load-bearing walls, floor systems, shear transfer points.",
      checkpoints: ["Stud spacing", "Header sizing", "Rim connections"],
      risks: ["Improper load transfer", "Overdriven fasteners"],
      support: ["ICC-ES reports", "Structural screw design values"],
      references: [GLOBAL_REFERENCES.ibc, GLOBAL_REFERENCES.icces],
    },
  },
  {
    id: "pergola",
    name: "Pergolas & Outdoor Structures",
    shortName: "Pergolas & Outdoor Structures",
    tags: ["Outdoor", "Intermediate"],
    overview: {
      description:
        "Build pergolas and shade structures with secure post bases and beam connections.",
      applications: "Patio shade structures, garden pergolas, outdoor pavilions.",
      skillLevel: "Intermediate",
      tools: ["Impact driver", "Post level", "Saw"],
      safetyNotes:
        "Verify uplift resistance and local wind requirements.",
    },
    steps: [
      {
        title: "Set Posts and Bases",
        text:
          "Install posts plumb and secure to approved bases or anchors.",
        imageLabel: "Post base installation",
        product: {
          name: "GRK Structural Screws",
          benefits: ["High load capacity", "Outdoor rated"],
          reason: "Provides strength for post to beam connections.",
          linkLabel: "Structural screws",
          linkUrl: GLOBAL_REFERENCES.grk.url,
        },
        codeInsight: {
          title: "Wind and Uplift Considerations",
          body:
            "Outdoor structures may require uplift-resistant connections depending on location.",
          references: [GLOBAL_REFERENCES.irc],
          grkSupport: ["Published load values", "Installation guidance"],
          caution: "Always verify local code adoption and amendments.",
        },
      },
      {
        title: "Attach Beams and Rafters",
        text:
          "Secure beams to posts and attach rafters at specified spacing.",
        imageLabel: "Beam and rafter install",
        product: {
          name: "GRK RSS Screws",
          benefits: ["High withdrawal resistance", "Structural rated"],
          reason: "Handles high loads at beam and rafter connections.",
          linkLabel: "RSS overview",
          linkUrl: GLOBAL_REFERENCES.grk.url,
        },
      },
    ],
    codeConsiderations: {
      where: "Post bases, beam connections, rafter ties.",
      checkpoints: ["Uplift resistance", "Beam sizing", "Rafter spacing"],
      risks: ["Wind uplift", "Racking"],
      support: ["Structural screw design values"],
      references: [GLOBAL_REFERENCES.irc],
    },
  },
  {
    id: "fencing",
    name: "Fencing",
    shortName: "Fencing",
    tags: ["Outdoor", "Entry"],
    overview: {
      description:
        "Plan fence post spacing, rail attachment, and wind-resistance fastening.",
      applications: "Privacy fences, garden enclosures, safety fencing.",
      skillLevel: "Entry",
      tools: ["Post hole digger", "Level", "Impact driver"],
      safetyNotes:
        "Check property lines and local regulations before digging.",
    },
    steps: [
      {
        title: "Set Posts and Rails",
        text:
          "Install posts at consistent spacing and attach rails to create a rigid frame.",
        imageLabel: "Fence rail layout",
        product: {
          name: "GRK R4 Screws",
          benefits: ["Corrosion protection", "Easy driving"],
          reason: "Provides secure rail fastening in outdoor conditions.",
          linkLabel: "R4 details",
          linkUrl: GLOBAL_REFERENCES.grk.url,
        },
        codeInsight: {
          title: "Wind and Uplift",
          body:
            "Some jurisdictions require wind-load considerations for fences and gates.",
          references: [GLOBAL_REFERENCES.ibc],
          grkSupport: ["Outdoor rated screws", "Installation guidelines"],
          caution: "Always verify local code adoption and amendments.",
        },
      },
      {
        title: "Attach Panels or Pickets",
        text:
          "Fasten panels with consistent spacing and verify alignment.",
        imageLabel: "Picket installation",
        product: {
          name: "GRK Fence Screws",
          benefits: ["Weather resistant coating", "Clean finish"],
          reason: "Designed for visible exterior fastening.",
          linkLabel: "Fence screw specs",
          linkUrl: GLOBAL_REFERENCES.grk.url,
        },
      },
    ],
    codeConsiderations: {
      where: "Post depth, wind resistance, gate hardware.",
      checkpoints: ["Post spacing", "Wind loads", "Gate reinforcement"],
      risks: ["Post lean", "Wind failure"],
      support: ["Outdoor fastener coatings"],
      references: [GLOBAL_REFERENCES.ibc],
    },
  },
  {
    id: "railings",
    name: "Railings & Stairs",
    shortName: "Railings & Stairs",
    tags: ["Safety", "Code-Critical"],
    overview: {
      description:
        "Install railings and stair connections with code-referenced fasteners and spacing.",
      applications: "Deck stairs, interior stairways, guardrails.",
      skillLevel: "Intermediate",
      tools: ["Impact driver", "Level", "Measuring tape"],
      safetyNotes:
        "Confirm required handrail heights and graspable profiles.",
    },
    steps: [
      {
        title: "Reinforce Guardrail Posts",
        text:
          "Secure posts with blocking and hardware to resist lateral loads.",
        imageLabel: "Guardrail reinforcement",
        product: {
          name: "GRK Structural Screws",
          benefits: ["High load capacity", "ICC-ES listed"],
          reason: "Maintains guardrail strength at post connections.",
          linkLabel: "Structural screw data",
          linkUrl: GLOBAL_REFERENCES.grk.url,
        },
        codeInsight: {
          title: "Guardrail Load Requirements",
          body:
            "Codes specify minimum guardrail loads and connection detailing.",
          references: [GLOBAL_REFERENCES.irc, GLOBAL_REFERENCES.ibc],
          grkSupport: ["Verified load values", "Installation guidance"],
          caution: "Always verify local code adoption and amendments.",
        },
      },
      {
        title: "Attach Stair Stringers",
        text:
          "Fasten stringers to the landing with approved connectors and fasteners.",
        imageLabel: "Stair stringer attachment",
        product: {
          name: "GRK RSS Screws",
          benefits: ["Strong withdrawal resistance", "Structural rated"],
          reason: "Provides reliable connection at stair framing.",
          linkLabel: "RSS specs",
          linkUrl: GLOBAL_REFERENCES.grk.url,
        },
        codeInsight: {
          title: "Stair Connection Requirements",
          body:
            "Stair connections must meet code requirements for anchorage and load paths.",
          references: [GLOBAL_REFERENCES.irc],
          grkSupport: ["Structural screw design values"],
          caution: "Always verify local code adoption and amendments.",
        },
      },
    ],
    codeConsiderations: {
      where: "Guardrail posts, handrail mounts, stair stringer connections.",
      checkpoints: ["Post reinforcement", "Handrail height", "Connection spacing"],
      risks: ["Guardrail failure", "Loose handrails"],
      support: ["ICC-ES listed fasteners"],
      references: [GLOBAL_REFERENCES.irc],
    },
  },
  {
    id: "cabinet",
    name: "Cabinet Installation",
    shortName: "Cabinet Installation",
    tags: ["Interior", "Entry"],
    overview: {
      description:
        "Install cabinets with precision fastening to maintain alignment and load capacity.",
      applications: "Kitchen cabinets, utility storage, built-ins.",
      skillLevel: "Entry",
      tools: ["Stud finder", "Level", "Impact driver"],
      safetyNotes:
        "Locate studs and verify load-bearing attachment points.",
    },
    steps: [
      {
        title: "Locate Studs and Level",
        text:
          "Mark stud locations and level reference lines before hanging cabinets.",
        imageLabel: "Stud layout",
        product: {
          name: "GRK Cabinet Screws",
          benefits: ["Washer head", "Clean finish"],
          reason: "Provides strong holding power with minimal cabinet damage.",
          linkLabel: "Cabinet screws",
          linkUrl: GLOBAL_REFERENCES.grk.url,
        },
      },
      {
        title: "Hang and Secure Cabinets",
        text:
          "Fasten cabinets to studs, verify alignment, and add spacers as needed.",
        imageLabel: "Cabinet fastening",
        product: {
          name: "GRK Trim Screws",
          benefits: ["Small head", "Easy driving"],
          reason: "Helps secure face frames and trim details.",
          linkLabel: "Trim screw details",
          linkUrl: GLOBAL_REFERENCES.grk.url,
        },
      },
    ],
    codeConsiderations: {
      where: "Attachment to studs and blocking.",
      checkpoints: ["Stud engagement", "Level alignment"],
      risks: ["Cabinet pull-out"],
      support: ["High holding power screws"],
      references: [GLOBAL_REFERENCES.icces],
    },
  },
  {
    id: "repairs",
    name: "Structural Repairs / Retrofits",
    shortName: "Structural Repairs",
    tags: ["Structural", "Advanced"],
    overview: {
      description:
        "Reinforce or retrofit existing structures with approved fasteners and detailing.",
      applications: "Sistering joists, reinforcing beams, retrofit brackets.",
      skillLevel: "Advanced",
      tools: ["Impact driver", "Clamp", "Level"],
      safetyNotes:
        "Consult an engineer for major structural repairs.",
    },
    steps: [
      {
        title: "Assess Existing Conditions",
        text:
          "Identify damage, load paths, and required reinforcement zones.",
        imageLabel: "Structural assessment",
        product: {
          name: "GRK RSS Screws",
          benefits: ["High strength", "Corrosion resistant"],
          reason: "Designed for heavy-duty retrofit fastening.",
          linkLabel: "RSS technical data",
          linkUrl: GLOBAL_REFERENCES.grk.url,
        },
        codeInsight: {
          title: "Retrofit Compliance",
          body:
            "Repairs may require compliance with current codes and evaluation reports.",
          references: [GLOBAL_REFERENCES.irc, GLOBAL_REFERENCES.icces],
          grkSupport: ["ICC-ES evaluation reports", "Installation guidance"],
          caution: "Always verify local code adoption and amendments.",
        },
      },
      {
        title: "Install Reinforcement",
        text:
          "Add sister members, blocking, or steel hardware to restore load capacity.",
        imageLabel: "Reinforcement install",
        product: {
          name: "GRK Structural Screws",
          benefits: ["High load capacity", "Fast install"],
          reason: "Supports structural reinforcement assemblies.",
          linkLabel: "Structural screws",
          linkUrl: GLOBAL_REFERENCES.grk.url,
        },
      },
    ],
    codeConsiderations: {
      where: "Reinforcement attachments and load transfer points.",
      checkpoints: ["Fastener spacing", "Load path continuity"],
      risks: ["Incomplete load transfer", "Hidden damage"],
      support: ["ICC-ES reports"],
      references: [GLOBAL_REFERENCES.icces],
    },
  },
  {
    id: "timber",
    name: "Timber / Heavy Wood Connections",
    shortName: "Timber Connections",
    tags: ["Structural", "Advanced"],
    overview: {
      description:
        "Connect heavy timber members with structural screws and engineering-approved details.",
      applications: "Timber framing, post-and-beam, heavy wood trusses.",
      skillLevel: "Advanced",
      tools: ["Impact driver", "Heavy-duty drill", "Measuring tools"],
      safetyNotes:
        "Confirm member sizing and fastening patterns with engineering guidance.",
    },
    steps: [
      {
        title: "Lay Out Connection Points",
        text:
          "Mark drilling points and align heavy members for clean load paths.",
        imageLabel: "Timber layout",
        product: {
          name: "GRK RSS Screws",
          benefits: ["High capacity", "Corrosion resistance"],
          reason: "Engineered for heavy wood connections.",
          linkLabel: "RSS fasteners",
          linkUrl: GLOBAL_REFERENCES.grk.url,
        },
      },
      {
        title: "Install Structural Fasteners",
        text:
          "Drive structural screws to the specified depth and verify alignment.",
        imageLabel: "Fastener installation",
        product: {
          name: "GRK Structural Screws",
          benefits: ["ICC-ES listed", "High shear values"],
          reason: "Supports heavy timber load transfer.",
          linkLabel: "Structural screw data",
          linkUrl: GLOBAL_REFERENCES.grk.url,
        },
      },
    ],
    codeConsiderations: {
      where: "Post-to-beam connections and heavy load points.",
      checkpoints: ["Fastener depth", "Member alignment"],
      risks: ["Split members", "Insufficient penetration"],
      support: ["Published load tables"],
      references: [GLOBAL_REFERENCES.ibc],
    },
  },
];
