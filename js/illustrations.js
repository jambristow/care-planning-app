// Gentle, pamphlet-style illustrations for the care planning app

export const illustrations = {
    // Module 1: Engage & Reflect
    welcome: `
        <svg viewBox="0 0 200 150" class="illustration" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style="stop-color:#E8F0E8;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#F5F8F5;stop-opacity:1" />
                </linearGradient>
            </defs>
            <!-- Sky -->
            <rect width="200" height="150" fill="url(#skyGrad)"/>
            <!-- Trees in background -->
            <path d="M 30 100 Q 30 60, 50 60 Q 50 40, 30 40 Q 30 20, 50 20 Q 50 10, 30 10 L 30 100 Z" fill="#8FB394" opacity="0.3"/>
            <path d="M 170 100 Q 170 60, 150 60 Q 150 40, 170 40 Q 170 20, 150 20 Q 150 10, 170 10 L 170 100 Z" fill="#8FB394" opacity="0.3"/>
            <!-- Ground -->
            <ellipse cx="100" cy="130" rx="120" ry="30" fill="#D4A574" opacity="0.2"/>
            <!-- Person sitting peacefully -->
            <circle cx="100" cy="80" r="12" fill="#6B8E6F" opacity="0.6"/>
            <ellipse cx="100" cy="95" rx="15" ry="20" fill="#6B8E6F" opacity="0.6"/>
            <path d="M 85 95 L 85 110 M 115 95 L 115 110" stroke="#6B8E6F" stroke-width="2" opacity="0.6" stroke-linecap="round"/>
        </svg>
    `,
    
    reflection: `
        <svg viewBox="0 0 200 150" class="illustration" xmlns="http://www.w3.org/2000/svg">
            <!-- Person reading/reflecting -->
            <circle cx="100" cy="60" r="15" fill="#8FB394" opacity="0.5"/>
            <ellipse cx="100" cy="85" rx="18" ry="25" fill="#8FB394" opacity="0.5"/>
            <!-- Book -->
            <rect x="75" y="90" width="50" height="35" rx="2" fill="#D4A574" opacity="0.4"/>
            <line x1="100" y1="90" x2="100" y2="125" stroke="#6B8E6F" stroke-width="1.5" opacity="0.3"/>
            <!-- Thought bubbles -->
            <circle cx="130" cy="40" r="8" fill="#E8F0E8" opacity="0.6"/>
            <circle cx="145" cy="30" r="6" fill="#E8F0E8" opacity="0.6"/>
            <circle cx="155" cy="20" r="4" fill="#E8F0E8" opacity="0.6"/>
        </svg>
    `,
    
    family: `
        <svg viewBox="0 0 200 150" class="illustration" xmlns="http://www.w3.org/2000/svg">
            <!-- Two people together -->
            <!-- Person 1 -->
            <circle cx="80" cy="70" r="12" fill="#6B8E6F" opacity="0.5"/>
            <ellipse cx="80" cy="90" rx="14" ry="20" fill="#6B8E6F" opacity="0.5"/>
            <path d="M 70 90 L 70 105 M 90 90 L 90 105" stroke="#6B8E6F" stroke-width="2" opacity="0.5" stroke-linecap="round"/>
            <!-- Person 2 -->
            <circle cx="120" cy="70" r="12" fill="#8FB394" opacity="0.5"/>
            <ellipse cx="120" cy="90" rx="14" ry="20" fill="#8FB394" opacity="0.5"/>
            <path d="M 110 90 L 110 105 M 130 90 L 130 105" stroke="#8FB394" stroke-width="2" opacity="0.5" stroke-linecap="round"/>
            <!-- Connection/heart -->
            <path d="M 95 85 Q 100 80, 105 85 Q 100 90, 95 85" fill="#D4A574" opacity="0.4"/>
        </svg>
    `,
    
    // Module 2: Decision Maker
    decisionMaker: `
        <svg viewBox="0 0 200 150" class="illustration" xmlns="http://www.w3.org/2000/svg">
            <!-- Person with gentle glow/halo -->
            <circle cx="100" cy="75" r="25" fill="#E8F0E8" opacity="0.4"/>
            <circle cx="100" cy="60" r="14" fill="#6B8E6F" opacity="0.6"/>
            <ellipse cx="100" cy="85" rx="18" ry="25" fill="#6B8E6F" opacity="0.6"/>
            <path d="M 85 85 L 85 105 M 115 85 L 115 105" stroke="#6B8E6F" stroke-width="2.5" opacity="0.6" stroke-linecap="round"/>
            <!-- Hand extended -->
            <ellipse cx="125" cy="90" rx="8" ry="12" fill="#8FB394" opacity="0.5" transform="rotate(20 125 90)"/>
        </svg>
    `,
    
    trust: `
        <svg viewBox="0 0 200 150" class="illustration" xmlns="http://www.w3.org/2000/svg">
            <!-- Two people, one supporting the other -->
            <!-- Person being supported -->
            <circle cx="90" cy="75" r="12" fill="#8FB394" opacity="0.5"/>
            <ellipse cx="90" cy="95" rx="14" ry="20" fill="#8FB394" opacity="0.5"/>
            <!-- Supporting person -->
            <circle cx="130" cy="70" r="12" fill="#6B8E6F" opacity="0.6"/>
            <ellipse cx="130" cy="90" rx="14" ry="20" fill="#6B8E6F" opacity="0.6"/>
            <!-- Supporting arm -->
            <ellipse cx="105" cy="85" rx="6" ry="15" fill="#D4A574" opacity="0.4" transform="rotate(45 105 85)"/>
        </svg>
    `,
    
    // Module 3: Medical
    medicalCare: `
        <svg viewBox="0 0 200 150" class="illustration" xmlns="http://www.w3.org/2000/svg">
            <!-- Gentle medical scene - person in bed with care -->
            <rect x="60" y="100" width="80" height="30" rx="5" fill="#E8F0E8" opacity="0.4"/>
            <circle cx="100" cy="85" r="12" fill="#8FB394" opacity="0.5"/>
            <ellipse cx="100" cy="105" rx="15" ry="20" fill="#8FB394" opacity="0.5"/>
            <!-- Caregiver -->
            <circle cx="140" cy="70" r="10" fill="#6B8E6F" opacity="0.5"/>
            <ellipse cx="140" cy="85" rx="12" ry="18" fill="#6B8E6F" opacity="0.5"/>
            <!-- Gentle touch -->
            <path d="M 125 90 Q 130 85, 135 90" stroke="#D4A574" stroke-width="2" opacity="0.4" fill="none" stroke-linecap="round"/>
        </svg>
    `,
    
    comfort: `
        <svg viewBox="0 0 200 150" class="illustration" xmlns="http://www.w3.org/2000/svg">
            <!-- Person at peace -->
            <circle cx="100" cy="70" r="14" fill="#8FB394" opacity="0.5"/>
            <ellipse cx="100" cy="95" rx="16" ry="22" fill="#8FB394" opacity="0.5"/>
            <!-- Gentle smile -->
            <path d="M 92 75 Q 100 78, 108 75" stroke="#6B8E6F" stroke-width="1.5" opacity="0.4" fill="none" stroke-linecap="round"/>
            <!-- Comforting elements - soft shapes -->
            <circle cx="70" cy="60" r="20" fill="#E8F0E8" opacity="0.3"/>
            <circle cx="130" cy="60" r="20" fill="#E8F0E8" opacity="0.3"/>
        </svg>
    `,
    
    // Module 4: Values
    values: `
        <svg viewBox="0 0 200 150" class="illustration" xmlns="http://www.w3.org/2000/svg">
            <!-- Person with heart/values -->
            <circle cx="100" cy="65" r="13" fill="#6B8E6F" opacity="0.5"/>
            <ellipse cx="100" cy="90" rx="16" ry="22" fill="#6B8E6F" opacity="0.5"/>
            <!-- Heart symbol -->
            <path d="M 100 100 Q 85 90, 85 105 Q 85 115, 100 125 Q 115 115, 115 105 Q 115 90, 100 100" fill="#D4A574" opacity="0.4"/>
            <!-- Small symbols around -->
            <circle cx="70" cy="80" r="8" fill="#8FB394" opacity="0.3"/>
            <circle cx="130" cy="80" r="8" fill="#8FB394" opacity="0.3"/>
        </svg>
    `,
    
    // Module 5: Completion
    completion: `
        <svg viewBox="0 0 200 150" class="illustration" xmlns="http://www.w3.org/2000/svg">
            <!-- Person with document/peace -->
            <circle cx="100" cy="70" r="13" fill="#6B8E6F" opacity="0.6"/>
            <ellipse cx="100" cy="92" rx="16" ry="22" fill="#6B8E6F" opacity="0.6"/>
            <!-- Document -->
            <rect x="75" y="100" width="50" height="35" rx="2" fill="#E8F0E8" opacity="0.5" stroke="#8FB394" stroke-width="1.5" opacity="0.3"/>
            <line x1="85" y1="110" x2="115" y2="110" stroke="#6B8E6F" stroke-width="1" opacity="0.3"/>
            <line x1="85" y1="118" x2="110" y2="118" stroke="#6B8E6F" stroke-width="1" opacity="0.3"/>
            <!-- Checkmark -->
            <path d="M 90 125 L 95 130 L 105 120" stroke="#6B8E6F" stroke-width="2" opacity="0.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
    `,
    
    gratitude: `
        <svg viewBox="0 0 200 150" class="illustration" xmlns="http://www.w3.org/2000/svg">
            <!-- Two people, hands together -->
            <!-- Person 1 -->
            <circle cx="80" cy="75" r="12" fill="#8FB394" opacity="0.5"/>
            <ellipse cx="80" cy="95" rx="14" ry="20" fill="#8FB394" opacity="0.5"/>
            <!-- Person 2 -->
            <circle cx="120" cy="75" r="12" fill="#6B8E6F" opacity="0.6"/>
            <ellipse cx="120" cy="95" rx="14" ry="20" fill="#6B8E6F" opacity="0.6"/>
            <!-- Hands together -->
            <ellipse cx="95" cy="100" rx="6" ry="10" fill="#D4A574" opacity="0.4" transform="rotate(-20 95 100)"/>
            <ellipse cx="105" cy="100" rx="6" ry="10" fill="#D4A574" opacity="0.4" transform="rotate(20 105 100)"/>
            <!-- Gentle rays/light -->
            <path d="M 100 50 L 95 40 M 100 50 L 105 40 M 100 50 L 100 35" stroke="#E8F0E8" stroke-width="1.5" opacity="0.4" stroke-linecap="round"/>
        </svg>
    `
};
