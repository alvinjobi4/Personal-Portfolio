document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // Navigation Scroll & Active States (Scrollspy)
    // ==========================================================================
    const navbar = document.querySelector('.navbar-header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    // Add scroll class to navbar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Scrollspy
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Subtract navbar height for better offset calculation
            if (window.scrollY >= (sectionTop - 120)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${current}` || (current === 'hero' && href === '#')) {
                link.classList.add('active');
            }
        });
    });

    // ==========================================================================
    // Mobile Navigation Menu Toggle
    // ==========================================================================
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('open');
            navMenu.classList.toggle('open');
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('open');
                navMenu.classList.remove('open');
            });
        });
    }

    // ==========================================================================
    // Interactive Tactical Pitch (About Section)
    // ==========================================================================
    const pitchPlayers = document.querySelectorAll('.pitch-player');
    const pitchRoleTitle = document.getElementById('pitchRoleTitle');
    const pitchRoleDesc = document.getElementById('pitchRoleDesc');
    
    const roleDetails = {
        playmaker: {
            title: "Prompt Architect (Midfield Playmaker)",
            desc: "Dictates the flow of intelligence in application loops. Specialized in few-shot crafting, chain-of-thought system prompts, agent directives, and structured output formatting (JSON/XML) using state-of-the-art models like Groq, Gemini, and Claude."
        },
        winger: {
            title: "UI Specialist (Dynamic Winger)",
            desc: "Explodes down the flanks to build fast, beautiful, and intuitive interfaces. Crafts modern user interfaces with HTML5, CSS3, vanilla JavaScript, React, and glassmorphic layouts, ensuring perfect responsive layouts across all devices."
        },
        defender: {
            title: "Data Guard (Solid Defense)",
            desc: "Protects application state and manages background streams. Experienced in building lightweight, stealth Windows background clients using Python and Win32 APIs, browser extensions (Chrome API), and configuring secure database logic in Supabase."
        },
        manager: {
            title: "Workflow Mgr (Tactical Coach)",
            desc: "Coordinates the entire playing field by automating business logic and agent handoffs. Experienced in constructing automated, event-driven workflows with n8n, integrating messaging channels like Twilio WhatsApp, and syncing external tool calendars."
        }
    };

    pitchPlayers.forEach(player => {
        player.addEventListener('click', () => {
            // Remove active class from other players
            pitchPlayers.forEach(p => p.classList.remove('active'));
            
            // Add active class to clicked player
            player.classList.add('active');
            
            // Update panel text
            const role = player.getAttribute('data-role');
            if (roleDetails[role]) {
                pitchRoleTitle.textContent = roleDetails[role].title;
                pitchRoleDesc.textContent = roleDetails[role].desc;
            }
        });
    });

    // ==========================================================================
    // Project Portfolio Filter Showroom
    // ==========================================================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active from other buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active to current button
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filterValue === 'all') {
                    card.style.display = 'flex';
                    // Animation trigger
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                } else {
                    const category = card.getAttribute('data-category');
                    if (category === filterValue) {
                        card.style.display = 'flex';
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'scale(0.8)';
                        // Wait for transition before hiding completely
                        setTimeout(() => {
                            if (card.style.opacity === '0') {
                                card.style.display = 'none';
                            }
                        }, 250);
                    }
                }
            });
        });
    });

    // ==========================================================================
    // Interactive Skill Bars Animation on Scroll
    // ==========================================================================
    const skillsSection = document.getElementById('skills');
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    let skillsAnimated = false;

    // Cache targets and reset width to 0 for animation trigger
    skillBars.forEach(bar => {
        const targetWidth = bar.style.width;
        bar.setAttribute('data-target-width', targetWidth);
        bar.style.width = '0%';
    });

    function checkSkillsScroll() {
        if (!skillsSection) return;
        
        const sectionPos = skillsSection.getBoundingClientRect().top;
        const screenPos = window.innerHeight - 100;

        if (sectionPos < screenPos && !skillsAnimated) {
            skillBars.forEach(bar => {
                const target = bar.getAttribute('data-target-width');
                bar.style.width = target;
            });
            skillsAnimated = true;
        }
    }

    window.addEventListener('scroll', checkSkillsScroll);
    checkSkillsScroll(); // Initial check in case it's in viewport on load

    // ==========================================================================
    // Contact Form Validation & Dispatch Mock
    // ==========================================================================
    const contactForm = document.getElementById('contactForm');
    const contactSuccess = document.getElementById('contactSuccess');
    const resetFormBtn = document.getElementById('resetFormBtn');

    if (contactForm && contactSuccess) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get inputs
            const nameInput = document.getElementById('formName');
            const emailInput = document.getElementById('formEmail');
            const subjectInput = document.getElementById('formSubject');
            const messageInput = document.getElementById('formMessage');
            
            let isValid = true;
            
            // Validate Name
            if (!nameInput.value.trim()) {
                nameInput.parentElement.classList.add('error');
                isValid = false;
            } else {
                nameInput.parentElement.classList.remove('error');
            }
            
            // Validate Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
                emailInput.parentElement.classList.add('error');
                isValid = false;
            } else {
                emailInput.parentElement.classList.remove('error');
            }
            
            // Validate Subject
            if (!subjectInput.value.trim()) {
                subjectInput.parentElement.classList.add('error');
                isValid = false;
            } else {
                subjectInput.parentElement.classList.remove('error');
            }
            
            // Validate Message
            if (!messageInput.value.trim()) {
                messageInput.parentElement.classList.add('error');
                isValid = false;
            } else {
                messageInput.parentElement.classList.remove('error');
            }
            
            if (isValid) {
                // Mock submission effect
                const submitBtn = document.getElementById('submitFormBtn');
                const originalText = submitBtn.innerHTML;
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Submitting Agent...';
                
                setTimeout(() => {
                    // Hide form, show success message
                    contactForm.classList.add('hidden');
                    contactSuccess.classList.add('visible');
                    
                    // Reset button
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;
                    
                    // Clear inputs
                    contactForm.reset();
                }, 1200);
            }
        });

        // Add real-time error removal
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                if (input.value.trim()) {
                    input.parentElement.classList.remove('error');
                }
            });
        });

        // Reset form success state
        if (resetFormBtn) {
            resetFormBtn.addEventListener('click', () => {
                contactSuccess.classList.remove('visible');
                contactForm.classList.remove('hidden');
            });
        }
    }

    // ==========================================================================
    // Football Penalty Shootout Game Canvas Engine
    // ==========================================================================
    const canvas = document.getElementById('penaltyCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        const userScoreEl = document.getElementById('userScore');
        const aiScoreEl = document.getElementById('aiScore');
        const resetGameBtn = document.getElementById('resetGameBtn');
        const overlayMsg = document.getElementById('gameOverlayMsg');

        let userScore = 0;
        let aiScore = 0;

        // Ball states
        let ball = {
            startX: canvas.width / 2,
            startY: canvas.height - 40,
            x: canvas.width / 2,
            y: canvas.height - 40,
            radius: 12,
            vx: 0,
            vy: 0,
            scale: 1, // Shrinks as it moves away in pseudo-3D
            state: 'idle' // idle, dragging, shooting, scored, saved, missed
        };

        // Goalkeeper states
        let keeper = {
            x: canvas.width / 2,
            y: 90,
            width: 46,
            height: 18,
            vx: 3,
            baseSpeed: 2.8,
            state: 'idle', // idle, diving-left, diving-right
            divedX: 0
        };

        // Drag/Swipe variables
        let isDragging = false;
        let dragStart = { x: 0, y: 0 };
        let dragEnd = { x: 0, y: 0 };

        // Goal definition
        const goal = {
            x: 75,
            y: 55,
            width: 350,
            height: 80
        };

        // Initialize Game Loop
        function initGame() {
            // Event listeners for shooting
            canvas.addEventListener('mousedown', onStartDrag);
            canvas.addEventListener('mousemove', onDragging);
            canvas.addEventListener('mouseup', onEndDrag);

            // Touch support for mobile devices
            canvas.addEventListener('touchstart', (e) => {
                const touch = e.touches[0];
                const rect = canvas.getBoundingClientRect();
                // Scale factor between canvas width attribute and actual CSS pixel width
                const scaleX = canvas.width / rect.width;
                const scaleY = canvas.height / rect.height;
                const touchX = (touch.clientX - rect.left) * scaleX;
                const touchY = (touch.clientY - rect.top) * scaleY;
                onStartDrag({ clientX: touch.clientX, clientY: touch.clientY, preventDefault: () => e.preventDefault() });
            }, { passive: false });

            canvas.addEventListener('touchmove', (e) => {
                onDragging(e.touches[0]);
                e.preventDefault();
            }, { passive: false });

            canvas.addEventListener('touchend', (e) => {
                onEndDrag();
                e.preventDefault();
            }, { passive: false });

            requestAnimationFrame(gameLoop);
        }

        // Mouse Down / Touch Start
        function onStartDrag(e) {
            if (ball.state !== 'idle') return;

            const rect = canvas.getBoundingClientRect();
            const scaleX = canvas.width / rect.width;
            const scaleY = canvas.height / rect.height;
            const clickX = ((e.clientX || e.x) - rect.left) * scaleX;
            const clickY = ((e.clientY || e.y) - rect.top) * scaleY;

            // Check if click is near the ball
            const dist = Math.hypot(clickX - ball.x, clickY - ball.y);
            if (dist < ball.radius * 2) {
                isDragging = true;
                dragStart.x = ball.x;
                dragStart.y = ball.y;
                dragEnd.x = clickX;
                dragEnd.y = clickY;
                ball.state = 'dragging';
                overlayMsg.textContent = "Swipe upwards to shoot!";
            }
        }

        // Mouse Move / Touch Move
        function onDragging(e) {
            if (!isDragging) return;

            const rect = canvas.getBoundingClientRect();
            const scaleX = canvas.width / rect.width;
            const scaleY = canvas.height / rect.height;
            const moveX = ((e.clientX || e.x) - rect.left) * scaleX;
            const moveY = ((e.clientY || e.y) - rect.top) * scaleY;

            dragEnd.x = moveX;
            dragEnd.y = moveY;
        }

        // Mouse Up / Touch End
        function onEndDrag() {
            if (!isDragging) return;
            isDragging = false;

            // Vector from start (ball center) to drag end (where released)
            const dx = dragEnd.x - dragStart.x;
            const dy = dragEnd.y - dragStart.y;
            const dist = Math.hypot(dx, dy);

            // Only shoot if swipe is significant and upward
            if (dist > 15 && dy < -10) {
                // Scale velocity
                ball.vx = dx * 0.12;
                ball.vy = dy * 0.12;
                // Limit maximum velocity
                const speed = Math.hypot(ball.vx, ball.vy);
                const maxSpeed = 16;
                if (speed > maxSpeed) {
                    ball.vx = (ball.vx / speed) * maxSpeed;
                    ball.vy = (ball.vy / speed) * maxSpeed;
                }
                
                ball.state = 'shooting';
                overlayMsg.textContent = "Shot taken!";
            } else {
                // Cancel drag
                ball.state = 'idle';
                overlayMsg.textContent = "Swipe further to shoot!";
            }
        }

        // Reset Game Button
        if (resetGameBtn) {
            resetGameBtn.addEventListener('click', () => {
                userScore = 0;
                aiScore = 0;
                userScoreEl.textContent = '0';
                aiScoreEl.textContent = '0';
                resetBall();
                overlayMsg.textContent = "Scoreboard reset! Match started.";
            });
        }

        // Reset ball to spot
        function resetBall() {
            ball.x = ball.startX;
            ball.y = ball.startY;
            ball.vx = 0;
            ball.vy = 0;
            ball.scale = 1;
            ball.state = 'idle';
            
            keeper.state = 'idle';
            keeper.x = canvas.width / 2;
            
            overlayMsg.textContent = "Click & Swipe on Ball to Shoot!";
        }

        // Goalkeeper intelligence updates
        function updateKeeper() {
            const keeperSpeed = keeper.baseSpeed + (userScore * 0.28); // Speed scales up with your score!
            
            if (ball.state === 'idle' || ball.state === 'dragging') {
                // Keeper patrols the goal line slowly
                keeper.x += keeper.vx;
                const leftLimit = goal.x + keeper.width;
                const rightLimit = goal.x + goal.width - keeper.width;
                if (keeper.x < leftLimit || keeper.x > rightLimit) {
                    keeper.vx = -keeper.vx;
                }
            } else if (ball.state === 'shooting') {
                // Goalkeeper tracks the ball X position to make a save
                const targetX = ball.x;
                
                if (keeper.x < targetX - 5) {
                    keeper.x += keeperSpeed;
                    keeper.state = 'diving-right';
                } else if (keeper.x > targetX + 5) {
                    keeper.x -= keeperSpeed;
                    keeper.state = 'diving-left';
                } else {
                    keeper.state = 'idle';
                }
                
                // Keep inside goal bounds
                const leftLimit = goal.x + 5;
                const rightLimit = goal.x + goal.width - 5;
                keeper.x = Math.max(leftLimit, Math.min(keeper.x, rightLimit));
            }
        }

        // Ball physics update
        function updateBall() {
            if (ball.state !== 'shooting') return;

            // Apply velocity
            ball.x += ball.vx;
            ball.y += ball.vy;
            
            // Simulate 3D depth by shrinking the ball size
            ball.scale = Math.max(0.4, 1 - (ball.startY - ball.y) / 450);

            // Goal detection
            // Goal line is at keeper's Y coordinate (Y=90)
            if (ball.y <= keeper.y + 10) {
                const ballRadius3D = ball.radius * ball.scale;
                
                // Check if Goalkeeper intercepted it
                const distToKeeper = Math.abs(ball.x - keeper.x);
                // Hit box threshold
                const saveThreshold = keeper.width / 2 + ballRadius3D;
                
                if (distToKeeper < saveThreshold && ball.y > keeper.y - keeper.height) {
                    // SAVE!
                    ball.state = 'saved';
                    aiScore++;
                    aiScoreEl.textContent = aiScore;
                    overlayMsg.textContent = "SAVED! Great reflex by the AI.";
                    
                    // Deflect ball slightly
                    ball.vx = (ball.x - keeper.x) * 0.5;
                    ball.vy = -ball.vy * 0.3; // bounce back
                    
                    setTimeout(resetBall, 1600);
                }
                // Check if inside Goal bounds
                else if (ball.x >= goal.x + 10 && ball.x <= goal.x + goal.width - 10 && ball.y > goal.y) {
                    // GOAL!
                    ball.state = 'scored';
                    userScore++;
                    userScoreEl.textContent = userScore;
                    overlayMsg.textContent = "GOAL!! Superb clinical finish!";
                    
                    // Make ball stop in the net
                    ball.vx = 0;
                    ball.vy = 0;
                    
                    setTimeout(resetBall, 1600);
                }
                // Missed / Out
                else {
                    ball.state = 'missed';
                    overlayMsg.textContent = "WIDE! Shot missed the target.";
                    setTimeout(resetBall, 1600);
                }
            }
            
            // Wall bounce (left/right bounds of canvas)
            if (ball.x - ball.radius < 0 || ball.x + ball.radius > canvas.width) {
                ball.vx = -ball.vx;
            }
        }

        // ==========================================================================
        // Drawing Utilities
        // ==========================================================================
        
        // Draw pitch grass pattern
        function drawPitch() {
            // Field base color
            ctx.fillStyle = '#0f2917';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            // Draw horizontal stripes for mowing effect
            ctx.fillStyle = '#0b2313';
            for (let i = 0; i < canvas.height; i += 40) {
                if ((i / 40) % 2 === 0) {
                    ctx.fillRect(0, i, canvas.width, 40);
                }
            }

            // Draw goal line
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(0, goal.y + goal.height);
            ctx.lineTo(canvas.width, goal.y + goal.height);
            ctx.stroke();

            // Draw penalty box outline (partial, since camera is facing the goal)
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
            ctx.strokeRect(goal.x - 30, goal.y + goal.height, goal.width + 60, canvas.height - goal.y - goal.height);
            
            // Penalty spot
            ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
            ctx.beginPath();
            ctx.arc(canvas.width / 2, canvas.height - 75, 4, 0, Math.PI * 2);
            ctx.fill();
        }

        // Draw goal post net structure
        function drawGoal() {
            // Net texture mesh
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
            ctx.lineWidth = 1;
            
            // Draw vertical mesh
            for (let x = goal.x; x <= goal.x + goal.width; x += 10) {
                ctx.beginPath();
                ctx.moveTo(x, goal.y);
                ctx.lineTo(x, goal.y + goal.height);
                ctx.stroke();
            }
            
            // Draw horizontal mesh
            for (let y = goal.y; y <= goal.y + goal.height; y += 8) {
                ctx.beginPath();
                ctx.moveTo(goal.x, y);
                ctx.lineTo(goal.x + goal.width, y);
                ctx.stroke();
            }

            // Draw Goal posts (White)
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 5;
            ctx.lineCap = 'square';
            ctx.beginPath();
            // Left post
            ctx.moveTo(goal.x, goal.y + goal.height);
            ctx.lineTo(goal.x, goal.y);
            // Crossbar
            ctx.lineTo(goal.x + goal.width, goal.y);
            // Right post
            ctx.lineTo(goal.x + goal.width, goal.y + goal.height);
            ctx.stroke();
            
            // Post shadows / glow effects
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
            ctx.lineWidth = 10;
            ctx.beginPath();
            ctx.moveTo(goal.x, goal.y + goal.height);
            ctx.lineTo(goal.x, goal.y);
            ctx.lineTo(goal.x + goal.width, goal.y);
            ctx.lineTo(goal.x + goal.width, goal.y + goal.height);
            ctx.stroke();
        }

        // Draw Goalkeeper
        function drawKeeper() {
            // Save state effects (red/neon highlights)
            let color = 'hsl(196, 90%, 50%)'; // Tech cyan goalkeeper jersey
            if (ball.state === 'saved') {
                color = '#ff3333'; // Flashing red on save
            }
            
            // Draw shadow
            ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
            ctx.beginPath();
            ctx.ellipse(keeper.x, keeper.y + 10, keeper.width / 1.5, 6, 0, 0, Math.PI * 2);
            ctx.fill();

            // Goalkeeper Body (simplified jersey design)
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.ellipse(keeper.x, keeper.y, keeper.width / 2, keeper.height / 2, 0, 0, Math.PI * 2);
            ctx.fill();
            
            // Draw head
            ctx.fillStyle = '#ffdbac'; // skin tone
            ctx.beginPath();
            ctx.arc(keeper.x, keeper.y - 12, 7, 0, Math.PI * 2);
            ctx.fill();
            
            // Draw gloves (outstretched arms)
            ctx.fillStyle = '#ffffff'; // White goalkeeper gloves
            // Left glove
            ctx.beginPath();
            ctx.arc(keeper.x - keeper.width / 2 - 4, keeper.y - (keeper.state === 'diving-left' ? 8 : 2), 5, 0, Math.PI * 2);
            ctx.fill();
            // Right glove
            ctx.beginPath();
            ctx.arc(keeper.x + keeper.width / 2 + 4, keeper.y - (keeper.state === 'diving-right' ? 8 : 2), 5, 0, Math.PI * 2);
            ctx.fill();

            // Arm connector lines
            ctx.strokeStyle = color;
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(keeper.x - keeper.width/2, keeper.y);
            ctx.lineTo(keeper.x - keeper.width/2 - 4, keeper.y - (keeper.state === 'diving-left' ? 8 : 2));
            ctx.moveTo(keeper.x + keeper.width/2, keeper.y);
            ctx.lineTo(keeper.x + keeper.width/2 + 4, keeper.y - (keeper.state === 'diving-right' ? 8 : 2));
            ctx.stroke();
        }

        // Draw Football
        function drawBall() {
            const r = ball.radius * ball.scale;
            
            // Ball Shadow (changes size and transparency based on altitude/depth)
            const shadowRadius = r * (0.8 + (1 - ball.scale) * 0.5);
            const shadowAlpha = 0.4 * ball.scale;
            ctx.fillStyle = `rgba(0, 0, 0, ${shadowAlpha})`;
            ctx.beginPath();
            ctx.arc(ball.x, ball.y + (r * 0.8), shadowRadius, 0, Math.PI * 2);
            ctx.fill();

            // Main Ball Circle
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(ball.x, ball.y, r, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#000000';
            ctx.lineWidth = 1;
            ctx.stroke();

            // Draw football panels (classic pentagons/hexagons)
            ctx.fillStyle = '#111111';
            
            // Center panel (scales with ball size)
            const centerPanelSize = r * 0.35;
            ctx.beginPath();
            for (let i = 0; i < 5; i++) {
                const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
                const px = ball.x + Math.cos(angle) * centerPanelSize;
                const py = ball.y + Math.sin(angle) * centerPanelSize;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();

            // Radial panels (lines pointing outwards)
            ctx.strokeStyle = '#222222';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            for (let i = 0; i < 5; i++) {
                const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
                ctx.moveTo(ball.x + Math.cos(angle) * centerPanelSize, ball.y + Math.sin(angle) * centerPanelSize);
                ctx.lineTo(ball.x + Math.cos(angle) * r, ball.y + Math.sin(angle) * r);
            }
            ctx.stroke();
        }

        // Draw swipe direction line when dragging
        function drawDragLine() {
            if (ball.state !== 'dragging') return;

            // Draw vector guide line
            ctx.strokeStyle = 'rgba(196, 90, 50, 0.6)'; // Tech cyan line
            ctx.lineWidth = 3;
            ctx.setLineDash([4, 4]); // Dashed guide
            
            ctx.beginPath();
            ctx.moveTo(dragStart.x, dragStart.y);
            // Project line in opposite direction of swipe (like a slingshot)
            const dx = dragEnd.x - dragStart.x;
            const dy = dragEnd.y - dragStart.y;
            ctx.lineTo(dragStart.x - dx * 1.5, dragStart.y - dy * 1.5);
            ctx.stroke();
            ctx.setLineDash([]); // Reset dash

            // Draw aiming circle indicator at target
            ctx.strokeStyle = 'var(--color-secondary)';
            ctx.fillStyle = 'rgba(196, 90, 50, 0.15)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(dragStart.x - dx * 1.5, dragStart.y - dy * 1.5, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        }

        // Game Loop
        function gameLoop() {
            // Update
            updateKeeper();
            updateBall();

            // Render
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            drawPitch();
            drawGoal();
            drawKeeper();
            drawDragLine();
            drawBall();

            // Loop
            requestAnimationFrame(gameLoop);
        }

        // Start
        initGame();
    }
});
