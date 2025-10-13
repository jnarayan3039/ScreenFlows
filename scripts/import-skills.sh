#!/bin/bash

# Script to import sample skills into Custom Metadata Type
# Usage: ./scripts/import-skills.sh playground

ORG_ALIAS=${1:-playground}

echo "🔧 Importing Skills to org: $ORG_ALIAS"
echo "================================================"

# Create customMetadata directory if it doesn't exist
mkdir -p force-app/main/default/customMetadata

# Function to create XML for a skill
create_skill_xml() {
    local label="$1"
    local skill_id="$2"
    local category="$3"
    local type="$4"
    local sort_order="$5"
    local filename="Skill.${skill_id//-/_}.md-meta.xml"
    
    cat > "force-app/main/default/customMetadata/$filename" <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<CustomMetadata xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
    <label>$label</label>
    <protected>false</protected>
    <values>
        <field>Active__c</field>
        <value xsi:type="xsd:boolean">true</value>
    </values>
    <values>
        <field>Category__c</field>
        <value xsi:type="xsd:string">$category</value>
    </values>
    <values>
        <field>Skill_ID__c</field>
        <value xsi:type="xsd:string">$skill_id</value>
    </values>
    <values>
        <field>Sort_Order__c</field>
        <value xsi:type="xsd:double">$sort_order.0</value>
    </values>
    <values>
        <field>Type__c</field>
        <value xsi:type="xsd:string">$type</value>
    </values>
</CustomMetadata>
EOF
    
    echo "✓ Created: $filename"
}

# Technical Skills
echo ""
echo "Creating Technical Skills..."
create_skill_xml "JavaScript" "js" "Technical" "Programming" "10"
create_skill_xml "Python" "python" "Technical" "Programming" "20"
create_skill_xml "Java" "java" "Technical" "Programming" "30"
create_skill_xml "React" "react" "Technical" "Framework" "40"
create_skill_xml "Angular" "angular" "Technical" "Framework" "50"
create_skill_xml "Node.js" "nodejs" "Technical" "Runtime" "60"
create_skill_xml "Salesforce" "salesforce" "Technical" "Platform" "70"
create_skill_xml "Amazon AWS" "aws" "Technical" "Cloud" "80"
create_skill_xml "Docker" "docker" "Technical" "DevOps" "90"
create_skill_xml "Kubernetes" "kubernetes" "Technical" "DevOps" "100"
create_skill_xml "SQL" "sql" "Technical" "Database" "110"
create_skill_xml "MongoDB" "mongodb" "Technical" "Database" "120"

# Soft Skills
echo ""
echo "Creating Soft Skills..."
create_skill_xml "Leadership" "leadership" "Soft Skills" "Management" "210"
create_skill_xml "Communication" "communication" "Soft Skills" "Interpersonal" "220"
create_skill_xml "Teamwork" "teamwork" "Soft Skills" "Interpersonal" "230"
create_skill_xml "Problem Solving" "problem-solving" "Soft Skills" "Analytical" "240"
create_skill_xml "Project Management" "project-management" "Soft Skills" "Management" "250"
create_skill_xml "Agile Methodology" "agile" "Soft Skills" "Process" "260"

# Business Skills
echo ""
echo "Creating Business Skills..."
create_skill_xml "Data Analytics" "analytics" "Business" "Analysis" "310"
create_skill_xml "Digital Marketing" "marketing" "Business" "Marketing" "320"
create_skill_xml "Sales" "sales" "Business" "Revenue" "330"
create_skill_xml "Financial Analysis" "finance" "Business" "Finance" "340"
create_skill_xml "Strategic Planning" "strategy" "Business" "Strategy" "350"

echo ""
echo "================================================"
echo "📦 Deploying skills to $ORG_ALIAS..."

sf project deploy start --target-org "$ORG_ALIAS" --source-dir force-app/main/default/customMetadata

if [ $? -eq 0 ]; then
    echo ""
    echo "================================================"
    echo "✅ Skills imported successfully!"
    echo "================================================"
    echo ""
    echo "📝 Next steps:"
    echo "   1. Open your org: sf org open --target-org $ORG_ALIAS"
    echo "   2. Navigate to: Setup → Custom Metadata Types → Skill → Manage Records"
    echo "   3. Verify all 23 skills are present"
    echo "   4. Test the Advanced Candidate Skills Assessment flow"
    echo ""
else
    echo ""
    echo "================================================"
    echo "❌ Deployment failed. Please check the error above."
    echo "================================================"
    exit 1
fi

