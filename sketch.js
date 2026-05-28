// ==========================================
// 🧋 sketch.js - 奶茶背景與碎紙屑特效引擎
// ==========================================

let bubbles = [];
let confettis = [];
let isCelebrating = false;

function setup() {
    let canvas = createCanvas(windowWidth, windowHeight);
    canvas.position(0, 0);
    canvas.style('z-index', '-1');
    canvas.style('pointer-events', 'none'); // 防止阻擋網頁按鈕點擊

    // 初始化奶茶波霸氣泡
    for (let i = 0; i < 20; i++) {
        bubbles.push({
            x: random(width),
            y: random(height),
            size: random(20, 60),
            speed: random(0.5, 1.5)
        });
    }
}

function draw() {
    background(255, 248, 240);
    noStroke();

    // 1. 繪製並更新原本的奶茶氣泡
    for (let bubble of bubbles) {
        fill(210, 180, 140, 50);
        ellipse(bubble.x, bubble.y, bubble.size);
        bubble.y -= bubble.speed;
        if (bubble.y < -50) {
            bubble.y = height + 50;
            bubble.x = random(width);
        }
    }

    // 2. 繪製並更新慶祝五彩碎紙屑 (物理模擬)
    if (isCelebrating) {
        if (confettis.length < 100) {
            createConfettiPiece(random(width), -10);
        }

        for (let i = confettis.length - 1; i >= 0; i--) {
            let p = confettis[i];
            push();
            translate(p.x, p.y);
            rotate(p.rotation);
            fill(p.color);
            
            if (p.isCircle) {
                ellipse(0, 0, p.size, p.size * 0.6);
            } else {
                rect(-p.size/2, -p.size/2, p.size, p.size);
            }
            pop();

            p.y += p.speedY;
            p.x += sin(p.wobble) * 1.5;
            p.wobble += p.wobbleSpeed;
            p.rotation += p.rotationSpeed;

            if (p.y > height + 20) {
                confettis.splice(i, 1);
            }
        }
    }
}

function createConfettiPiece(x, y) {
    let colors = [
        color(255, 99, 132, 200),  // 莓果紅
        color(54, 162, 235, 200),  // 薄荷藍
        color(255, 206, 86, 200),  // 芒果黃
        color(75, 192, 192, 200),  // 翡翠綠
        color(153, 102, 255, 200), // 芋頭紫
        color(230, 126, 34, 200)   // 泰奶橘
    ];
    confettis.push({
        x: x,
        y: y,
        size: random(8, 16),
        color: random(colors),
        speedY: random(2, 5),
        wobble: random(100),
        wobbleSpeed: random(0.05, 0.1),
        rotation: random(TWO_PI),
        rotationSpeed: random(-0.1, 0.1),
        isCircle: random() > 0.5
    });
}

// 提供給 script.js 呼叫的特效開關
window.triggerConfetti = function() {
    isCelebrating = true;
    confettis = [];
    for (let i = 0; i < 150; i++) {
        createConfettiPiece(random(width), random(-200, -10));
    }
};

window.stopConfetti = function() {
    isCelebrating = false;
    confettis = [];
};

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}