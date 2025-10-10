import { LightningElement, api, track } from 'lwc';

export default class CandidateSkillsSelector extends LightningElement {
    @api candidateId;
    @api positionId;
    @api readonly = false;

    @track selectedSkills = [];
    @track searchTerm = '';
    @track selectedCategory = '';

    // Available skills database
    availableSkills = [
        // Technical Skills
        { id: 'js', name: 'JavaScript', category: 'Technical', type: 'Programming' },
        { id: 'python', name: 'Python', category: 'Technical', type: 'Programming' },
        { id: 'java', name: 'Java', category: 'Technical', type: 'Programming' },
        { id: 'react', name: 'React', category: 'Technical', type: 'Framework' },
        { id: 'angular', name: 'Angular', category: 'Technical', type: 'Framework' },
        { id: 'nodejs', name: 'Node.js', category: 'Technical', type: 'Runtime' },
        { id: 'salesforce', name: 'Salesforce', category: 'Technical', type: 'Platform' },
        { id: 'aws', name: 'Amazon AWS', category: 'Technical', type: 'Cloud' },
        { id: 'docker', name: 'Docker', category: 'Technical', type: 'DevOps' },
        { id: 'kubernetes', name: 'Kubernetes', category: 'Technical', type: 'DevOps' },
        { id: 'sql', name: 'SQL', category: 'Technical', type: 'Database' },
        { id: 'mongodb', name: 'MongoDB', category: 'Technical', type: 'Database' },
        
        // Soft Skills
        { id: 'leadership', name: 'Leadership', category: 'Soft Skills', type: 'Management' },
        { id: 'communication', name: 'Communication', category: 'Soft Skills', type: 'Interpersonal' },
        { id: 'teamwork', name: 'Teamwork', category: 'Soft Skills', type: 'Interpersonal' },
        { id: 'problem-solving', name: 'Problem Solving', category: 'Soft Skills', type: 'Analytical' },
        { id: 'project-management', name: 'Project Management', category: 'Soft Skills', type: 'Management' },
        { id: 'agile', name: 'Agile Methodology', category: 'Soft Skills', type: 'Process' },
        
        // Business Skills
        { id: 'analytics', name: 'Data Analytics', category: 'Business', type: 'Analysis' },
        { id: 'marketing', name: 'Digital Marketing', category: 'Business', type: 'Marketing' },
        { id: 'sales', name: 'Sales', category: 'Business', type: 'Revenue' },
        { id: 'finance', name: 'Financial Analysis', category: 'Business', type: 'Finance' },
        { id: 'strategy', name: 'Strategic Planning', category: 'Business', type: 'Strategy' }
    ];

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
        return {
            totalSkills: this.selectedSkills.length,
            averageExperience: this.averageExperience,
            expertSkills: this.expertSkillsCount,
            categories: this.getSkillsByCategory()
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
        const skillsData = this.formatSkillsForExport();
        
        // Create and download CSV file
        const csvContent = this.convertToCSV(skillsData);
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `candidate-skills-${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
        
        window.URL.revokeObjectURL(url);
        
        this.dispatchEvent(new CustomEvent('showtoast', {
            detail: {
                title: 'Success',
                message: 'Skills exported successfully',
                variant: 'success'
            }
        }));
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

    // Lifecycle methods
    connectedCallback() {
        // Initialize component
        if (this.candidateId) {
            this.loadCandidateSkills();
        }
    }

    loadCandidateSkills() {
        // In a real implementation, this would load existing skills from the database
        // For demo purposes, we'll start with an empty array
        console.log('Loading skills for candidate:', this.candidateId);
    }
}

