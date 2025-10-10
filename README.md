<a href="https://githubsfdeploy.herokuapp.com?owner=jnarayan3039&amp;repo=ScreenFlows">
  <img src="https://raw.githubusercontent.com/afawcett/githubsfdeploy/master/src/main/webapp/resources/img/deploy.png" alt="Deploy to Salesforce" />
</a>

ou run# 🎥 Screen Flows Demo Guide for YouTube Video

This comprehensive guide outlines four progressive Screen Flow examples using the recruiting system objects. Each example showcases different screen elements and demonstrates increasing complexity.

## 📁 Project Structure

```
force-app/main/default/
├── flows/
│   ├── Recruiter_Position_Entry.flow-meta.xml
│   ├── Interview_Feedback_Flow.flow-meta.xml
│   ├── Candidate_Document_Upload.flow-meta.xml
│   └── Advanced_Candidate_Skills_Assessment.flow-meta.xml
├── lwc/
│   └── candidateSkillsSelector/
│       ├── candidateSkillsSelector.html
│       ├── candidateSkillsSelector.js
│       ├── candidateSkillsSelector.css
│       └── candidateSkillsSelector.js-meta.xml
│   └── flowHeader/
│       ├── flowHeader.html
│       ├── flowHeader.js
│       ├── flowHeader.css
│       └── flowHeader.js-meta.xml
│   └── confetti/
│       ├── confetti.html
│       ├── confetti.js
│       ├── confetti.css
│       └── confetti.js-meta.xml
├── objects/
│   ├── Candidate__c/
│   ├── Position__c/
│   ├── Job_Application__c/
│   ├── Review__c/
│   └── Skills_Assessment__c/ (NEW)
```

## 🎯 Data Model Overview

### Core Relationships
- **Position__c** (1) → **Job_Application__c** (M) [Master-Detail]
- **Candidate__c** (1) → **Job_Application__c** (M) [Lookup]
- **Job_Application__c** (1) → **Review__c** (M) [Master-Detail]
- **Candidate__c** (1) → **Skills_Assessment__c** (M) [Lookup]
- **Position__c** (1) → **Skills_Assessment__c** (M) [Lookup]

---

# 🚀 Screen Flow Examples

## 1️⃣ **Simple Recruiter Data Entry Flow**
**File:** `Recruiter_Position_Entry.flow-meta.xml`

### 🎯 **Purpose**
Demonstrates basic screen elements with Position creation workflow.

### 🏷️ **Screen Elements Showcased**
- **Input Fields** - Text, Currency, Large Text Area
- **Dropdown Boxes** - Department selection with static choices
- **Display Text** - Headers, instructions, formatted content
- **Field Validation** - Required fields, custom validation rules
- **Record Creation** - Position__c object
- **Success Screens** - Confirmation with dynamic data display

### 📋 **Flow Structure**
1. **Position Entry Screen**
   - Position Title (Text, Required, Min 5 chars)
   - Department (Dropdown: Engineering, Marketing, Sales, HR, Finance, Operations)
   - Location (Text, Required)
   - Salary Range (Min/Max Currency with validation)
   - Job Description (Large Text, Min 100 chars)
   - Required Skills (Large Text, Optional)

2. **Record Creation**
   - Creates Position__c with all field mappings
   - Sets Status to "New"

3. **Success Screen**
   - Displays created position details
   - Shows Position ID as clickable link
   - Formatted summary with salary range

### 🎬 **Demo Script**
> "Let's start with a simple data entry flow. Here we have basic input fields, dropdowns, and validation rules. Notice how the salary validation ensures the maximum is greater than minimum..."

---

## 2️⃣ **Interview Feedback Flow**
**File:** `Interview_Feedback_Flow.flow-meta.xml`

### 🎯 **Purpose**
Advanced flow showcasing lookups, radio buttons, and conditional visibility.

### 🏷️ **Screen Elements Showcased**
- **Lookup Components** - Job Application selection with related data
- **Radio Buttons** - Rating scales (1-5), Recommendations
- **Record Lookups** - Getting related Candidate and Position data
- **Conditional Visibility** - Fields appear based on recommendation
- **Data Display** - Related record information
- **Multiple Screens** - Progressive workflow

### 📋 **Flow Structure**
1. **Job Application Selection**
   - Lookup to Job_Application__c
   - Dynamic search and selection

2. **Get Application Details**
   - Retrieves Candidate and Position information
   - Stores related data for display

3. **Interview Feedback Screen**
   - Displays candidate and position context
   - Technical Skills Rating (Radio 1-5)
   - Communication Skills Rating (Radio 1-5)
   - Cultural Fit Rating (Radio 1-5)
   - Overall Rating (Radio 1-5)
   - Final Recommendation (Radio: Strong Hire, Hire, No Hire, Strong No Hire)
   - Interview Notes (Large Text, Required)
   - Concerns (Large Text, Conditional - shows only for "No Hire")
   - Next Steps (Large Text, Conditional - shows only for "Hire")

