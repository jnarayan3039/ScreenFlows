import { LightningElement, api, track, wire } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import getAvailableSkills from '@salesforce/apex/SkillsService.getAvailableSkills';

export default class CandidateSkillsSelector extends LightningElement {
    @api candidateId;
    @api positionId;
    @api readonly = false;
    @api totalSkills;
    @api averageExperience;
    @api expertSkills;
    @api categories;

    @track selectedSkills = [];
    @track searchTerm = '';
    @track selectedCategory = '';
    @track availableSkills = [];
    @track isLoading = true;
    @track error;

    // Wire service to get skills from Custom Metadata
    @wire(getAvailableSkills)
    wiredSkills({ error, data }) {
        this.isLoading = true;
        if (data) {
            this.availableSkills = data;
            this.error = undefined;
            this.isLoading = false;
        } else if (error) {
            this.error = error;
            this.availableSkills = [];
            this.isLoading = false;
            this.showToast('Error', 'Failed to load skills: ' + error.body.message, 'error');
        }
    }

    skillCategories = [
        { label: 'All Categories', value: '' },
        { label: 'Technical', value: 'Technical' },
        { label: 'Soft Skills', value: 'Soft Skills' },
        { label: 'Business', value: 'Business' }
    ];

    proficiencyLevels = [
        { label: 'Beginner', value: 'Beginner' },
        { label: 'Intermediate', value: 'Intermediate' },
        { label: 'Advanced', value: 'Advanced' },
        { label: 'Expert', value: 'Expert' }
    ];

    // Getters
    get filteredSkills() {
        let skills = this.availableSkills;
        
        // Filter by category
        if (this.selectedCategory) {
            skills = skills.filter(skill => skill.category === this.selectedCategory);
        }
        
        // Filter by search term
        if (this.searchTerm) {
            const searchLower = this.searchTerm.toLowerCase();
            skills = skills.filter(skill => 
                skill.name.toLowerCase().includes(searchLower) ||
                skill.type.toLowerCase().includes(searchLower)
            );
        }
        
        // Exclude already selected skills
        const selectedIds = this.selectedSkills.map(skill => skill.id);
        skills = skills.filter(skill => !selectedIds.includes(skill.id));
        
        return skills;
    }

    get hasSelectedSkills() {
        return this.selectedSkills.length > 0;
    }

    get isDisabled() {
        return this.readonly || this.selectedSkills.length === 0;
    }

    get averageExperience() {
        if (this.selectedSkills.length === 0) return '0';
        
        const totalExperience = this.selectedSkills.reduce((sum, skill) => {
            return sum + (parseFloat(skill.experience) || 0);
        }, 0);
        
        return (totalExperience / this.selectedSkills.length).toFixed(1);
    }

    get expertSkillsCount() {
        return this.selectedSkills.filter(skill => skill.proficiency === 'Expert').length;
    }

    // Output properties for Flow
    @api 
    get selectedSkillsData() {
        return JSON.stringify(this.selectedSkills);
    }

    @api 
    get skillsSummary() {
        // Update the @api properties so Flow can access them
        this.totalSkills = this.selectedSkills.length;
        
        // Calculate average experience as string for Flow compatibility
        if (this.selectedSkills.length === 0) {
            this.averageExperience = '0';
        } else {
            const totalExp = this.selectedSkills.reduce((sum, skill) => {
                return sum + (parseFloat(skill.experience) || 0);
            }, 0);
            this.averageExperience = (totalExp / this.selectedSkills.length).toFixed(1);
        }
        
        this.expertSkills = this.expertSkillsCount;
        this.categories = this.getSkillsByCategory();
        
        return {
            totalSkills: this.totalSkills,
            averageExperience: this.averageExperience,
            expertSkills: this.expertSkills,
            categories: this.categories
        };
    }

    // Event handlers
    handleCategoryChange(event) {
        this.selectedCategory = event.detail.value;
    }

    handleSearchChange(event) {
        this.searchTerm = event.detail.value;
    }

    handleSkillSelect(event) {
        const skillId = event.currentTarget.dataset.skillId;
        const skill = this.availableSkills.find(s => s.id === skillId);
        
        if (skill) {
            const selectedSkill = {
                ...skill,
                proficiency: 'Intermediate', // Default proficiency
                experience: 1, // Default experience
                dateAdded: new Date().toISOString()
            };
            
            this.selectedSkills = [...this.selectedSkills, selectedSkill];
            this.dispatchSkillsChangeEvent();
        }
    }

