// ========================================
// ROYAL CONFETTI EFFECT
// ========================================
function initRoyalConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const confettiPieces = [];
    const royalColors = ['#FFD700', '#FFA500', '#8B008B', '#4A148C', '#FF1493', '#6A1B9A'];
    
    class RoyalConfettiPiece {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height - canvas.height;
            this.size = Math.random() * 10 + 6;
            this.speedY = Math.random() * 3 + 2;
            this.speedX = Math.random() * 2 - 1;
            this.color = royalColors[Math.floor(Math.random() * royalColors.length)];
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 6 - 3;
            this.shape = Math.floor(Math.random() * 3); // 0: square, 1: circle, 2: crown
        }
        
        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            this.rotation += this.rotationSpeed;
            
            if (this.y > canvas.height) {
                this.y = -10;
                this.x = Math.random() * canvas.width;
            }
        }
        
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation * Math.PI / 180);
            ctx.fillStyle = this.color;
            
            if (this.shape === 0) {
                // Square
                ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
            } else if (this.shape === 1) {
                // Circle
                ctx.beginPath();
                ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
                ctx.fill();
            } else {
                // Star shape
                ctx.beginPath();
                for (let i = 0; i < 5; i++) {
                    const angle = (i * 4 * Math.PI) / 5 - Math.PI / 2;
                    const x = Math.cos(angle) * this.size;
                    const y = Math.sin(angle) * this.size;
                    if (i === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                ctx.closePath();
                ctx.fill();
            }
            
            ctx.restore();
        }
    }
    
    for (let i = 0; i < 120; i++) {
        confettiPieces.push(new RoyalConfettiPiece());
    }
    
    function animateConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confettiPieces.forEach(piece => {
            piece.update();
            piece.draw();
        });
        requestAnimationFrame(animateConfetti);
    }
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
    
    // Start confetti after delay
    setTimeout(() => {
        animateConfetti();
    }, 6000);
}

// ========================================
// ROYAL PARTICLES.JS CONFIGURATION
// ========================================
function initRoyalParticles() {
    particlesJS('particles-js', {
        particles: {
            number: {
                value: 80,
                density: {
                    enable: true,
                    value_area: 800
                }
            },
            color: {
                value: ['#FFD700', '#FFA500', '#8B008B', '#4A148C', '#6A1B9A']
            },
            shape: {
                type: ['circle', 'edge', 'triangle'],
                stroke: {
                    width: 0,
                    color: '#000000'
                }
            },
            opacity: {
                value: 0.6,
                random: true,
                anim: {
                    enable: true,
                    speed: 1.5,
                    opacity_min: 0.2,
                    sync: false
                }
            },
            size: {
                value: 4,
                random: true,
                anim: {
                    enable: true,
                    speed: 3,
                    size_min: 0.5,
                    sync: false
                }
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: '#FFD700',
                opacity: 0.4,
                width: 1.5
            },
            move: {
                enable: true,
                speed: 2,
                direction: 'none',
                random: true,
                straight: false,
                out_mode: 'bounce',
                bounce: true,
                attract: {
                    enable: true,
                    rotateX: 800,
                    rotateY: 1200
                }
            }
        },
        interactivity: {
            detect_on: 'canvas',
            events: {
                onhover: {
                    enable: true,
                    mode: 'grab'
                },
                onclick: {
                    enable: true,
                    mode: 'push'
                },
                resize: true
            },
            modes: {
                grab: {
                    distance: 220,
                    line_linked: {
                        opacity: 0.9,
                        color: '#FFD700'
                    }
                },
                push: {
                    particles_nb: 5
                },
                repulse: {
                    distance: 180,
                    duration: 0.5
                }
            }
        },
        retina_detect: true
    });
}

// ========================================
// ROYAL SWEETALERT POPUP
// ========================================
window.addEventListener('load', () => {
    Swal.fire({
        title: 'MAU PAKE MUSIK?',
        html: '<p style="font-size: 1.2rem; margin-top: 15px; color: #FFD700;"></p>',
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#4A148C',
        cancelButtonColor: '#8B008B',
        confirmButtonText: '🎵 MAU BANGETTT WOOOIIIIIII!',
        cancelButtonText: '🤐 G',
        background: 'linear-gradient(135deg, rgba(74, 20, 140, 0.98) 0%, rgba(106, 27, 154, 0.98) 100%)',
        color: '#E6E6FA',
        backdrop: `
            rgba(26, 0, 51, 0.95)
            left top
            no-repeat
        `,
        customClass: {
            popup: 'royal-swal-popup',
            confirmButton: 'royal-swal-confirm',
            cancelButton: 'royal-swal-cancel',
            title: 'royal-swal-title'
        },
        showClass: {
            popup: 'animate__animated animate__fadeInDown animate__faster'
        },
        hideClass: {
            popup: 'animate__animated animate__fadeOutUp animate__faster'
        }
    }).then((result) => {
        if (result.isConfirmed) {
            document.querySelector('.song').play();
            animationTimeline();
        } else {
            animationTimeline();
        }
        
        // Initialize royal effects
        initRoyalParticles();
        initRoyalConfetti();
    });
});

