# Product Requirements Document (PRD)
## GRK Fasteners – Project Builder Web App

**Version:** v1.0 (Final – Integrated)  
**Owner:** GRK Fasteners – Digital / Product  
**Status:** Ready for execution

---

## 1. Purpose & Vision

The **GRK Project Builder Web App** is a customer-facing, interactive digital tool that helps users confidently plan and execute common construction projects using GRK Fasteners.

The app combines:
- Step-by-step construction guidance
- Contextual product recommendations
- Building code awareness and references

**Vision Statement:**  
> *Make it easy for builders to choose the right GRK fastener for every project — confidently, correctly, and code-aware.*

---

## 2. Goals & Success Criteria

### Primary Goals
- Educate users on proper construction methods
- Show *where and why* GRK fasteners are used
- Increase confidence in structural applications
- Reinforce GRK’s technical authority

### Success Metrics
- Project starts per visit
- Project completion rate
- Engagement with GRK product callouts
- Click-throughs to product detail pages
- Engagement with code-related content

---

## 3. Target Users

### Primary Users
- DIY homeowners (intermediate to advanced)
- Prosumers
- Professional contractors (deck builders, framers, carpenters)

### Secondary Users
- Retail associates (education & selling aid)
- Inspectors / project planners (future)

---

## 4. Core User Journey

1. User lands on the **Project Selection Page**
2. User selects a project type
3. User enters a **Project Detail Page**
4. User follows step-by-step instructions
5. At relevant steps, the app:
   - Highlights applicable building code considerations
   - Shows how GRK products support those requirements
6. User completes the project with:
   - Clear guidance
   - Product understanding
   - Code awareness (not interpretation)

---

## 5. Information Architecture

### Global Navigation
- Projects
- How It Works
- Products
- Support
- Where to Buy

---

## 6. Core Pages & Features

---

### 6.1 Landing / Project Selection Page

**Purpose:**  
Allow users to quickly choose what they want to build.

**Requirements:**
- Hero section with:
  - Large construction lifestyle image
  - Headline: *“Greatness at every project”*
  - CTA: **Select Your Project**
- Featured Project Cards (v1):
  - Decking
  - Framing
- Footer with:
  - Contact
  - Support
  - GRK Catalog

**Design Requirements:**
- Modern, premium, industrial aesthetic
- Core accent color: **#98002e**
- Dark backgrounds with high-contrast imagery
- Simple, focused layout

---

### 6.2 Project Detail Pages (Core Experience)

Each construction project has a **dedicated page**.

#### Required Project Types (v1)
- Deck Construction
- Deck Ledger Attachment
- Framing (Walls / Floors)
- Pergolas & Outdoor Structures
- Fencing
- Railings & Stairs
- Cabinet Installation
- Structural Repairs / Retrofits
- Timber / Heavy Wood Connections

Projects must be data-driven and expandable.

---

## 7. Project Page Structure (Standardized)

Each project page follows the same structure:

### 7.1 Project Overview
- Description of the project
- Typical applications
- Skill level
- Required tools
- Safety notes

---

### 7.2 Step-by-Step Build Flow

Each step includes:
- Step title
- Concise instructional text
- Rich image or illustration
- Optional hotspot or animation
- Navigation (Next / Back)
- Progress indicator (e.g., Step 3 of 9)

---

### 7.3 GRK Product Integration (Critical)

For every step involving fasteners:
- GRK product image
- Product name
- Key benefits (strength, coating, ease of install)
- Explanation of *why this product is recommended*
- Optional link to product details

---

## 8. Building Code Integration (First-Class Feature)

### 8.1 Objective

Provide **contextual building code awareness** to:
- Educate users
- Reduce uncertainty
- Reinforce GRK’s technical credibility

The app **does not interpret or enforce code**, but references it clearly and responsibly.

---

### 8.2 Where Code Content Appears

Code content must appear in:
- Deck ledger attachment steps
- Structural framing steps
- Guardrails and handrails
- Stair connections
- Pergolas and outdoor structures
- Fencing (wind/uplift where applicable)
- Structural repairs and retrofits

---

### 8.3 Code Insight Callouts

**Visual Treatment:**
- Label: **Code Insight**
- Icon: 📘 or 🏗️
- Accent color: **#98002e**
- Expandable / collapsible

**Example:**

> **Code Insight – Deck Ledger Attachment**  
> Most residential decks in the U.S. are governed by the International Residential Code (IRC) and require fasteners capable of resisting shear and withdrawal forces.

**Relevant References:**
- IRC R507.9 – Deck Ledger Attachment
- IRC Table R507.9.1.3

🔗 External links to authoritative sources (open in new tab)

**How GRK Supports This Requirement:**
- Structural screws with published shear and withdrawal values
- ICC-ES evaluation reports verifying performance
- Installation methods designed to reduce error

⚠️ *Always verify local code adoption and amendments.*

---

### 8.4 Project-Level Code Section

Each project page includes a section titled:

**“Code Considerations for This Project”**

Includes:
- Where code typically applies
- Common inspection checkpoints
- High-risk failure areas
- How GRK products are designed to support compliance

---

### 8.5 External References

The app must support linking to:
- International Residential Code (IRC)
- International Building Code (IBC)
- ICC-ES Evaluation Reports
- GRK technical data sheets and installation guides

Links are centrally managed and reusable.

---

### 8.6 Required Disclaimer

Displayed on:
- Every project page
- Near code callouts
- Footer or modal

**Standard Disclaimer:**

> *This tool provides general guidance only. Building codes vary by jurisdiction. Always verify requirements with your local Authority Having Jurisdiction (AHJ). GRK Fasteners products must be installed in accordance with published instructions and applicable evaluation reports.*

---

## 9. Interactivity Requirements

### Required
- Step navigation
- Expand/collapse code sections
- Tooltips for acronyms (IRC, IBC, ESR)
- Smooth, professional animations

### Optional (Future)
- Location-based code highlighting
- Inspector-ready checklists
- Downloadable PDFs
- AR fastener placement overlays

---

## 10. Design Requirements

### Visual Style
- Closely aligned with grkfasteners.com
- Premium, industrial, modern
- Strong hierarchy and readability

### Color
- Primary accent: **#98002e**
- Secondary: black, charcoal, gray
- White for contrast

### Typography
- Bold headers
- Clean body text
- High contrast for outdoor/mobile use

---

## 11. Technical Requirements (High-Level)

- Responsive web app (desktop, tablet, mobile)
- Component-based architecture
- Project and step content driven by structured data
- Easy addition of new projects without redesign
- Optimized image performance

---

## 12. Out of Scope (v1)

- E-commerce checkout
- User accounts
- Custom engineering calculations
- Jurisdiction-specific code validation

---

## 13. Strategic Value

This app positions GRK as:
- A **trusted construction authority**
- A **code-aware solution provider**
- A brand that helps users *do it right*, not just buy fasteners

This is **product education at the moment of need**, not marketing fluff.

---

## 14. Next Logical Steps (DON'T DO NOW)

Potential next phases:
1. Fully spec a single project (Deck Ledger or Framing)
2. Create engineering-approved code content templates
3. Define internal approval workflows (engineering / legal)
4. Convert into user stories and dev backlog
5. Map to AR fastener placement roadmap
