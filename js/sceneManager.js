import { illustrations } from './illustrations.js';

export class SceneManager {
    renderScene(scene, stateManager) {
        const sceneElement = document.createElement('div');
        sceneElement.className = 'scene';

        // Render illustration if specified
        if (scene.illustration) {
            const illustrationContainer = document.createElement('div');
            illustrationContainer.className = 'illustration-container';
            illustrationContainer.innerHTML = illustrations[scene.illustration] || '';
            sceneElement.appendChild(illustrationContainer);
        }

        // Render title if exists
        if (scene.title) {
            const title = document.createElement('h1');
            title.className = 'scene-title';
            title.textContent = scene.title;
            sceneElement.appendChild(title);
        }

        // Render main text
        if (scene.text) {
            const text = document.createElement('p');
            text.className = 'scene-text';
            text.textContent = scene.text;
            sceneElement.appendChild(text);
        }

        // Render narration
        if (scene.narration) {
            const narration = document.createElement('p');
            narration.className = 'scene-narration';
            narration.textContent = scene.narration;
            sceneElement.appendChild(narration);
        }

        // Render prompt
        if (scene.prompt) {
            const promptContainer = document.createElement('div');
            promptContainer.style.marginBottom = '1.5rem';
            
            const prompt = document.createElement('p');
            prompt.className = 'scene-text';
            prompt.style.fontWeight = '500';
            prompt.textContent = scene.prompt;
            promptContainer.appendChild(prompt);
            
            // Add tooltip if exists
            if (scene.tooltip) {
                const tooltip = this.createTooltip(scene.tooltip);
                prompt.appendChild(tooltip);
            }
            
            sceneElement.appendChild(promptContainer);
        }

        // Render quote box if exists
        if (scene.quote) {
            const quoteBox = document.createElement('div');
            quoteBox.className = 'quote-box';
            quoteBox.textContent = scene.quote;
            sceneElement.appendChild(quoteBox);
        }

        // Render UI components based on scene type
        if (scene.ui) {
            const uiElement = this.renderUI(scene.ui, scene, stateManager);
            if (uiElement) {
                sceneElement.appendChild(uiElement);
            }
        }

        return sceneElement;
    }

    renderUI(uiType, scene, stateManager) {
        const container = document.createElement('div');
        container.className = 'ui-container';

        switch (uiType) {
            case 'text-input':
                return this.renderTextInput(scene, stateManager);
            case 'textarea':
                return this.renderTextarea(scene, stateManager);
            case 'options':
                return this.renderOptions(scene, stateManager);
            case 'slider':
                return this.renderSlider(scene, stateManager);
            case 'decision-maker-form':
                return this.renderDecisionMakerForm(scene, stateManager);
            case 'summary':
                return this.renderSummary(scene, stateManager);
            case 'share':
                return this.renderShare(scene, stateManager);
            default:
                return null;
        }
    }

    renderTextInput(scene, stateManager) {
        const group = document.createElement('div');
        group.className = 'form-group';

        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'form-input';
        input.placeholder = scene.placeholder || '';
        input.value = stateManager.getStateValue(scene.stateKey) || '';

        input.addEventListener('input', (e) => {
            stateManager.updateState(scene.stateKey, e.target.value);
        });

        group.appendChild(input);
        return group;
    }

    renderTextarea(scene, stateManager) {
        const group = document.createElement('div');
        group.className = 'form-group';

        const textarea = document.createElement('textarea');
        textarea.className = 'form-textarea';
        textarea.placeholder = scene.placeholder || '';
        textarea.value = stateManager.getStateValue(scene.stateKey) || '';

        textarea.addEventListener('input', (e) => {
            stateManager.updateState(scene.stateKey, e.target.value);
        });

        group.appendChild(textarea);
        return group;
    }

    renderOptions(scene, stateManager) {
        const container = document.createElement('div');
        container.className = 'options-group';

        const currentValue = stateManager.getStateValue(scene.stateKey);

        scene.options.forEach(option => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `option-btn ${currentValue === option.value ? 'selected' : ''}`;
            btn.textContent = option.label;

            btn.addEventListener('click', () => {
                // Remove selected from all buttons
                container.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                stateManager.updateState(scene.stateKey, option.value);
            });

            container.appendChild(btn);
        });

        // Add tooltip below options if exists
        if (scene.tooltip) {
            const tooltipInfo = document.createElement('div');
            tooltipInfo.style.marginTop = '1rem';
            tooltipInfo.style.fontSize = '0.9rem';
            tooltipInfo.style.color = 'var(--text-secondary)';
            tooltipInfo.style.fontStyle = 'italic';
            tooltipInfo.textContent = `ℹ️ ${scene.tooltip}`;
            container.appendChild(tooltipInfo);
        }