// ========================================
// ROYAL GSAP ANIMATION TIMELINE
// ========================================
const animationTimeline = () => {
    // Split chars for animation
    const textBoxChars = document.getElementsByClassName("hbd-chatbox")[0];
    const hbd = document.getElementsByClassName("wish-hbd")[0];
    
    textBoxChars.innerHTML = `<span>${textBoxChars.innerHTML
        .split("")
        .join("</span><span>")}</span>`;
    
    hbd.innerHTML = `<span>${hbd.innerHTML
        .split("")
        .join("</span><span>")}</span>`;
    
    const ideaTextTrans = {
        opacity: 0,
        y: -20,
        rotationX: 5,
        skewX: "15deg"
    }
    
    const ideaTextTransLeave = {
        opacity: 0,
        y: 20,
        rotationY: 5,
        skewX: "-15deg"
    }
    
    // Royal Timeline
    const tl = new TimelineMax();
    
    tl.to(".container", 0.6, {
        visibility: "visible"
    })
    
    // Royal Crest
    .from(".royal-crest", 0.8, {
        scale: 0,
        rotation: -180,
        opacity: 0,
        ease: Elastic.easeOut.config(1, 0.5)
    })
    .from(".crest-icon", 0.5, {
        scale: 0,
        rotation: 360,
        opacity: 0
    }, "-=0.3")
    
    // Section 1: Royal Greeting
    .from(".royal-greeting", 0.9, {
        scale: 0,
        rotation: -90,
        opacity: 0,
        ease: Elastic.easeOut.config(1, 0.5)
    })
    .from(".royal-name", 0.8, {
        opacity: 0,
        y: 40,
        scale: 0.7
    })
    .staggerFrom(".word", 0.6, {
        opacity: 0,
        y: 25,
        scale: 0.4,
        rotation: 15
    }, 0.12)
    .from(".royal-divider", 0.5, {
        opacity: 0,
        scale: 0,
        rotation: 90
    })
    .to(".one",
        0.7,
        {
            opacity: 0,
            y: -25,
            scale: 0.85
        },
    "+=3.5")
    
    // Section 3: Royal Card
    .from(".royal-card", 0.9, {
        opacity: 0,
        scale: 0.7,
        rotationY: 120,
        transformPerspective: 1500
    })
    .from(".card-border-top", 0.4, {
        scaleX: 0,
        opacity: 0
    }, "-=0.5")
    .from(".card-border-bottom", 0.4, {
        scaleX: 0,
        opacity: 0
    }, "-=0.3")
    .to(".three",
        0.8,
        {
            opacity: 0,
            y: 15,
            scale: 0.9
        },
    "+=3")
    
    // Section 4: Royal Letter
    .from(".royal-letter", 0.8, {
        scale: 0.15,
        opacity: 0,
        rotationX: -120,
        transformPerspective: 1500
    })
    .from(".wax-seal", 0.5, {
        scale: 0,
        rotation: 720,
        opacity: 0,
        ease: Elastic.easeOut.config(1, 0.5)
    })
    .from(".letter-title", 0.4, {
        opacity: 0,
        x: -30
    })
    .from(".letter-greeting", 0.5, {
        opacity: 0,
        y: -20
    })
    .staggerTo(
        ".hbd-chatbox span",
        1.5, {
            visibility: "visible",
        },
        0.025
    )
    .from(".letter-signature", 0.6, {
        opacity: 0,
        x: 40
    })
    .from(".royal-btn", 0.6, {
        scale: 0,
        rotation: 540,
        opacity: 0,
        ease: Elastic.easeOut.config(1, 0.5)
    })
    .to(".royal-btn", 0.4, {
        scale: 1.08
    },
    "+=4")
    .to(
        ".four",
        0.6, {
            scale: 0.15,
            opacity: 0,
            y: -180,
            rotationX: 120
        },
    "+=1")
    
    // Section 5: Royal Ideas
    .from(".idea-1", 0.8, ideaTextTrans)
    .from(".idea-1 .royal-icon", 0.6, {
        scale: 0,
        rotation: 540
    }, "-=0.6")
    .to(".idea-1", 0.8, ideaTextTransLeave, "+=2.5")
    
    .from(".idea-2", 0.8, ideaTextTrans)
    .to(".idea-2", 0.8, ideaTextTransLeave, "+=2.5")
    
    .from(".idea-3", 0.8, ideaTextTrans)
    .to(".royal-name-box", 0.9, {
        scale: 1.25,
        rotation: 8,
        ease: Elastic.easeOut.config(1, 0.3)
    })
    .to(".idea-3", 0.8, ideaTextTransLeave, "+=2.5")
    
    .from(".idea-4", 0.8, ideaTextTrans)
    .to(".idea-4", 0.8, ideaTextTransLeave, "+=2.5")
    
    .from(
        ".idea-5",
        0.8, {
            rotationX: 20,
            rotationZ: -15,
            skewY: "-8deg",
            y: 60,
            z: 15,
            opacity: 0,
        },
        "+=1.5"
    )
    .to(
        ".idea-5 span:last-child",
        0.8, {
            rotation: 90,
            x: 10,
        },
        "+=1.4"
    )
    .to(
        ".idea-5",
        0.8, {
            scale: 0.15,
            opacity: 0,
        },
        "+=2"
    )
    
    .staggerFrom(
        ".royal-mega",
        0.9, {
            scale: 3.5,
            opacity: 0,
            rotation: 20,
            ease: Expo.easeOut,
        },
        0.25
    )
    .staggerTo(
        ".royal-mega",
        0.9, {
            scale: 3.5,
            opacity: 0,
            rotation: -20,
            ease: Expo.easeOut,
        },
        0.25,
        "+=1.5"
    )
    
    // Balloons stay in background - already handled by CSS z-index
    
    // Section 6: Royal Photo
    .from(
        ".royal-photo-frame",
        0.9, {
            scale: 0,
            rotation: -270,
            opacity: 0,
            ease: Elastic.easeOut.config(1, 0.5)
        },
        "-=2"
    )
    .staggerFrom(
        ".frame-ornament",
        0.6, {
            scale: 0,
            rotation: 180,
            opacity: 0
        },
        0.15,
        "-=0.6"
    )
    .from(
        ".royal-picture",
        0.6, {
            scale: 1.6,
            opacity: 0,
        },
        "-=1"
    )
    .from(".royal-hat", 0.7, {
        x: -120,
        y: 400,
        rotation: -270,
        opacity: 0,
    })
    .staggerFrom(
        ".wish-hbd span",
        0.8, {
            opacity: 0,
            y: -60,
            rotation: 180,
            skewX: "35deg",
            ease: Elastic.easeOut.config(1, 0.5),
        },
        0.05
    )
    .staggerFromTo(
        ".wish-hbd span",
        0.8, {
            scale: 1.5,
            rotationY: 180,
        }, {
            scale: 1,
            rotationY: 0,
            ease: Expo.easeOut,
        },
        0.05,
        "royal-party"
    )
    .from(".wish-divider", 0.5, {
        scale: 0,
        opacity: 0
    }, "royal-party")
    .from(
        ".royal-subtitle-text",
        0.6, {
            opacity: 0,
            y: 15,
            skewX: "-18deg",
        },
        "royal-party"
    )
    
    // Section 8: Royal Confetti
    .staggerTo(
        ".eight svg",
        1.8, {
            visibility: "visible",
            opacity: 0,
            scale: 100,
            repeat: 3,
            repeatDelay: 1.6,
        },
        0.35
    )
    .to(".six", 0.6, {
        opacity: 0,
        y: 35,
        zIndex: "-1",
    })
    
    // Section 9: Royal Finale
    .from(".royal-finale", 0.9, {
        scale: 0.4,
        opacity: 0,
        rotationY: 120
    })
    .from(".finale-ornament", 0.6, {
        scale: 0,
        rotation: 360,
        opacity: 0
    }, "-=0.5")
    .staggerFrom(".royal-finale p", 1.2, ideaTextTrans, 1.3)
    .from(".royal-replay-btn", 0.7, {
        scale: 0,
        rotation: 540,
        opacity: 0,
        ease: Elastic.easeOut.config(1, 0.5)
    })
    .to(
        ".royal-smile",
        0.6, {
            rotation: 360,
            scale: 1.3
        },
        "+=1"
    );
    
    // Restart Animation
    const replyBtn = document.getElementById("replay");
    replyBtn.addEventListener("click", () => {
        tl.restart();
    });
}

