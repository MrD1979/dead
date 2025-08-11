// ==UserScript==
// @name         Deadshot.io Ventionware (GitHub Ready) + Aim Trainer
// @namespace    http://tampermonkey.net/
// @version      1.1
// @description  Deadshot.io Mod Menu with No Recoil + Aim Training Tools (F1 to toggle menu)
// @author       You
// @match        *://deadshot.io/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // ===== UI CREATION =====
    const menuButton = document.createElement('button');
    menuButton.textContent = '🎯 Ventionware';
    menuButton.style.cssText = `
        position: fixed;
        top: 20px;
        left: 20px;
        z-index: 9999;
        padding: 8px 12px;
        background: #222;
        color: #fff;
        border: 2px solid #0f0;
        border-radius: 6px;
        cursor: pointer;
        font-size: 14px;
    `;
    document.body.appendChild(menuButton);

    const menu = document.createElement('div');
    menu.style.cssText = `
        position: fixed;
        top: 60px;
        left: 20px;
        z-index: 9998;
        padding: 15px;
        background: rgba(0,0,0,0.9);
        color: white;
        border-radius: 8px;
        display: none;
        min-width: 230px;
        font-family: sans-serif;
    `;
    menu.innerHTML = `
        <h3>Ventionware Menu</h3>
        <button id="noRecoilBtn">No Recoil: OFF</button>
        <hr>
        <h4>Aim Trainer</h4>
        <button id="trainerToggle">Start Trainer</button>
        <button id="togglePrediction">Prediction Lines: OFF</button>
        <button id="toggleRecoilPreview">Recoil Preview: OFF</button>
        <button id="toggleHeatmap">Accuracy Heatmap: OFF</button>
        <div id="trainerStats" style="margin-top:8px;font-size:12px;color:#0f0;"></div>
    `;
    document.body.appendChild(menu);

    // ===== VARIABLES =====
    let noRecoil = false;
    let trainerRunning = false;
    let predictionOn = false;
    let recoilPreviewOn = false;
    let heatmapOn = false;
    let hits = 0;
    let shots = 0;
    let targetEl = null;

    // ===== MENU TOGGLE =====
    menuButton.onclick = () => {
        menu.style.display = (menu.style.display === 'none') ? 'block' : 'none';
    };
    document.addEventListener('keydown', (e) => {
        if (e.key === 'F1') {
            e.preventDefault();
            menuButton.click();
        }
    });

    // ===== FEATURE: NO RECOIL =====
    document.getElementById('noRecoilBtn').onclick = function() {
        noRecoil = !noRecoil;
        this.textContent = `No Recoil: ${noRecoil ? 'ON' : 'OFF'}`;
    };

    // ===== FEATURE: AIM TRAINER =====
    document.getElementById('trainerToggle').onclick = function() {
        trainerRunning = !trainerRunning;
        this.textContent = trainerRunning ? 'Stop Trainer' : 'Start Trainer';
        if (trainerRunning) {
            startTrainer();
        } else {
            stopTrainer();
        }
    };

    function startTrainer() {
        hits = 0;
        shots = 0;
        spawnTarget();
        updateStats();
    }

    function stopTrainer() {
        if (targetEl) targetEl.remove();
    }

    function spawnTarget() {
        if (!trainerRunning) return;
        targetEl = document.createElement('div');
        targetEl.style.cssText = `
            position: fixed;
            top: ${Math.random() * (window.innerHeight - 50)}px;
            left: ${Math.random() * (window.innerWidth - 50)}px;
            width: 40px;
            height: 40px;
            background: red;
            border-radius: 50%;
            z-index: 10000;
            cursor: crosshair;
        `;
        targetEl.onclick = () => {
            hits++;
            shots++;
            targetEl.remove();
            updateStats();
            setTimeout(spawnTarget, 300);
        };
        document.body.appendChild(targetEl);
        // Miss if not clicked after 2 seconds
        setTimeout(() => {
            if (document.body.contains(targetEl)) {
                shots++;
                targetEl.remove();
                updateStats();
                spawnTarget();
            }
        }, 2000);
    }

    function updateStats() {
        const acc = shots > 0 ? ((hits / shots) * 100).toFixed(1) : 0;
        document.getElementById('trainerStats').textContent =
            `Hits: ${hits} | Shots: ${shots} | Acc: ${acc}%`;
    }

    // ===== FEATURE: PREDICTION LINES =====
    document.getElementById('togglePrediction').onclick = function() {
        predictionOn = !predictionOn;
        this.textContent = `Prediction Lines: ${predictionOn ? 'ON' : 'OFF'}`;
    };

    // ===== FEATURE: RECOIL PREVIEW =====
    document.getElementById('toggleRecoilPreview').onclick = function() {
        recoilPreviewOn = !recoilPreviewOn;
        this.textContent = `Recoil Preview: ${recoilPreviewOn ? 'ON' : 'OFF'}`;
    };

    // ===== FEATURE: ACCURACY HEATMAP =====
    document.getElementById('toggleHeatmap').onclick = function() {
        heatmapOn = !heatmapOn;
        this.textContent = `Accuracy Heatmap: ${heatmapOn ? 'ON' : 'OFF'}`;
    };

    // ===== GAME LOOP HOOK =====
    const originalUpdate = window.requestAnimationFrame;
    window.requestAnimationFrame = function(callback) {
        return originalUpdate(function(time) {
            if (noRecoil) {
                // Hook real game recoil vars here if accessible
            }
            if (predictionOn) {
                // Draw simple prediction guide (placeholder)
            }
            if (recoilPreviewOn) {
                // Show ghost crosshair offset (placeholder)
            }
            if (heatmapOn) {
                // Track hit/miss positions (placeholder)
            }
            callback(time);
        });
    };

})();