        return container;
    }

    renderSlider(scene, stateManager) {
        const container = document.createElement('div');
        container.className = 'slider-container';

        const slider = document.createElement('input');
        slider.type = 'range';
        slider.className = 'slider';
        slider.min = scene.min || 0;
        slider.max = scene.max || 100;
        slider.value = stateManager.getStateValue(scene.stateKey) || 50;

        const labels = document.createElement('div');
        labels.className = 'slider-labels';
        labels.innerHTML = `<span>${scene.leftLabel || 'Try everything'}</span><span>${scene.rightLabel || 'Focus on comfort'}</span>`;

        slider.addEventListener('input', (e) => {
            stateManager.updateState(scene.stateKey, parseInt(e.target.value));
        });

        container.appendChild(slider);
        container.appendChild(labels);
        return container;
    }

    renderDecisionMakerForm(scene, stateManager) {
        const container = document.createElement('div');
        container.className = 'form-group';

        // Add tooltip info if exists
        if (scene.tooltip) {
            const tooltipInfo = document.createElement('div');
            tooltipInfo.style.marginBottom = '1.5rem';
            tooltipInfo.style.padding = '1rem';
            tooltipInfo.style.background = 'var(--background)';
            tooltipInfo.style.borderRadius = '6px';
            tooltipInfo.style.fontSize = '0.9rem';
            tooltipInfo.style.color = 'var(--text-secondary)';
            tooltipInfo.innerHTML = `💡 <strong>Tip:</strong> ${scene.tooltip}`;
            container.appendChild(tooltipInfo);
        }

        const fields = [
            { key: 'name', label: 'Name', type: 'text' },
            { key: 'relationship', label: 'Relationship', type: 'text' },
            { key: 'phone', label: 'Phone Number', type: 'tel' }
        ];

        fields.forEach(field => {
            const group = document.createElement('div');
            group.className = 'form-group';
            group.style.marginBottom = '1.5rem';

            const label = document.createElement('label');
            label.className = 'form-label';
            label.textContent = field.label;

            const input = document.createElement('input');
            input.type = field.type;
            input.className = 'form-input';
            const stateKey = `${scene.stateKey}.${field.key}`;
            input.value = stateManager.getStateValue(stateKey) || '';

            input.addEventListener('input', (e) => {
                stateManager.updateState(stateKey, e.target.value);
            });

            group.appendChild(label);
            group.appendChild(input);
            container.appendChild(group);
        });

        return container;
    }

    renderSummary(scene, stateManager) {
        const container = document.createElement('div');
        container.className = 'summary-box';

        const summary = stateManager.generateSummary();
        let hasContent = false;

        // Add summary items based on what's been filled
        if (summary.lifeMeaning) {
            container.appendChild(this.createSummaryItem('What brings life meaning', summary.lifeMeaning));
            hasContent = true;
        }
        if (summary.tooMuch) {
            container.appendChild(this.createSummaryItem('What would feel like too much', summary.tooMuch));
            hasContent = true;
        }
        if (summary.decisionMaker && summary.decisionMaker.name) {
            container.appendChild(this.createSummaryItem('Decision Maker', `${summary.decisionMaker.name} (${summary.decisionMaker.relationship})`));
            hasContent = true;
        }
        if (summary.backupDecisionMaker && summary.backupDecisionMaker.name) {
            container.appendChild(this.createSummaryItem('Backup Decision Maker', `${summary.backupDecisionMaker.name} (${summary.backupDecisionMaker.relationship})`));
            hasContent = true;
        }
        if (summary.messageToDecisionMaker) {
            container.appendChild(this.createSummaryItem('Message to Decision Maker', summary.messageToDecisionMaker));
            hasContent = true;
        }
        if (summary.cprPreference) {
            container.appendChild(this.createSummaryItem('CPR Preference', this.formatPreference(summary.cprPreference)));
            hasContent = true;
        }
        if (summary.ventilatorPreference) {
            container.appendChild(this.createSummaryItem('Ventilator Preference', this.formatPreference(summary.ventilatorPreference)));
            hasContent = true;
        }
        if (summary.nutritionPreference) {
            container.appendChild(this.createSummaryItem('Nutrition Preference', this.formatPreference(summary.nutritionPreference)));
            hasContent = true;
        }
        if (summary.generalCareApproach !== undefined) {
            const approach = summary.generalCareApproach < 33 ? 'Try everything' : 
                           summary.generalCareApproach > 66 ? 'Focus on comfort' : 'Balanced approach';
            container.appendChild(this.createSummaryItem('General Care Approach', approach));
            hasContent = true;
        }
        if (summary.organDonation) {
            container.appendChild(this.createSummaryItem('Organ Donation', this.formatPreference(summary.organDonation)));
            hasContent = true;
        }

        if (!hasContent) {
            const emptyMsg = document.createElement('p');
            emptyMsg.style.color = 'var(--text-secondary)';
            emptyMsg.style.fontStyle = 'italic';
            emptyMsg.textContent = 'Your summary will appear here as you complete the questions.';
            container.appendChild(emptyMsg);
        }

        return container;
    }

    createSummaryItem(label, value) {
        const item = document.createElement('div');
        item.className = 'summary-item';

        const labelEl = document.createElement('div');
        labelEl.className = 'summary-label';
        labelEl.textContent = label;

        const valueEl = document.createElement('div');
        valueEl.className = 'summary-value';
        valueEl.textContent = value;

        item.appendChild(labelEl);
        item.appendChild(valueEl);
        return item;
    }

    formatPreference(pref) {
        const map = {
            'yes': 'Yes',
            'no': 'No',
            'unsure': 'Unsure'
        };
        return map[pref] || pref;
    }

    renderShare(scene, stateManager) {
        const container = document.createElement('div');
        container.className = 'options-group';

        const shareOptions = [
            { label: 'Doctor', value: 'doctor' },
            { label: 'Decision Maker', value: 'decisionMaker' },
            { label: 'Family', value: 'family' },
            { label: 'Email Myself', value: 'email' }
        ];

        shareOptions.forEach(option => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'option-btn';
            btn.textContent = option.label;

            btn.addEventListener('click', () => {
                alert(`Sharing with ${option.label} would be implemented here.`);
            });

            container.appendChild(btn);
        });

        return container;
    }

    createTooltip(text) {
        const tooltip = document.createElement('span');
        tooltip.className = 'tooltip';
        
        const icon = document.createElement('span');
        icon.className = 'tooltip-icon';
        icon.textContent = '?';
        
        const content = document.createElement('span');
        content.className = 'tooltip-content';
        content.textContent = text;
        
        tooltip.appendChild(icon);
        tooltip.appendChild(content);
        
        return tooltip;
    }
}