4. **Review Creation**
   - Creates Review__c record with all ratings and feedback

5. **Success Screen**
   - Comprehensive summary of feedback
   - Links to created review record

### 🎬 **Demo Script**
> "This flow demonstrates advanced features like lookups and conditional visibility. Watch how the 'Concerns' field only appears when we select 'No Hire', and 'Next Steps' appears for positive recommendations..."

---

## 3️⃣ **File Upload with Confirmation Flow**
**File:** `Candidate_Document_Upload.flow-meta.xml`

### 🎯 **Purpose**
Multi-step flow with file upload, progress indicators, and confirmation screens.

### 🏷️ **Screen Elements Showcased**
- **Progress Indicators** - Visual step-by-step progress
- **File Upload Component** - Real forceContent:fileUpload component with file restrictions
- **Multi-Screen Workflow** - 3-screen process with navigation
- **Confirmation Screens** - Review before final submission
- **Validation Rules** - File type restrictions and confirmations
- **Styled Content** - Advanced HTML formatting and visual design
- **Automatic ContentDocumentLink** - File upload component automatically associates files with candidate records

### 📋 **Flow Structure**
1. **Candidate Selection Screen**
   - Progress indicator (Step 1 of 3)
   - Candidate lookup with instructions
   - Visual step progression

2. **Document Upload Screen**
   - Progress indicator (Step 2 of 3)
   - Candidate context display
   - Document Type dropdown (Resume, Cover Letter, Portfolio, References, etc.)
   - Document Description (Optional)
   - Confidential checkbox
   - File Upload Component (PDF, DOC, DOCX, JPG, PNG - Max 25MB)
   - Upload instructions and tips

3. **Upload Confirmation Screen**
   - Progress indicator (Step 3 of 3)
   - Complete upload summary
   - Confirmation checkbox requirement
   - Warning about permanent association

4. **Success Screen**
   - Complete progress indicator  
   - Success celebration with upload confirmation
   - Explains automatic ContentDocumentLink creation
   - Details about file-to-record association

### 🎬 **Demo Script**
> "This flow showcases a complete file upload process with progress tracking. Notice the visual progress indicators, file type restrictions, and the comprehensive confirmation process before final submission..."

---

## 4️⃣ **Advanced Flow with LWC Components**
**File:** `Advanced_Candidate_Skills_Assessment.flow-meta.xml`

### 🎯 **Purpose**
Sophisticated flow incorporating custom Lightning Web Components with AI-powered recommendations.

### 🏷️ **Screen Elements Showcased**
- **Custom LWC Components** - Advanced skills selector
- **Complex Formulas** - Match score calculations
- **Decision Elements** - Branching logic based on completeness
- **Advanced Styling** - Gradient backgrounds, cards, grids
- **Data Processing** - JSON handling and complex calculations
- **Multiple Object Integration** - Candidate, Position, Skills Assessment

### 📋 **LWC Component Features (`candidateSkillsSelector`)**
- **Dynamic Skills Database** - Technical, Soft Skills, Business categories
- **Interactive Selection** - Click-to-add skills with hover effects
- **Proficiency Levels** - Beginner, Intermediate, Advanced, Expert
- **Experience Tracking** - Years of experience per skill
- **Real-time Summary** - Live calculations and statistics
- **Search & Filter** - Category filtering and text search
- **Export Functionality** - CSV download of skills data
- **Responsive Design** - Mobile-friendly layout
- **Accessibility** - WCAG compliant with proper focus states

### 📋 **Flow Structure**
1. **Candidate & Position Selection**
   - Gradient header with feature highlights
   - Dual lookup for Candidate and Position
   - Professional introduction and expectations

2. **Skills Selection Screen**
   - Custom LWC component integration
   - Dynamic candidate and position context
   - Real-time skills tracking

3. **Completeness Check**
   - Decision element requiring minimum 3 skills
   - Conditional branching to ensure quality

4. **Incomplete Skills Screen** (if needed)
   - Professional warning with progress display
   - Clear instructions for completion

5. **Skills Calculation**
   - Complex formula for match scoring
   - AI-powered recommendation generation
   - Multiple factors consideration

6. **Results Display**
   - Visual match score presentation
   - Detailed breakdown with statistics
   - Professional recommendation display

7. **Review & Notes Screen**
   - Assessment summary
   - Additional notes fields
   - Development area suggestions
   - Training recommendations

8. **Final Confirmation**
   - Complete assessment overview
   - Privacy notice and confirmations
   - Professional summary layout

9. **Skills Assessment Creation**
   - Creates Skills_Assessment__c record
   - Stores JSON skills data
   - Links to Candidate and Position

10. **Success Screen**
    - Celebration with comprehensive summary
    - Next steps and follow-up information
    - Professional completion experience