// ========================================
// ROYAL CURSOR TRAIL
// ========================================
document.addEventListener('mousemove', (e) => {
    const trail = document.createElement('div');
    trail.className = 'royal-cursor-trail';
    trail.style.left = e.pageX + 'px';
    trail.style.top = e.pageY + 'px';
    
    const royalColors = ['#FFD700', '#FFA500', '#8B008B', '#4A148C'];
    trail.style.background = royalColors[Math.floor(Math.random() * royalColors.length)];
    
    document.body.appendChild(trail);
    
    setTimeout(() => {
        trail.remove();
    }, 1200);
});

// ========================================
// ROYAL STYLES FOR TRAILS & SWAL
// ========================================
const royalStyle = document.createElement('style');
royalStyle.textContent = `
    .royal-cursor-trail {
        position: absolute;
        width: 12px;
        height: 12px;
        border-radius: 50%;
        pointer-events: none;
        opacity: 0.8;
        animation: royal-trail-fade 1.2s ease-out forwards;
        z-index: 9999;
        box-shadow: 0 0 15px currentColor;
    }
    
    @keyframes royal-trail-fade {
        0% {
            transform: scale(1);
            opacity: 0.8;
        }
        100% {
            transform: scale(0);
            opacity: 0;
        }
    }
    
    .royal-swal-popup {
        border-radius: 30px !important;
        box-shadow: 0 40px 100px rgba(0, 0, 0, 0.7),
                    0 0 0 3px rgba(255, 215, 0, 0.4) !important;
        border: 3px solid rgba(255, 215, 0, 0.5) !important;
    }
    
    .royal-swal-title {
        color: #FFD700 !important;
        font-family: 'Cinzel', serif !important;
        font-weight: 700 !important;
        text-shadow: 0 0 20px rgba(255, 215, 0, 0.8) !important;
    }
    
    .royal-swal-confirm, .royal-swal-cancel {
        border-radius: 60px !important;
        padding: 15px 35px !important;
        font-weight: 700 !important;
        font-size: 1.1rem !important;
        font-family: 'Cinzel', serif !important;
        border: 3px solid rgba(255, 215, 0, 0.5) !important;
        transition: all 0.4s ease !important;
        letter-spacing: 1px !important;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4) !important;
    }
    
    .royal-swal-confirm {
        background: linear-gradient(135deg, #4A148C, #6A1B9A) !important;
        color: #FFD700 !important;
    }
    
    .royal-swal-cancel {
        background: linear-gradient(135deg, #8B008B, #FF1493) !important;
        color: #FFD700 !important;
    }
    
    .royal-swal-confirm:hover, .royal-swal-cancel:hover {
        transform: translateY(-5px) scale(1.05) !important;
        box-shadow: 0 15px 40px rgba(0, 0, 0, 0.6) !important;
    }
`;
document.head.appendChild(royalStyle);

