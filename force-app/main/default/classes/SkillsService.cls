/**
 * @description Service class to retrieve skills from Custom Metadata Types
 * @author Salesforce
 * @date 2025-01-13
 */
public with sharing class SkillsService {
    
    /**
     * @description Retrieves all active skills from Custom Metadata
     * @return List of SkillWrapper objects containing skill information
     */
    @AuraEnabled(cacheable=true)
    public static List<SkillWrapper> getAvailableSkills() {
        List<SkillWrapper> skills = new List<SkillWrapper>();
        
        try {
            // Query all active skills from Custom Metadata Type
            List<Skill__mdt> skillMetadata = [
                SELECT Id, MasterLabel, Skill_ID__c, Category__c, Type__c, Sort_Order__c
                FROM Skill__mdt
                WHERE Active__c = true
                ORDER BY Sort_Order__c NULLS LAST, MasterLabel ASC
            ];
            
            // Convert to wrapper objects
            for (Skill__mdt skill : skillMetadata) {
                skills.add(new SkillWrapper(
                    skill.Skill_ID__c,
                    skill.MasterLabel,
                    skill.Category__c,
                    skill.Type__c
                ));
            }
            
            return skills;
            
        } catch (Exception e) {
            // Log error and return empty list
            System.debug(LoggingLevel.ERROR, 'Error retrieving skills: ' + e.getMessage());
            throw new AuraHandledException('Unable to retrieve skills: ' + e.getMessage());
        }
    }
    
    /**
     * @description Retrieves skills filtered by category
     * @param category The category to filter by (Technical, Soft Skills, Business)
     * @return List of SkillWrapper objects for the specified category
     */
    @AuraEnabled(cacheable=true)
    public static List<SkillWrapper> getSkillsByCategory(String category) {
        List<SkillWrapper> skills = new List<SkillWrapper>();
        
        try {
            if (String.isBlank(category)) {
                return getAvailableSkills();
            }
            
            List<Skill__mdt> skillMetadata = [
                SELECT Id, MasterLabel, Skill_ID__c, Category__c, Type__c, Sort_Order__c
                FROM Skill__mdt
                WHERE Active__c = true
                AND Category__c = :category
                ORDER BY Sort_Order__c NULLS LAST, MasterLabel ASC
            ];
            
            for (Skill__mdt skill : skillMetadata) {
                skills.add(new SkillWrapper(
                    skill.Skill_ID__c,
                    skill.MasterLabel,
                    skill.Category__c,
                    skill.Type__c
                ));
            }
            
            return skills;
            
        } catch (Exception e) {
            System.debug(LoggingLevel.ERROR, 'Error retrieving skills by category: ' + e.getMessage());
            throw new AuraHandledException('Unable to retrieve skills: ' + e.getMessage());
        }
    }
    
    /**
     * @description Wrapper class for skill data
     */
    public class SkillWrapper {
        @AuraEnabled public String id { get; set; }
        @AuraEnabled public String name { get; set; }
        @AuraEnabled public String category { get; set; }
        @AuraEnabled public String type { get; set; }
        
        public SkillWrapper(String id, String name, String category, String type) {
            this.id = id;
            this.name = name;
            this.category = category;
            this.type = type;
        }
    }
}

