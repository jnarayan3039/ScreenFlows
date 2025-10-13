/**
 * Anonymous Apex script to insert Skills into Custom Metadata Type
 * Run this script to populate the Skill__mdt custom metadata with all 23 skills
 * 
 * Usage: sf apex run --file scripts/apex/insert-skills-metadata.apex --target-org playground
 */

// Create metadata container for deployment
Metadata.DeployContainer container = new Metadata.DeployContainer();

// Skills data structure
List<Map<String, Object>> skillsData = new List<Map<String, Object>>{
    // Technical Skills
    new Map<String, Object>{'label' => 'JavaScript', 'skillId' => 'js', 'category' => 'Technical', 'type' => 'Programming', 'sortOrder' => 10},
    new Map<String, Object>{'label' => 'Python', 'skillId' => 'python', 'category' => 'Technical', 'type' => 'Programming', 'sortOrder' => 20},
    new Map<String, Object>{'label' => 'Java', 'skillId' => 'java', 'category' => 'Technical', 'type' => 'Programming', 'sortOrder' => 30},
    new Map<String, Object>{'label' => 'React', 'skillId' => 'react', 'category' => 'Technical', 'type' => 'Framework', 'sortOrder' => 40},
    new Map<String, Object>{'label' => 'Angular', 'skillId' => 'angular', 'category' => 'Technical', 'type' => 'Framework', 'sortOrder' => 50},
    new Map<String, Object>{'label' => 'Node.js', 'skillId' => 'nodejs', 'category' => 'Technical', 'type' => 'Runtime', 'sortOrder' => 60},
    new Map<String, Object>{'label' => 'Salesforce', 'skillId' => 'salesforce', 'category' => 'Technical', 'type' => 'Platform', 'sortOrder' => 70},
    new Map<String, Object>{'label' => 'Amazon AWS', 'skillId' => 'aws', 'category' => 'Technical', 'type' => 'Cloud', 'sortOrder' => 80},
    new Map<String, Object>{'label' => 'Docker', 'skillId' => 'docker', 'category' => 'Technical', 'type' => 'DevOps', 'sortOrder' => 90},
    new Map<String, Object>{'label' => 'Kubernetes', 'skillId' => 'kubernetes', 'category' => 'Technical', 'type' => 'DevOps', 'sortOrder' => 100},
    new Map<String, Object>{'label' => 'SQL', 'skillId' => 'sql', 'category' => 'Technical', 'type' => 'Database', 'sortOrder' => 110},
    new Map<String, Object>{'label' => 'MongoDB', 'skillId' => 'mongodb', 'category' => 'Technical', 'type' => 'Database', 'sortOrder' => 120},
    
    // Soft Skills
    new Map<String, Object>{'label' => 'Leadership', 'skillId' => 'leadership', 'category' => 'Soft Skills', 'type' => 'Management', 'sortOrder' => 210},
    new Map<String, Object>{'label' => 'Communication', 'skillId' => 'communication', 'category' => 'Soft Skills', 'type' => 'Interpersonal', 'sortOrder' => 220},
    new Map<String, Object>{'label' => 'Teamwork', 'skillId' => 'teamwork', 'category' => 'Soft Skills', 'type' => 'Interpersonal', 'sortOrder' => 230},
    new Map<String, Object>{'label' => 'Problem Solving', 'skillId' => 'problem_solving', 'category' => 'Soft Skills', 'type' => 'Analytical', 'sortOrder' => 240},
    new Map<String, Object>{'label' => 'Project Management', 'skillId' => 'project_management', 'category' => 'Soft Skills', 'type' => 'Management', 'sortOrder' => 250},
    new Map<String, Object>{'label' => 'Agile Methodology', 'skillId' => 'agile', 'category' => 'Soft Skills', 'type' => 'Process', 'sortOrder' => 260},
    
    // Business Skills
    new Map<String, Object>{'label' => 'Data Analytics', 'skillId' => 'analytics', 'category' => 'Business', 'type' => 'Analysis', 'sortOrder' => 310},
    new Map<String, Object>{'label' => 'Digital Marketing', 'skillId' => 'marketing', 'category' => 'Business', 'type' => 'Marketing', 'sortOrder' => 320},
    new Map<String, Object>{'label' => 'Sales', 'skillId' => 'sales', 'category' => 'Business', 'type' => 'Revenue', 'sortOrder' => 330},
    new Map<String, Object>{'label' => 'Financial Analysis', 'skillId' => 'finance', 'category' => 'Business', 'type' => 'Finance', 'sortOrder' => 340},
    new Map<String, Object>{'label' => 'Strategic Planning', 'skillId' => 'strategy', 'category' => 'Business', 'type' => 'Strategy', 'sortOrder' => 350}
};

