// set the speed and number of squares
const SQUARE_COUNT = 20;
const SPEED = 3; 
const TIMER_SPEED = 30; 

document.addEventListener('DOMContentLoaded', () => {
    const squareElement = document.getElementById("square");
    if (squareElement) {
        squareElement.addEventListener("click", () => {
            alert("OMG YOU CAUGHT ME!");
        });

        const originalBg = squareElement.style.backgroundColor || '';
        squareElement.addEventListener('mouseenter', () => {
            squareElement.style.backgroundColor = getRandomColor();
        });
        squareElement.addEventListener('mouseleave', () => {
            squareElement.style.backgroundColor = originalBg;
        });
    }

    const box = document.querySelector("#box");
    if (!box) return;

    // create the squares and their identity
    for (let i = 0; i < SQUARE_COUNT; i++) {
        const square = document.createElement('img');
        square.src = 'laughing_man.png';
        square.alt = 'Catch the Laughing Man!';
        square.className = 'square';

        square.dataset.originalSrc = square.src;
        square.dataset.altSrc = 'Orochimaru.jpg';

 
        square.style.width = '50px';
        square.style.height = '50px';
        square.style.position = 'absolute';

  // the box is created to contain the squares
        const boxWidth = box.clientWidth || 500;
        const boxHeight = box.clientHeight || 400;
        const w = 50;
        const h = 50;
        square.style.left = Math.floor(Math.random() * (Math.max(1, boxWidth - w))) + 'px';
        square.style.top = Math.floor(Math.random() * (Math.max(1, boxHeight - h))) + 'px';

// this part is where the image changes on the hover of a mouse.
        square.addEventListener('mouseenter', () => {
            if (!square.dataset._hovering) {
                square.dataset._hovering = '1';
                square.dataset._prevSrc = square.src;
                square.src = square.dataset.altSrc || 'Orochimaru.jpg';
            }
        });
        square.addEventListener('mouseleave', () => {
            if (square.dataset._hovering) {
                square.dataset._hovering = '';
                square.src = square.dataset._prevSrc || square.dataset.originalSrc;
            }
        });

 
        square.style.border = '2px solid transparent';

        box.appendChild(square);
    }


    const allSquares = Array.from(box.querySelectorAll('img.square'));
    allSquares.forEach((element, index) => {
        let dx = (Math.random() < 0.5 ? -1 : 1) * SPEED;
        let dy = (Math.random() < 0.5 ? -1 : 1) * SPEED;

        // setting the boundaries for the squares to bounce within the box
        setInterval(() => {
            const currentLeft = parseFloat(element.style.left) || 0;
            const currentTop = parseFloat(element.style.top) || 0;

            const elemW = parseFloat(element.style.width) || element.offsetWidth || 50;
            const elemH = parseFloat(element.style.height) || element.offsetHeight || 50;
            const maxLeft = Math.max(0, box.clientWidth - elemW);
            const maxTop = Math.max(0, box.clientHeight - elemH);

            let nextLeft = currentLeft + dx;
            let nextTop = currentTop + dy;

            let bounced = false;
            if (nextLeft <= 0) {
                nextLeft = 0;
                dx *= -1;
                bounced = true;
            } else if (nextLeft >= maxLeft) {
                nextLeft = maxLeft;
                dx *= -1;
                bounced = true;
            }

            if (nextTop <= 0) {
                nextTop = 0;
                dy *= -1;
                bounced = true;
            } else if (nextTop >= maxTop) {
                nextTop = maxTop;
                dy *= -1;
                bounced = true;
            }

            element.style.left = nextLeft + 'px';
            element.style.top = nextTop + 'px';

            if (bounced) {

                const color = getRandomColor();
                element.style.borderColor = color;
                box.style.borderColor = getRandomColor();
            }
        }, TIMER_SPEED);
    });
});

// their borders change color randomly
function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r},${g},${b})`;
}