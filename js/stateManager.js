export class StateManager {
    constructor() {
        this.loadFromStorage();
    }

    getDefaultState() {
        return {
            // Module 1: Engage & Reflect
            lifeMeaning: '',
            tooMuch: '',
            
            // Module 2: Who Will Speak for You?
            decisionMaker: {
                name: '',
                relationship: '',
                phone: ''
            },
            backupDecisionMaker: {
                name: '',
                relationship: '',
                phone: ''
            },
            messageToDecisionMaker: '',
            
            // Module 3: Medical Reality
            cprPreference: null, // 'yes', 'no', 'unsure'
            ventilatorPreference: null,
            nutritionPreference: null,
            
            // Module 4: Overall Care Values
            generalCareApproach: 50, // 0-100 slider
            organDonation: null, // 'yes', 'no', 'specific', 'unsure'
            
            // Module 5: Final Document
            sharedWith: []
        };
    }

    loadFromStorage() {
        const saved = localStorage.getItem('carePlanningState');
        if (saved) {
            try {
                this.state = JSON.parse(saved);
            } catch (e) {
                this.state = this.getDefaultState();
            }
        } else {
            this.state = this.getDefaultState();
        }
    }

    saveToStorage() {
        localStorage.setItem('carePlanningState', JSON.stringify(this.state));
    }

    getState() {
        return this.state;
    }

    updateState(key, value) {
        if (key.includes('.')) {
            const keys = key.split('.');
            let obj = this.state;
            for (let i = 0; i < keys.length - 1; i++) {
                if (!obj[keys[i]]) obj[keys[i]] = {};
                obj = obj[keys[i]];
            }
            obj[keys[keys.length - 1]] = value;
        } else {
            this.state[key] = value;
        }
        this.saveToStorage();
    }

    getStateValue(key) {
        if (key.includes('.')) {
            const keys = key.split('.');
            let obj = this.state;
            for (const k of keys) {
                if (!obj || !obj[k]) return null;
                obj = obj[k];
            }
            return obj;
        }
        return this.state[key];
    }

    generateSummary() {
        return {
            lifeMeaning: this.state.lifeMeaning,
            tooMuch: this.state.tooMuch,
            decisionMaker: this.state.decisionMaker,
            backupDecisionMaker: this.state.backupDecisionMaker,
            messageToDecisionMaker: this.state.messageToDecisionMaker,
            cprPreference: this.state.cprPreference,
            ventilatorPreference: this.state.ventilatorPreference,
            nutritionPreference: this.state.nutritionPreference,
            generalCareApproach: this.state.generalCareApproach,
            organDonation: this.state.organDonation
        };
    }

    exportToPDF() {
        // This would generate a PDF in a real implementation
        const summary = this.generateSummary();
        console.log('Exporting to PDF:', summary);
        
        // Create a simple text document for now
        const documentText = this.generateDocumentText(summary);
        
        // Create a blob and download
        const blob = new Blob([documentText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'advanced-directive.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        alert('Your advanced directive has been downloaded. In a production app, this would be a properly formatted PDF document.');
    }

    generateDocumentText(summary) {
        let text = 'ADVANCED DIRECTIVE / LIVING WILL\n';
        text += 'Generated: ' + new Date().toLocaleDateString() + '\n\n';
        text += '='.repeat(50) + '\n\n';
        
        text += 'WHAT BRINGS LIFE MEANING\n';
        text += '-'.repeat(50) + '\n';
        text += (summary.lifeMeaning || 'Not specified') + '\n\n';
        
        text += 'WHAT WOULD FEEL LIKE TOO MUCH\n';
        text += '-'.repeat(50) + '\n';
        text += (summary.tooMuch || 'Not specified') + '\n\n';
        
        if (summary.decisionMaker && summary.decisionMaker.name) {
            text += 'DECISION MAKER\n';
            text += '-'.repeat(50) + '\n';
            text += `Name: ${summary.decisionMaker.name}\n`;
            text += `Relationship: ${summary.decisionMaker.relationship}\n`;
            text += `Phone: ${summary.decisionMaker.phone}\n\n`;
        }
        
        if (summary.backupDecisionMaker && summary.backupDecisionMaker.name) {
            text += 'BACKUP DECISION MAKER\n';
            text += '-'.repeat(50) + '\n';
            text += `Name: ${summary.backupDecisionMaker.name}\n`;
            text += `Relationship: ${summary.backupDecisionMaker.relationship}\n`;
            text += `Phone: ${summary.backupDecisionMaker.phone}\n\n`;
        }
        
        if (summary.messageToDecisionMaker) {
            text += 'MESSAGE TO DECISION MAKER\n';
            text += '-'.repeat(50) + '\n';
            text += summary.messageToDecisionMaker + '\n\n';
        }
        
        text += 'MEDICAL PREFERENCES\n';
        text += '-'.repeat(50) + '\n';
        text += `CPR: ${this.formatPreference(summary.cprPreference)}\n`;
        text += `Ventilator: ${this.formatPreference(summary.ventilatorPreference)}\n`;
        text += `Artificial Nutrition: ${this.formatPreference(summary.nutritionPreference)}\n\n`;
        
        const approach = summary.generalCareApproach < 33 ? 'Try everything' : 
                        summary.generalCareApproach > 66 ? 'Focus on comfort' : 'Balanced approach';
        text += `General Care Approach: ${approach}\n\n`;
        
        text += `Organ Donation: ${this.formatPreference(summary.organDonation)}\n\n`;
        
        text += '='.repeat(50) + '\n';
        text += 'This document reflects my wishes for medical care.\n';
        text += 'Please share this with my healthcare providers and family.\n';
        
        return text;
    }

    formatPreference(pref) {
        if (!pref) return 'Not specified';
        const map = {
            'yes': 'Yes',
            'no': 'No',
            'unsure': 'Unsure',
            'specific': 'Specific organs only'
        };
        return map[pref] || pref;
    }
}