// ========================================
// ROYAL EASTER EGG: KONAMI CODE
// ========================================
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join('') === konamiSequence.join('')) {
        Swal.fire({
            title: '👑 Royal Easter Egg! 👑',
            text: 'You found the royal secret! Paulina loves you infinitely! 💖',
            icon: 'success',
            confirmButtonText: 'Long Live Love! 🎊',
            background: 'linear-gradient(135deg, #4A148C 0%, #6A1B9A 100%)',
            color: '#FFD700',
            customClass: {
                popup: 'royal-swal-popup',
                confirmButton: 'royal-swal-confirm'
            }
        });
        
        // Trigger royal confetti burst
        for (let i = 0; i < 300; i++) {
            setTimeout(() => {
                createRoyalConfettiBurst();
            }, i * 8);
        }
    }
});

function createRoyalConfettiBurst() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const royalColors = ['#FFD700', '#FFA500', '#8B008B', '#4A148C', '#FF1493'];
    
    for (let i = 0; i < 12; i++) {
        const angle = (Math.PI * 2 * i) / 12;
        const velocity = 6;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        animateRoyalParticle(ctx, x, y, vx, vy, royalColors[Math.floor(Math.random() * royalColors.length)]);
    }
}

function animateRoyalParticle(ctx, x, y, vx, vy, color) {
    let alpha = 1;
    
    function draw() {
        if (alpha <= 0) return;
        
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = color;
        ctx.shadowBlur = 15;
        ctx.shadowColor = color;
        ctx.fillRect(x, y, 10, 10);
        ctx.restore();
        
        x += vx;
        y += vy;
        vy += 0.25; // gravity
        alpha -= 0.015;
        
        requestAnimationFrame(draw);
    }
    
    draw();
}

console.log('%c👑 Royal Love Theme 👑', 'color: #FFD700; font-size: 24px; font-weight: bold; text-shadow: 2px 2px 4px #4A148C;');
console.log('%cMade with royal love for Paulina 💜', 'color: #E6E6FA; font-size: 16px;');
console.log('%cTry the Konami Code: ↑ ↑ ↓ ↓ ← → ← → B A', 'color: #FFD700; font-size: 14px;');