System.debug('==============================================');
System.debug('Creating ' + skillsData.size() + ' skill metadata records...');
System.debug('==============================================');

Integer successCount = 0;
Integer errorCount = 0;

// Create each skill metadata record
for (Map<String, Object> skillData : skillsData) {
    try {
        // Create custom metadata record
        Metadata.CustomMetadata customMetadata = new Metadata.CustomMetadata();
        customMetadata.fullName = 'Skill.' + (String)skillData.get('skillId');
        customMetadata.label = (String)skillData.get('label');
        customMetadata.protected_x = false;
        
        // Add Skill_ID__c field
        Metadata.CustomMetadataValue skillIdField = new Metadata.CustomMetadataValue();
        skillIdField.field = 'Skill_ID__c';
        skillIdField.value = skillData.get('skillId');
        customMetadata.values.add(skillIdField);
        
        // Add Category__c field
        Metadata.CustomMetadataValue categoryField = new Metadata.CustomMetadataValue();
        categoryField.field = 'Category__c';
        categoryField.value = skillData.get('category');
        customMetadata.values.add(categoryField);
        
        // Add Type__c field
        Metadata.CustomMetadataValue typeField = new Metadata.CustomMetadataValue();
        typeField.field = 'Type__c';
        typeField.value = skillData.get('type');
        customMetadata.values.add(typeField);
        
        // Add Active__c field
        Metadata.CustomMetadataValue activeField = new Metadata.CustomMetadataValue();
        activeField.field = 'Active__c';
        activeField.value = true;
        customMetadata.values.add(activeField);
        
        // Add Sort_Order__c field
        Metadata.CustomMetadataValue sortOrderField = new Metadata.CustomMetadataValue();
        sortOrderField.field = 'Sort_Order__c';
        sortOrderField.value = skillData.get('sortOrder');
        customMetadata.values.add(sortOrderField);
        
        // Add to container
        container.addMetadata(customMetadata);
        
        System.debug('✓ Added: ' + skillData.get('label') + ' (ID: ' + skillData.get('skillId') + ')');
        successCount++;
        
    } catch (Exception e) {
        System.debug('✗ Error adding ' + skillData.get('label') + ': ' + e.getMessage());
        errorCount++;
    }
}

System.debug('==============================================');
System.debug('Deployment Summary:');
System.debug('  Successfully prepared: ' + successCount + ' records');
System.debug('  Errors: ' + errorCount);
System.debug('==============================================');

// Deploy the metadata
try {
    System.debug('Deploying metadata to org...');
    Id deploymentId = Metadata.Operations.enqueueDeployment(container, null);
    System.debug('✓ Deployment queued successfully!');
    System.debug('  Deployment ID: ' + deploymentId);
    System.debug('');
    System.debug('IMPORTANT: Check deployment status:');
    System.debug('  Setup → Deployment Status → Find ID: ' + deploymentId);
    System.debug('  Or run: sf project deploy report --job-id ' + deploymentId);
    System.debug('');
    System.debug('NOTE: Deployment is asynchronous. It may take 1-2 minutes to complete.');
    System.debug('      Refresh Custom Metadata records page to see the new skills.');
    System.debug('==============================================');
    
} catch (Exception e) {
    System.debug('✗ ERROR: Failed to deploy metadata');
    System.debug('  Message: ' + e.getMessage());
    System.debug('  Stack Trace: ' + e.getStackTraceString());
    System.debug('==============================================');
    System.debug('');
    System.debug('Troubleshooting:');
    System.debug('  1. Ensure you have "Customize Application" permission');
    System.debug('  2. Verify Skill__mdt and its fields are deployed');
    System.debug('  3. Check for existing records with same Skill IDs');
    System.debug('  4. Try adding records manually via Setup UI');
}