### 🎬 **Demo Script**
> "This advanced flow showcases the power of custom Lightning Web Components in Screen Flows. The interactive skills selector provides a rich user experience with real-time calculations, while the flow handles complex business logic and creates comprehensive assessment records..."

---

# 📊 **Skills Assessment Object**

## New Custom Object: `Skills_Assessment__c`

### Fields:
- **Name**: Auto-number (SA-{00000})
- **Candidate__c**: Lookup to Candidate
- **Position__c**: Lookup to Position
- **Skills_Data__c**: Long Text Area (JSON storage)
- **Match_Score__c**: Number (0-100)
- **Recommendation__c**: Picklist (Strong Match, Good Match, Partial Match, Poor Match)
- **Assessment_Notes__c**: Long Text Area
- **Total_Skills__c**: Number
- **Average_Experience__c**: Number (decimal)

---

# 🎥 **Video Demonstration Tips**

## 📹 **Recording Sequence**
1. **Introduction** - Show project overview and data model
2. **Example 1** - Basic elements and validation
3. **Example 2** - Advanced features and conditional logic
4. **Example 3** - File upload and multi-step process
5. **Example 4** - Custom components and complex workflows
6. **Conclusion** - Best practices and use cases

## 🎯 **Key Points to Highlight**

### Technical Features
- Progressive complexity in screen elements
- Real-world recruiting use cases
- Custom component integration
- Professional UI/UX design
- Mobile-responsive layouts

### Business Value
- Streamlined recruiting processes
- Consistent data collection
- Automated calculations and recommendations
- Document management integration
- Comprehensive audit trails

### Best Practices
- User experience design principles
- Validation and error handling
- Progress indicators for long processes
- Confirmation screens for critical actions
- Accessibility considerations

---

# 🚀 **Deployment Instructions**

## Prerequisites
```bash
# Ensure SFDX CLI is installed and authenticated to your org
sfdx auth:web:login -a YourOrgAlias
```

## Deployment Commands
```bash
# Deploy all metadata
sfdx force:source:deploy -p force-app/main/default -u YourOrgAlias

# Or deploy specific components
sfdx force:source:deploy -p force-app/main/default/flows -u YourOrgAlias
sfdx force:source:deploy -p force-app/main/default/lwc -u YourOrgAlias
sfdx force:source:deploy -p force-app/main/default/objects/Skills_Assessment__c -u YourOrgAlias
```

## Testing the Flows
1. Navigate to Setup → Flows
2. Find each flow and click "Run"
3. Test with sample data
4. Verify record creation and associations

---

# 💡 **Customization Ideas**

## Enhancements for Your Demo
- Add email notifications using Flow actions
- Integrate with Slack or Teams
- Add PDF generation for assessments
- Implement approval processes
- Add dashboard components for metrics

## Additional Screen Elements to Showcase
- **Data Tables** - Display related records
- **Charts** - Visual data representation
- **Maps** - Location-based features
- **Rich Text Editor** - Advanced text formatting
- **Signature Components** - Digital signatures

---

# 🎬 **YouTube Video Structure Suggestion**

## **Intro (2 minutes)**
- Welcome and overview
- What Screen Flows can do
- Project setup and data model

## **Example 1: Basics (5 minutes)**
- Simple form creation
- Field types and validation
- Record creation and success screens

## **Example 2: Intermediate (7 minutes)**
- Lookups and related data
- Radio buttons and conditional logic
- Multi-screen workflows

## **Example 3: Advanced Process (8 minutes)**
- File upload components
- Progress indicators
- Confirmation workflows

## **Example 4: Expert Level (10 minutes)**
- Custom LWC integration
- Complex calculations
- Professional UI design
- Real-world business logic

## **Conclusion (3 minutes)**
- Best practices summary
- When to use each approach
- Resources and next steps

---

**Total Video Length: ~35 minutes**
**Target Audience: Salesforce Developers & Admins**
**Difficulty: Progressive from Beginner to Advanced**

---

# 📚 **Additional Resources**

## Salesforce Documentation
- [Flow Builder Guide](https://help.salesforce.com/s/articleView?id=sf.flow.htm)
- [Lightning Web Components Developer Guide](https://developer.salesforce.com/docs/component-library/documentation/en/lwc)
- [Screen Flow Best Practices](https://help.salesforce.com/s/articleView?id=sf.flow_concepts_screen_flow.htm)

## Community Resources
- Trailhead: [Build Flows with Flow Builder](https://trailhead.salesforce.com/content/learn/trails/build-flows-with-flow-builder)
- Developer Blog: [Screen Flow Design Patterns](https://developer.salesforce.com/blogs/)

---

*Happy Flow Building! 🚀*

<a href="https://githubsfdeploy.herokuapp.com?owner=jnarayan3039&amp;repo=ScreenFlows">
  <img src="https://raw.githubusercontent.com/afawcett/githubsfdeploy/master/src/main/webapp/resources/img/deploy.png" alt="Deploy to Salesforce" />
</a>
