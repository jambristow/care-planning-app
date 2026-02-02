import { SceneManager } from './sceneManager.js';
import { scenes } from './scenes.js';
import { StateManager } from './stateManager.js';

class App {
    constructor() {
        this.sceneManager = new SceneManager();
        this.stateManager = new StateManager();
        this.currentSceneIndex = 0;
        this.totalScenes = scenes.length;
        
        this.init();
    }

    init() {
        this.setupNavigation();
        this.loadScene(0);
        this.updateProgress();
    }

    setupNavigation() {
        const continueBtn = document.getElementById('continueBtn');
        const backBtn = document.getElementById('backBtn');

        continueBtn.addEventListener('click', () => {
            if (this.currentSceneIndex === this.totalScenes - 1) {
                this.stateManager.exportToPDF();
            } else {
                this.nextScene();
            }
        });
        backBtn.addEventListener('click', () => this.previousScene());
    }

    loadScene(index) {
        if (index < 0 || index >= this.totalScenes) return;

        this.currentSceneIndex = index;
        const scene = scenes[index];
        const sceneContainer = document.getElementById('sceneContainer');
        
        sceneContainer.innerHTML = '';
        sceneContainer.appendChild(this.sceneManager.renderScene(scene, this.stateManager));
        
        this.updateNavigation();
        this.updateProgress();
    }

    nextScene() {
        if (this.currentSceneIndex < this.totalScenes - 1) {
            this.loadScene(this.currentSceneIndex + 1);
        }
    }

    previousScene() {
        if (this.currentSceneIndex > 0) {
            this.loadScene(this.currentSceneIndex - 1);
        }
    }

    updateNavigation() {
        const backBtn = document.getElementById('backBtn');
        const continueBtn = document.getElementById('continueBtn');
        
        backBtn.style.display = this.currentSceneIndex > 0 ? 'block' : 'none';
        
        if (this.currentSceneIndex === this.totalScenes - 1) {
            continueBtn.textContent = 'Download & Complete';
        } else {
            continueBtn.textContent = 'Continue';
        }
    }

    updateProgress() {
        const progress = ((this.currentSceneIndex + 1) / this.totalScenes) * 100;
        document.getElementById('progressBar').style.width = `${progress}%`;
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new App();
});
