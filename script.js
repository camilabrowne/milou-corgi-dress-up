// MILOU THE CORGI DRESS-UP GAME! 🐕✨

// Neopet-style Corgi - drawn with smooth curves and gradients
function drawCorgiBase(ctx, centerX, centerY, scale = 1) {
    const s = scale;
    
    // Helper function for drawing with gradients
    function createGradient(x, y, radius, color1, color2) {
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        gradient.addColorStop(0, color1);
        gradient.addColorStop(1, color2);
        return gradient;
    }
    
    // Body (oval shape)
    ctx.fillStyle = createGradient(centerX, centerY + 20*s, 60*s, '#F4A460', '#D2691E');
    ctx.beginPath();
    ctx.ellipse(centerX, centerY + 20*s, 45*s, 35*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    
    // Body outline
    ctx.strokeStyle = '#8B4513';
    ctx.lineWidth = 2*s;
    ctx.stroke();
    
    // Head (larger oval)
    ctx.fillStyle = createGradient(centerX, centerY - 15*s, 50*s, '#F4A460', '#D2691E');
    ctx.beginPath();
    ctx.ellipse(centerX, centerY - 15*s, 40*s, 35*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    
    // Ears (triangular, floppy)
    // Left ear
    ctx.fillStyle = createGradient(centerX - 25*s, centerY - 35*s, 20*s, '#D2691E', '#8B4513');
    ctx.beginPath();
    ctx.ellipse(centerX - 25*s, centerY - 35*s, 15*s, 20*s, -0.3, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    
    // Right ear
    ctx.fillStyle = createGradient(centerX + 25*s, centerY - 35*s, 20*s, '#D2691E', '#8B4513');
    ctx.beginPath();
    ctx.ellipse(centerX + 25*s, centerY - 35*s, 15*s, 20*s, 0.3, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    
    // Inner ears (pink)
    ctx.fillStyle = '#FFB6C1';
    ctx.beginPath();
    ctx.ellipse(centerX - 25*s, centerY - 35*s, 8*s, 12*s, -0.3, 0, 2 * Math.PI);
    ctx.fill();
    
    ctx.beginPath();
    ctx.ellipse(centerX + 25*s, centerY - 35*s, 8*s, 12*s, 0.3, 0, 2 * Math.PI);
    ctx.fill();
    
    // Snout (smaller oval)
    ctx.fillStyle = createGradient(centerX, centerY - 5*s, 20*s, '#F5DEB3', '#DEB887');
    ctx.beginPath();
    ctx.ellipse(centerX, centerY - 5*s, 18*s, 12*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = '#8B4513';
    ctx.lineWidth = 1.5*s;
    ctx.stroke();
    
    // Nose (black triangle)
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.moveTo(centerX, centerY - 12*s);
    ctx.lineTo(centerX - 6*s, centerY - 2*s);
    ctx.lineTo(centerX + 6*s, centerY - 2*s);
    ctx.closePath();
    ctx.fill();
    
    // Mouth (curved line)
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2*s;
    ctx.beginPath();
    ctx.arc(centerX, centerY - 2*s, 8*s, 0.2, Math.PI - 0.2);
    ctx.stroke();
    
    // Eyes (large, expressive Neopet-style)
    // Left eye white
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(centerX - 15*s, centerY - 20*s, 12*s, 15*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 1*s;
    ctx.stroke();
    
    // Right eye white
    ctx.beginPath();
    ctx.ellipse(centerX + 15*s, centerY - 20*s, 12*s, 15*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    
    // Left eye iris
    ctx.fillStyle = createGradient(centerX - 15*s, centerY - 20*s, 10*s, '#4169E1', '#191970');
    ctx.beginPath();
    ctx.ellipse(centerX - 15*s, centerY - 20*s, 8*s, 10*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    
    // Right eye iris
    ctx.beginPath();
    ctx.ellipse(centerX + 15*s, centerY - 20*s, 8*s, 10*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    
    // Left pupil
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.ellipse(centerX - 15*s, centerY - 18*s, 4*s, 6*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    
    // Right pupil
    ctx.beginPath();
    ctx.ellipse(centerX + 15*s, centerY - 18*s, 4*s, 6*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    
    // Eye highlights (sparkly Neopet style)
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(centerX - 12*s, centerY - 25*s, 3*s, 0, 2 * Math.PI);
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(centerX + 18*s, centerY - 25*s, 3*s, 0, 2 * Math.PI);
    ctx.fill();
    
    // Smaller highlights
    ctx.beginPath();
    ctx.arc(centerX - 18*s, centerY - 15*s, 1.5*s, 0, 2 * Math.PI);
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(centerX + 12*s, centerY - 15*s, 1.5*s, 0, 2 * Math.PI);
    ctx.fill();
    
    // Legs (short corgi legs!)
    ctx.fillStyle = createGradient(centerX - 25*s, centerY + 45*s, 15*s, '#F4A460', '#D2691E');
    // Front left leg
    ctx.beginPath();
    ctx.ellipse(centerX - 25*s, centerY + 45*s, 8*s, 15*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = '#8B4513';
    ctx.lineWidth = 1.5*s;
    ctx.stroke();
    
    // Front right leg
    ctx.beginPath();
    ctx.ellipse(centerX - 10*s, centerY + 45*s, 8*s, 15*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    
    // Back left leg
    ctx.beginPath();
    ctx.ellipse(centerX + 10*s, centerY + 45*s, 8*s, 15*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    
    // Back right leg
    ctx.beginPath();
    ctx.ellipse(centerX + 25*s, centerY + 45*s, 8*s, 15*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    
    // Paws (little ovals)
    ctx.fillStyle = '#8B4513';
    ctx.beginPath();
    ctx.ellipse(centerX - 25*s, centerY + 58*s, 6*s, 4*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    
    ctx.beginPath();
    ctx.ellipse(centerX - 10*s, centerY + 58*s, 6*s, 4*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    
    ctx.beginPath();
    ctx.ellipse(centerX + 10*s, centerY + 58*s, 6*s, 4*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    
    ctx.beginPath();
    ctx.ellipse(centerX + 25*s, centerY + 58*s, 6*s, 4*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    
    // Tail (fluffy and curved)
    ctx.fillStyle = createGradient(centerX + 40*s, centerY + 10*s, 20*s, '#F4A460', '#D2691E');
    ctx.beginPath();
    ctx.ellipse(centerX + 40*s, centerY + 10*s, 12*s, 18*s, 0.5, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = '#8B4513';
    ctx.lineWidth = 1.5*s;
    ctx.stroke();
    
    // Tail tip (white)
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(centerX + 45*s, centerY - 2*s, 6*s, 8*s, 0.5, 0, 2 * Math.PI);
    ctx.fill();
}

// Outfit definitions - now drawn as Neopet-style overlays
const outfits = {
    0: {
        name: "Natural Corgi",
        drawFunction: null // No overlay for naked corgi
    },
    1: {
        name: "Royal Crown",
        drawFunction: (ctx, centerX, centerY, scale) => {
            const s = scale;
            // Golden crown
            ctx.fillStyle = ctx.createRadialGradient(centerX, centerY - 60*s, 0, centerX, centerY - 60*s, 30*s);
            ctx.fillStyle.addColorStop(0, '#FFD700');
            ctx.fillStyle.addColorStop(1, '#B8860B');
            ctx.fillStyle = '#FFD700';
            
            // Crown base
            ctx.beginPath();
            ctx.ellipse(centerX, centerY - 50*s, 35*s, 8*s, 0, 0, 2 * Math.PI);
            ctx.fill();
            ctx.strokeStyle = '#B8860B';
            ctx.lineWidth = 2*s;
            ctx.stroke();
            
            // Crown spikes
            ctx.beginPath();
            ctx.moveTo(centerX - 25*s, centerY - 58*s);
            ctx.lineTo(centerX - 15*s, centerY - 75*s);
            ctx.lineTo(centerX - 5*s, centerY - 58*s);
            ctx.lineTo(centerX + 5*s, centerY - 80*s);
            ctx.lineTo(centerX + 15*s, centerY - 58*s);
            ctx.lineTo(centerX + 25*s, centerY - 75*s);
            ctx.lineTo(centerX + 35*s, centerY - 58*s);
            ctx.lineTo(centerX + 35*s, centerY - 42*s);
            ctx.lineTo(centerX - 35*s, centerY - 42*s);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            
            // Gems
            ctx.fillStyle = '#FF0000';
            ctx.beginPath();
            ctx.arc(centerX, centerY - 50*s, 4*s, 0, 2 * Math.PI);
            ctx.fill();
            
            ctx.fillStyle = '#0000FF';
            ctx.beginPath();
            ctx.arc(centerX - 20*s, centerY - 50*s, 3*s, 0, 2 * Math.PI);
            ctx.fill();
            
            ctx.beginPath();
            ctx.arc(centerX + 20*s, centerY - 50*s, 3*s, 0, 2 * Math.PI);
            ctx.fill();
        }
    },
    2: {
        name: "Fancy Top Hat",
        drawFunction: (ctx, centerX, centerY, scale) => {
            const s = scale;
            // Black top hat
            ctx.fillStyle = '#000000';
            
            // Hat brim
            ctx.beginPath();
            ctx.ellipse(centerX, centerY - 45*s, 40*s, 8*s, 0, 0, 2 * Math.PI);
            ctx.fill();
            
            // Hat body
            ctx.fillRect(centerX - 25*s, centerY - 90*s, 50*s, 45*s);
            
            // Hat top
            ctx.beginPath();
            ctx.ellipse(centerX, centerY - 90*s, 25*s, 6*s, 0, 0, 2 * Math.PI);
            ctx.fill();
            
            // Red band
            ctx.fillStyle = '#FF0000';
            ctx.fillRect(centerX - 25*s, centerY - 55*s, 50*s, 8*s);
        }
    },
    3: {
        name: "Super Hero Cape",
        drawFunction: (ctx, centerX, centerY, scale) => {
            const s = scale;
            // Red cape flowing behind
            ctx.fillStyle = ctx.createLinearGradient(centerX + 20*s, centerY, centerX + 80*s, centerY + 40*s);
            ctx.fillStyle.addColorStop(0, '#FF0000');
            ctx.fillStyle.addColorStop(1, '#8B0000');
            ctx.fillStyle = '#FF0000';
            
            ctx.beginPath();
            ctx.moveTo(centerX + 30*s, centerY - 10*s);
            ctx.quadraticCurveTo(centerX + 70*s, centerY + 10*s, centerX + 60*s, centerY + 50*s);
            ctx.quadraticCurveTo(centerX + 40*s, centerY + 60*s, centerX + 20*s, centerY + 40*s);
            ctx.quadraticCurveTo(centerX + 25*s, centerY + 20*s, centerX + 30*s, centerY - 10*s);
            ctx.fill();
            
            // Cape clasp
            ctx.fillStyle = '#FFD700';
            ctx.beginPath();
            ctx.arc(centerX + 25*s, centerY - 5*s, 4*s, 0, 2 * Math.PI);
            ctx.fill();
        }
    },
    4: {
        name: "Pirate Bandana",
        drawFunction: (ctx, centerX, centerY, scale) => {
            const s = scale;
            // Red bandana
            ctx.fillStyle = '#8B0000';
            ctx.beginPath();
            ctx.ellipse(centerX, centerY - 45*s, 45*s, 15*s, 0, 0, 2 * Math.PI);
            ctx.fill();
            
            // Bandana knot
            ctx.beginPath();
            ctx.ellipse(centerX + 35*s, centerY - 35*s, 8*s, 12*s, 0.5, 0, 2 * Math.PI);
            ctx.fill();
            
            // White skull pattern
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.arc(centerX - 10*s, centerY - 45*s, 4*s, 0, 2 * Math.PI);
            ctx.fill();
            
            ctx.beginPath();
            ctx.arc(centerX + 10*s, centerY - 45*s, 4*s, 0, 2 * Math.PI);
            ctx.fill();
            
            // Crossbones
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 2*s;
            ctx.beginPath();
            ctx.moveTo(centerX - 15*s, centerY - 40*s);
            ctx.lineTo(centerX + 15*s, centerY - 50*s);
            ctx.moveTo(centerX + 15*s, centerY - 40*s);
            ctx.lineTo(centerX - 15*s, centerY - 50*s);
            ctx.stroke();
        }
    },
    5: {
        name: "Rock Star Mohawk",
        drawFunction: (ctx, centerX, centerY, scale) => {
            const s = scale;
            // Colorful mohawk spikes
            const colors = ['#FF00FF', '#00FFFF', '#FFFF00', '#FF0080', '#80FF00'];
            
            for (let i = 0; i < 5; i++) {
                ctx.fillStyle = colors[i];
                const x = centerX - 20*s + (i * 10*s);
                const height = 25*s + Math.random() * 15*s;
                
                ctx.beginPath();
                ctx.moveTo(x, centerY - 45*s);
                ctx.lineTo(x - 5*s, centerY - 45*s - height);
                ctx.lineTo(x + 5*s, centerY - 45*s - height);
                ctx.closePath();
                ctx.fill();
                
                ctx.strokeStyle = '#000000';
                ctx.lineWidth = 1*s;
                ctx.stroke();
            }
        }
    },
    6: {
        name: "Rainbow Collar",
        drawFunction: (ctx, centerX, centerY, scale) => {
            const s = scale;
            // Rainbow collar around neck
            const colors = ['#FF0000', '#FF8000', '#FFFF00', '#00FF00', '#0000FF', '#8000FF'];
            
            for (let i = 0; i < colors.length; i++) {
                ctx.fillStyle = colors[i];
                ctx.beginPath();
                ctx.arc(centerX, centerY + 15*s, 35*s, (i * Math.PI / 3) - Math.PI/2, ((i + 1) * Math.PI / 3) - Math.PI/2);
                ctx.lineWidth = 8*s;
                ctx.strokeStyle = colors[i];
                ctx.stroke();
            }
            
            // Collar buckle
            ctx.fillStyle = '#FFD700';
            ctx.fillRect(centerX - 5*s, centerY + 45*s, 10*s, 6*s);
            ctx.strokeStyle = '#B8860B';
            ctx.lineWidth = 1*s;
            ctx.strokeRect(centerX - 5*s, centerY + 45*s, 10*s, 6*s);
        }
    },
    7: {
        name: "Christmas Hat",
        drawFunction: (ctx, centerX, centerY, scale) => {
            const s = scale;
            // Red Santa hat
            ctx.fillStyle = '#FF0000';
            ctx.beginPath();
            ctx.moveTo(centerX - 30*s, centerY - 45*s);
            ctx.quadraticCurveTo(centerX - 10*s, centerY - 85*s, centerX + 20*s, centerY - 70*s);
            ctx.quadraticCurveTo(centerX + 35*s, centerY - 60*s, centerX + 40*s, centerY - 45*s);
            ctx.lineTo(centerX + 30*s, centerY - 45*s);
            ctx.lineTo(centerX - 30*s, centerY - 45*s);
            ctx.fill();
            
            // White trim
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.ellipse(centerX, centerY - 45*s, 35*s, 4*s, 0, 0, 2 * Math.PI);
            ctx.fill();
            
            // Pom pom
            ctx.beginPath();
            ctx.arc(centerX + 35*s, centerY - 65*s, 6*s, 0, 2 * Math.PI);
            ctx.fill();
        }
    },
    8: {
        name: "Space Helmet",
        drawFunction: (ctx, centerX, centerY, scale) => {
            const s = scale;
            // Transparent space helmet
            ctx.fillStyle = 'rgba(192, 192, 192, 0.3)';
            ctx.strokeStyle = '#C0C0C0';
            ctx.lineWidth = 3*s;
            
            ctx.beginPath();
            ctx.arc(centerX, centerY - 20*s, 50*s, 0, 2 * Math.PI);
            ctx.fill();
            ctx.stroke();
            
            // Helmet reflections
            ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
            ctx.beginPath();
            ctx.ellipse(centerX - 20*s, centerY - 35*s, 15*s, 25*s, -0.3, 0, 2 * Math.PI);
            ctx.fill();
            
            // Antenna
            ctx.strokeStyle = '#C0C0C0';
            ctx.lineWidth = 2*s;
            ctx.beginPath();
            ctx.moveTo(centerX, centerY - 70*s);
            ctx.lineTo(centerX, centerY - 85*s);
            ctx.stroke();
            
            ctx.fillStyle = '#FF0000';
            ctx.beginPath();
            ctx.arc(centerX, centerY - 85*s, 3*s, 0, 2 * Math.PI);
            ctx.fill();
        }
    },
    9: {
        name: "Wizard Hat",
        drawFunction: (ctx, centerX, centerY, scale) => {
            const s = scale;
            // Purple wizard hat
            ctx.fillStyle = '#4B0082';
            ctx.beginPath();
            ctx.moveTo(centerX - 35*s, centerY - 45*s);
            ctx.lineTo(centerX, centerY - 95*s);
            ctx.lineTo(centerX + 35*s, centerY - 45*s);
            ctx.closePath();
            ctx.fill();
            
            ctx.strokeStyle = '#2E0854';
            ctx.lineWidth = 2*s;
            ctx.stroke();
            
            // Hat brim
            ctx.beginPath();
            ctx.ellipse(centerX, centerY - 45*s, 40*s, 8*s, 0, 0, 2 * Math.PI);
            ctx.fill();
            ctx.stroke();
            
            // Golden stars
            ctx.fillStyle = '#FFD700';
            const stars = [
                {x: centerX - 10*s, y: centerY - 70*s},
                {x: centerX + 15*s, y: centerY - 60*s},
                {x: centerX - 5*s, y: centerY - 55*s}
            ];
            
            stars.forEach(star => {
                ctx.beginPath();
                ctx.moveTo(star.x, star.y - 4*s);
                ctx.lineTo(star.x + 2*s, star.y + 2*s);
                ctx.lineTo(star.x - 3*s, star.y - 1*s);
                ctx.lineTo(star.x + 3*s, star.y - 1*s);
                ctx.lineTo(star.x - 2*s, star.y + 2*s);
                ctx.closePath();
                ctx.fill();
            });
        }
    }
};

// Multiplayer Game state
let player1Outfit = 0;
let player2Outfit = 0;
let player1Canvas, player1Ctx;
let player2Canvas, player2Ctx;

// Initialize the multiplayer game
document.addEventListener('DOMContentLoaded', () => {
    // Set up canvases
    player1Canvas = document.getElementById('player1Canvas');
    player1Ctx = player1Canvas.getContext('2d');
    player1Ctx.imageSmoothingEnabled = false;
    
    player2Canvas = document.getElementById('player2Canvas');
    player2Ctx = player2Canvas.getContext('2d');
    player2Ctx.imageSmoothingEnabled = false;
    
    // Draw initial corgis
    drawCorgi(1);
    drawCorgi(2);
    
    // Set up outfit buttons
    setupOutfitButtons();
    
    // Set up battle button
    setupBattleButton();
    
    // Add some fun console messages
    console.log('🐕🐕 MULTIPLAYER CORGI FASHION BATTLE! 🐕🐕');
    console.log('👔 Player 1: Milou vs Player 2: Biscuit! 👔');
    console.log('🎮 Use Q-P keys for Player 1, A-; keys for Player 2! 🎮');
});

function setupOutfitButtons() {
    // Player 1 buttons
    const player1Buttons = document.querySelectorAll('.player1-btn');
    player1Buttons.forEach((button, index) => {
        button.addEventListener('click', () => {
            // Remove active class from all player 1 buttons
            player1Buttons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Change outfit
            player1Outfit = index;
            drawCorgi(1);
            updateOutfitName(1);
            
            console.log(`🎭 Player 1 (Milou) is now wearing: ${outfits[index].name}!`);
        });
    });
    
    // Player 2 buttons
    const player2Buttons = document.querySelectorAll('.player2-btn');
    player2Buttons.forEach((button, index) => {
        button.addEventListener('click', () => {
            // Remove active class from all player 2 buttons
            player2Buttons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Change outfit
            player2Outfit = index;
            drawCorgi(2);
            updateOutfitName(2);
            
            console.log(`🎭 Player 2 (Biscuit) is now wearing: ${outfits[index].name}!`);
        });
    });
    
    // Set initial active buttons
    player1Buttons[0].classList.add('active');
    player2Buttons[0].classList.add('active');
}

function setupBattleButton() {
    const battleButton = document.getElementById('randomBattle');
    battleButton.addEventListener('click', () => {
        // Random outfits for both players
        const randomOutfit1 = Math.floor(Math.random() * 10);
        const randomOutfit2 = Math.floor(Math.random() * 10);
        
        // Update outfits
        player1Outfit = randomOutfit1;
        player2Outfit = randomOutfit2;
        
        // Update button states
        document.querySelectorAll('.player1-btn').forEach((btn, index) => {
            btn.classList.toggle('active', index === randomOutfit1);
        });
        
        document.querySelectorAll('.player2-btn').forEach((btn, index) => {
            btn.classList.toggle('active', index === randomOutfit2);
        });
        
        // Redraw both corgis
        drawCorgi(1);
        drawCorgi(2);
        updateOutfitName(1);
        updateOutfitName(2);
        
        // Battle announcement
        console.log(`⚔️ RANDOM BATTLE! Milou: ${outfits[randomOutfit1].name} vs Biscuit: ${outfits[randomOutfit2].name}!`);
        
        // Show battle result after a delay
        setTimeout(() => {
            const winner = Math.random() < 0.5 ? 1 : 2;
            const winnerName = winner === 1 ? 'Milou' : 'Biscuit';
            const statusText = document.querySelector('.status-text');
            statusText.textContent = `🏆 ${winnerName.toUpperCase()} WINS! 🏆`;
            
            // Reset after 3 seconds
            setTimeout(() => {
                statusText.textContent = 'FASHION BATTLE!';
            }, 3000);
        }, 1000);
    });
}

function drawCorgi(player) {
    const canvas = player === 1 ? player1Canvas : player2Canvas;
    const ctx = player === 1 ? player1Ctx : player2Ctx;
    const outfit = player === 1 ? player1Outfit : player2Outfit;
    
    // Clear canvas with starry background
    ctx.fillStyle = '#000022';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add some sparkles
    addSparkles(ctx, canvas);
    
    // Draw the Neopet-style corgi
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    
    // Draw base corgi with slight variation for Player 2
    if (player === 2) {
        drawCorgiBase(ctx, centerX, centerY, 1.0, true); // Slightly different for Biscuit
    } else {
        drawCorgiBase(ctx, centerX, centerY, 1.0);
    }
    
    // Draw outfit overlay if exists
    const outfitData = outfits[outfit];
    if (outfitData.drawFunction) {
        outfitData.drawFunction(ctx, centerX, centerY, 1.0);
    }
}

function drawOutfitOverlay(overlay, baseX, baseY, pixelSize) {
    const pattern = overlay.pattern;
    const colors = overlay.colors;
    const offsetY = overlay.offsetY || 0;
    
    for (let y = 0; y < pattern.length; y++) {
        for (let x = 0; x < pattern[y].length; x++) {
            const colorIndex = pattern[y][x];
            if (colorIndex < colors.length && colorIndex !== 0) {
                ctx.fillStyle = colors[colorIndex];
                ctx.fillRect(
                    baseX + x * pixelSize, 
                    baseY + (y + offsetY) * pixelSize, 
                    pixelSize, 
                    pixelSize
                );
                
                // Add pixel border
                ctx.strokeStyle = '#222222';
                ctx.lineWidth = 0.5;
                ctx.strokeRect(
                    baseX + x * pixelSize, 
                    baseY + (y + offsetY) * pixelSize, 
                    pixelSize, 
                    pixelSize
                );
            }
        }
    }
}

function addSparkles(ctx, canvas) {
    const sparkleCount = 8;
    for (let i = 0; i < sparkleCount; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const size = Math.random() * 2 + 1;
        
        ctx.fillStyle = `hsl(${Math.random() * 360}, 100%, 80%)`;
        ctx.fillRect(x, y, size, size);
        
        // Add cross sparkle
        if (Math.random() > 0.5) {
            ctx.fillRect(x - size, y + size/2, size * 3, 0.5);
            ctx.fillRect(x + size/2, y - size, 0.5, size * 3);
        }
    }
}

function updateOutfitName(player) {
    const outfitNameElement = document.getElementById(`player${player}OutfitName`);
    const outfit = player === 1 ? player1Outfit : player2Outfit;
    outfitNameElement.textContent = outfits[outfit].name;
}

// Update the drawCorgiBase function to support variations
function drawCorgiBase(ctx, centerX, centerY, scale = 1, isPlayer2 = false) {
    const s = scale;
    
    // Helper function for drawing with gradients
    function createGradient(x, y, radius, color1, color2) {
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        gradient.addColorStop(0, color1);
        gradient.addColorStop(1, color2);
        return gradient;
    }
    
    // Slight color variation for Player 2 (Biscuit)
    const baseColor1 = isPlayer2 ? '#E6B87D' : '#F4A460';
    const baseColor2 = isPlayer2 ? '#CD853F' : '#D2691E';
    const accentColor = isPlayer2 ? '#DDA0DD' : '#FFB6C1';
    
    // Body (oval shape)
    ctx.fillStyle = createGradient(centerX, centerY + 20*s, 60*s, baseColor1, baseColor2);
    ctx.beginPath();
    ctx.ellipse(centerX, centerY + 20*s, 45*s, 35*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    
    // Body outline
    ctx.strokeStyle = '#8B4513';
    ctx.lineWidth = 2*s;
    ctx.stroke();
    
    // Head (larger oval)
    ctx.fillStyle = createGradient(centerX, centerY - 15*s, 50*s, baseColor1, baseColor2);
    ctx.beginPath();
    ctx.ellipse(centerX, centerY - 15*s, 40*s, 35*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    
    // Ears (triangular, floppy)
    // Left ear
    ctx.fillStyle = createGradient(centerX - 25*s, centerY - 35*s, 20*s, baseColor2, '#8B4513');
    ctx.beginPath();
    ctx.ellipse(centerX - 25*s, centerY - 35*s, 15*s, 20*s, -0.3, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    
    // Right ear
    ctx.fillStyle = createGradient(centerX + 25*s, centerY - 35*s, 20*s, baseColor2, '#8B4513');
    ctx.beginPath();
    ctx.ellipse(centerX + 25*s, centerY - 35*s, 15*s, 20*s, 0.3, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    
    // Inner ears (pink/purple variation)
    ctx.fillStyle = accentColor;
    ctx.beginPath();
    ctx.ellipse(centerX - 25*s, centerY - 35*s, 8*s, 12*s, -0.3, 0, 2 * Math.PI);
    ctx.fill();
    
    ctx.beginPath();
    ctx.ellipse(centerX + 25*s, centerY - 35*s, 8*s, 12*s, 0.3, 0, 2 * Math.PI);
    ctx.fill();
    
    // Snout (smaller oval)
    ctx.fillStyle = createGradient(centerX, centerY - 5*s, 20*s, '#F5DEB3', '#DEB887');
    ctx.beginPath();
    ctx.ellipse(centerX, centerY - 5*s, 18*s, 12*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = '#8B4513';
    ctx.lineWidth = 1.5*s;
    ctx.stroke();
    
    // Nose (black triangle)
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.moveTo(centerX, centerY - 12*s);
    ctx.lineTo(centerX - 6*s, centerY - 2*s);
    ctx.lineTo(centerX + 6*s, centerY - 2*s);
    ctx.closePath();
    ctx.fill();
    
    // Mouth (curved line)
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2*s;
    ctx.beginPath();
    ctx.arc(centerX, centerY - 2*s, 8*s, 0.2, Math.PI - 0.2);
    ctx.stroke();
    
    // Eyes (large, expressive Neopet-style)
    const eyeColor = isPlayer2 ? '#228B22' : '#4169E1'; // Green for Player 2, Blue for Player 1
    
    // Left eye white
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(centerX - 15*s, centerY - 20*s, 12*s, 15*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 1*s;
    ctx.stroke();
    
    // Right eye white
    ctx.beginPath();
    ctx.ellipse(centerX + 15*s, centerY - 20*s, 12*s, 15*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    
    // Left eye iris
    ctx.fillStyle = createGradient(centerX - 15*s, centerY - 20*s, 10*s, eyeColor, '#191970');
    ctx.beginPath();
    ctx.ellipse(centerX - 15*s, centerY - 20*s, 8*s, 10*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    
    // Right eye iris
    ctx.beginPath();
    ctx.ellipse(centerX + 15*s, centerY - 20*s, 8*s, 10*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    
    // Left pupil
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.ellipse(centerX - 15*s, centerY - 18*s, 4*s, 6*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    
    // Right pupil
    ctx.beginPath();
    ctx.ellipse(centerX + 15*s, centerY - 18*s, 4*s, 6*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    
    // Eye highlights (sparkly Neopet style)
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(centerX - 12*s, centerY - 25*s, 3*s, 0, 2 * Math.PI);
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(centerX + 18*s, centerY - 25*s, 3*s, 0, 2 * Math.PI);
    ctx.fill();
    
    // Smaller highlights
    ctx.beginPath();
    ctx.arc(centerX - 18*s, centerY - 15*s, 1.5*s, 0, 2 * Math.PI);
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(centerX + 12*s, centerY - 15*s, 1.5*s, 0, 2 * Math.PI);
    ctx.fill();
    
    // Legs (short corgi legs!)
    ctx.fillStyle = createGradient(centerX - 25*s, centerY + 45*s, 15*s, baseColor1, baseColor2);
    // Front left leg
    ctx.beginPath();
    ctx.ellipse(centerX - 25*s, centerY + 45*s, 8*s, 15*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = '#8B4513';
    ctx.lineWidth = 1.5*s;
    ctx.stroke();
    
    // Front right leg
    ctx.beginPath();
    ctx.ellipse(centerX - 10*s, centerY + 45*s, 8*s, 15*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    
    // Back left leg
    ctx.beginPath();
    ctx.ellipse(centerX + 10*s, centerY + 45*s, 8*s, 15*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    
    // Back right leg
    ctx.beginPath();
    ctx.ellipse(centerX + 25*s, centerY + 45*s, 8*s, 15*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    
    // Paws (little ovals)
    ctx.fillStyle = '#8B4513';
    ctx.beginPath();
    ctx.ellipse(centerX - 25*s, centerY + 58*s, 6*s, 4*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    
    ctx.beginPath();
    ctx.ellipse(centerX - 10*s, centerY + 58*s, 6*s, 4*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    
    ctx.beginPath();
    ctx.ellipse(centerX + 10*s, centerY + 58*s, 6*s, 4*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    
    ctx.beginPath();
    ctx.ellipse(centerX + 25*s, centerY + 58*s, 6*s, 4*s, 0, 0, 2 * Math.PI);
    ctx.fill();
    
    // Tail (fluffy and curved)
    ctx.fillStyle = createGradient(centerX + 40*s, centerY + 10*s, 20*s, baseColor1, baseColor2);
    ctx.beginPath();
    ctx.ellipse(centerX + 40*s, centerY + 10*s, 12*s, 18*s, 0.5, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = '#8B4513';
    ctx.lineWidth = 1.5*s;
    ctx.stroke();
    
    // Tail tip (white)
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(centerX + 45*s, centerY - 2*s, 6*s, 8*s, 0.5, 0, 2 * Math.PI);
    ctx.fill();
}

// Keyboard shortcuts for outfits
document.addEventListener('keydown', (e) => {
    const key = parseInt(e.key);
    if (key >= 0 && key <= 9 && outfits[key]) {
        const button = document.querySelector(`[data-outfit="${key}"]`);
        if (button) {
            button.click();
        }
    }
});

// Animate the visitor counter occasionally
setInterval(() => {
    const counter = document.querySelector('.counter');
    if (counter && Math.random() < 0.1) {
        const currentNum = parseInt(counter.textContent);
        counter.textContent = String(currentNum + 1).padStart(9, '0');
    }
}, 3000);

// Banner Ad Interactions (keeping the existing ad functionality)
document.addEventListener('DOMContentLoaded', () => {
    // Ember to React Migration Ad
    const emberAd = document.querySelector('.ember-ad');
    if (emberAd) {
        emberAd.addEventListener('click', () => {
            const popup = document.createElement('div');
            popup.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: linear-gradient(45deg, #ff00ff, #00ffff);
                border: 5px solid #ffff00;
                padding: 30px;
                border-radius: 20px;
                z-index: 9999;
                text-align: center;
                color: #000;
                font-family: 'Orbitron', monospace;
                font-weight: bold;
                box-shadow: 0 0 50px rgba(255,0,255,0.8);
                animation: popupBounce 0.5s ease-out;
            `;
            
            popup.innerHTML = `
                <h2 style="color: #ff0080; text-shadow: 2px 2px 0 #fff; margin-bottom: 15px;">
                    🎉 CONGRATULATIONS! 🎉
                </h2>
                <p style="margin-bottom: 15px; font-size: 1.1rem;">
                    You've won a FREE Ember to React migration consultation!*
                </p>
                <p style="font-size: 0.8rem; margin-bottom: 20px;">
                    *Just kidding! But seriously, React is pretty cool. 😎
                </p>
                <button onclick="this.parentElement.remove()" style="
                    background: #ff0080;
                    color: white;
                    border: 2px solid #fff;
                    padding: 10px 20px;
                    border-radius: 10px;
                    font-weight: bold;
                    cursor: pointer;
                ">CLOSE</button>
            `;
            
            if (!document.querySelector('#popup-styles')) {
                const style = document.createElement('style');
                style.id = 'popup-styles';
                style.textContent = `
                    @keyframes popupBounce {
                        0% { transform: translate(-50%, -50%) scale(0); }
                        50% { transform: translate(-50%, -50%) scale(1.1); }
                        100% { transform: translate(-50%, -50%) scale(1); }
                    }
                `;
                document.head.appendChild(style);
            }
            
            document.body.appendChild(popup);
            setTimeout(() => {
                if (popup.parentElement) {
                    popup.remove();
                }
            }, 5000);
            
            console.log('🔥 EMBER AD CLICKED! RIP TOMSTER! 🔥');
        });
    }
    
    // Monochrome Migration Ad
    const monoAd = document.querySelector('.monochrome-ad');
    if (monoAd) {
        monoAd.addEventListener('click', () => {
            const originalFilter = document.body.style.filter;
            document.body.style.filter = 'grayscale(100%) contrast(150%)';
            document.body.style.transition = 'filter 1s ease-in-out';
            
            setTimeout(() => {
                alert('MONOCHROME MODE ACTIVATED!\n\nWelcome to 1985!\n\nPress OK to return to the colorful future.');
                document.body.style.filter = originalFilter;
                console.log('⚫ MONOCHROME AD CLICKED! BACK TO THE 80s! ⚪');
            }, 1000);
        });
    }
    
    // Random ad animations
    setInterval(() => {
        const emberMascot = document.querySelector('.ember-mascot');
        if (emberMascot && Math.random() < 0.3) {
            emberMascot.style.animation = 'none';
            setTimeout(() => {
                emberMascot.style.animation = 'spin 3s linear infinite';
            }, 100);
        }
    }, 5000);
    
    setInterval(() => {
        const monoAd = document.querySelector('.monochrome-ad');
        if (monoAd && Math.random() < 0.2) {
            monoAd.style.transform = 'skew(1deg, 0deg)';
            setTimeout(() => {
                monoAd.style.transform = 'skew(0deg, 0deg)';
            }, 200);
        }
    }, 4000);
});

// Easter egg: Auto-cycle through outfits
let autoCycleInterval;
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        if (autoCycleInterval) {
            clearInterval(autoCycleInterval);
            autoCycleInterval = null;
            console.log('🛑 Auto-cycle stopped!');
        } else {
            let outfitIndex = 0;
            autoCycleInterval = setInterval(() => {
                const button = document.querySelector(`[data-outfit="${outfitIndex}"]`);
                if (button) {
                    button.click();
                    outfitIndex = (outfitIndex + 1) % 10;
                }
            }, 1000);
            console.log('🎪 Auto-cycle started! Press SPACE again to stop.');
        }
    }
});

console.log('🌟 MULTIPLAYER CORGI FASHION BATTLE LOADED! 🌟');
console.log('🐕 Player 1: Milou (Blue Eyes) vs Player 2: Biscuit (Green Eyes) 🐕');
console.log('🎮 Use number keys 0-9 to change outfits for both players!');
console.log('🎲 Click "RANDOM BATTLE!" for surprise outfit showdown!');
console.log('🎪 Press SPACE for auto-cycle fashion show!');
console.log('👥 Two players, double the fun! 👥');