    handleSkillRemove(event) {
        const skillId = event.currentTarget.dataset.skillId;
        this.selectedSkills = this.selectedSkills.filter(skill => skill.id !== skillId);
        this.dispatchSkillsChangeEvent();
    }

    handleProficiencyChange(event) {
        const skillId = event.currentTarget.dataset.skillId;
        const newProficiency = event.detail.value;
        
        this.selectedSkills = this.selectedSkills.map(skill => {
            if (skill.id === skillId) {
                return { ...skill, proficiency: newProficiency };
            }
            return skill;
        });
        
        this.dispatchSkillsChangeEvent();
    }

    handleExperienceChange(event) {
        const skillId = event.currentTarget.dataset.skillId;
        const newExperience = event.detail.value;
        
        this.selectedSkills = this.selectedSkills.map(skill => {
            if (skill.id === skillId) {
                return { ...skill, experience: newExperience };
            }
            return skill;
        });
        
        this.dispatchSkillsChangeEvent();
    }

    handleClearAll() {
        this.selectedSkills = [];
        this.dispatchSkillsChangeEvent();
        
        // Show toast
        this.dispatchEvent(new CustomEvent('showtoast', {
            detail: {
                title: 'Success',
                message: 'All skills have been cleared',
                variant: 'success'
            }
        }));
    }

    handleExportSkills() {
        // Check if there are skills to export
        if (!this.selectedSkills || this.selectedSkills.length === 0) {
            this.showToast('No Skills to Export', 'Please select at least one skill before exporting.', 'warning');
            return;
        }

        try {
            const skillsData = this.formatSkillsForExport();
            
            // Create and download CSV file
            const csvContent = this.convertToCSV(skillsData);
            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            const url = window.URL.createObjectURL(blob);
            
            const link = document.createElement('a');
            link.href = url;
            link.download = `candidate-skills-${new Date().toISOString().split('T')[0]}.csv`;
            link.style.display = 'none';
            
            // Append to body, click, and remove
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            // Revoke the object URL after a short delay
            setTimeout(() => {
                window.URL.revokeObjectURL(url);
            }, 100);
            
            this.showToast('Success', `${this.selectedSkills.length} skills exported successfully`, 'success');
        } catch (error) {
            console.error('Error exporting skills:', error);
            this.showToast('Export Failed', 'An error occurred while exporting skills. Please try again.', 'error');
        }
    }

    handleSaveSkills() {
        // Dispatch event to Flow with skills data
        this.dispatchEvent(new CustomEvent('saveskills', {
            detail: {
                skills: this.selectedSkills,
                summary: this.skillsSummary,
                candidateId: this.candidateId,
                positionId: this.positionId
            }
        }));
    }

    // Utility methods
    dispatchSkillsChangeEvent() {
        this.dispatchEvent(new CustomEvent('skillschange', {
            detail: {
                skills: this.selectedSkills,
                summary: this.skillsSummary
            }
        }));
    }

    getSkillsByCategory() {
        const categories = {};
        this.selectedSkills.forEach(skill => {
            if (!categories[skill.category]) {
                categories[skill.category] = [];
            }
            categories[skill.category].push(skill);
        });
        return categories;
    }

    formatSkillsForExport() {
        return this.selectedSkills.map(skill => ({
            'Skill Name': skill.name,
            'Category': skill.category,
            'Type': skill.type,
            'Proficiency': skill.proficiency,
            'Years of Experience': skill.experience,
            'Date Added': new Date(skill.dateAdded).toLocaleDateString()
        }));
    }

    convertToCSV(data) {
        if (!data || data.length === 0) return '';
        
        const headers = Object.keys(data[0]);
        const csvHeaders = headers.join(',');
        
        const csvRows = data.map(row => {
            return headers.map(header => {
                const value = row[header];
                return `"${String(value).replace(/"/g, '""')}"`;
            }).join(',');
        });
        
        return [csvHeaders, ...csvRows].join('\n');
    }

    // Utility method for showing toast messages
    showToast(title, message, variant) {
        const event = new ShowToastEvent({
            title: title,
            message: message,
            variant: variant
        });
        this.dispatchEvent(event);
    }

    // Lifecycle methods
    connectedCallback() {
        // Initialize component
        // Skills are loaded via @wire decorator
        if (this.candidateId) {
            console.log('Initializing skills for candidate:', this.candidateId);
        }
    }
}

