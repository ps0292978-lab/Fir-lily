// =====================================================
// FOR YOU <3
// COMPLETE JAVASCRIPT
// =====================================================

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");


// =====================================================
// MESSAGE
// =====================================================

let message = document.getElementById("message");

if (!message) {
    message = document.createElement("div");
    message.id = "message";
    document.body.appendChild(message);
}


// Message styling
message.style.position = "fixed";
message.style.left = "50%";

// IMPORTANT:
// Message flower ke UPPER side mein rahega
message.style.top = "calc(50% - 180px)";

message.style.transform =
    "translate(-50%, -50%)";

message.style.color = "white";

message.style.fontFamily =
    "Arial, sans-serif";

message.style.fontSize = "18px";

message.style.fontWeight = "bold";

message.style.textAlign = "center";

message.style.whiteSpace = "nowrap";

message.style.opacity = "0";

message.style.pointerEvents = "none";

message.style.zIndex = "10";

message.style.textShadow =
    "0 0 5px #ff66b2," +
    "0 0 12px #ff1493," +
    "0 0 20px #ff1493";


// =====================================================
// SETTINGS
// =====================================================

const WORD = "my love";

const SCALE = 0.90;

const POINT_DELAY = 22;

const PETAL_DELAY = 70;


// =====================================================
// ORIGINAL PYTHON RINGS
// =====================================================

const rings = [

    {
        radius: 0,
        count: 4,
        length: 40,
        width: 15,
        color: "#ffe6f2",
        offset: 45
    },

    {
        radius: 10,
        count: 5,
        length: 50,
        width: 25,
        color: "#ffb3d9",
        offset: 0
    },

    {
        radius: 20,
        count: 7,
        length: 70,
        width: 35,
        color: "#ff66b2",
        offset: 30
    },

    {
        radius: 30,
        count: 9,
        length: 90,
        width: 45,
        color: "#ff1493",
        offset: 15
    },

    {
        radius: 40,
        count: 12,
        length: 110,
        width: 55,
        color: "#c71585",
        offset: 0
    }

];


// =====================================================
// CANVAS
// =====================================================

let W = 0;
let H = 0;
let DPR = 1;


function resizeCanvas() {

    DPR =
        window.devicePixelRatio || 1;

    W = window.innerWidth;
    H = window.innerHeight;

    canvas.width =
        W * DPR;

    canvas.height =
        H * DPR;

    canvas.style.width =
        W + "px";

    canvas.style.height =
        H + "px";

    ctx.setTransform(
        DPR,
        0,
        0,
        DPR,
        0,
        0
    );

    drawBackground();
}


function drawBackground() {

    ctx.fillStyle =
        "#1a0514";

    ctx.fillRect(
        0,
        0,
        W,
        H
    );
}


resizeCanvas();


// =====================================================
// SCREEN POSITION
// =====================================================

function screenX(x) {

    return (
        W / 2 +
        x * SCALE
    );
}


function screenY(y) {

    return (
        H / 2 -
        25 -
        y * SCALE
    );
}


// =====================================================
// CREATE PETAL POINTS
// =====================================================

function createPetalPoints(
    baseX,
    baseY,
    baseAngle,
    length,
    width
) {

    const points = [];

    const cosA =
        Math.cos(baseAngle);

    const sinA =
        Math.sin(baseAngle);


    for (
        let i = 0;
        i <= 26;
        i++
    ) {

        const theta =
            i * Math.PI / 26;

        const out =
            length *
            Math.sin(theta);

        const side =
            width *
            Math.sin(theta) *
            Math.cos(theta);

        const rx =
            out * cosA -
            side * sinA;

        const ry =
            out * sinA +
            side * cosA;


        points.push({

            x:
                baseX + rx,

            y:
                baseY + ry

        });
    }


    return points;
}


// =====================================================
// PETAL QUEUE
// =====================================================

function makePetalQueue() {

    const queue = [];


    for (
        const ring of rings
    ) {

        for (
            let i = 0;
            i < ring.count;
            i++
        ) {

            const angle =
                (
                    360 /
                    ring.count
                ) * i +
                ring.offset;


            const radians =
                angle *
                Math.PI /
                180;


            const baseX =
                ring.radius *
                Math.cos(radians);


            const baseY =
                ring.radius *
                Math.sin(radians);


            const points =
                createPetalPoints(
                    baseX,
                    baseY,
                    radians,
                    ring.length,
                    ring.width
                );


            queue.push({

                points:
                    points,

                color:
                    ring.color

            });
        }
    }


    return queue;
}


// =====================================================
// WRITE "my love"
// =====================================================

function writeLove(
    x,
    y,
    color
) {

    ctx.save();

    ctx.fillStyle =
        color;

    ctx.font =
        `bold ${8 * SCALE}px Arial`;

    ctx.textAlign =
        "center";

    ctx.textBaseline =
        "middle";


    ctx.fillText(
        WORD,
        screenX(x),
        screenY(y)
    );


    ctx.restore();
}


// =====================================================
// PETAL ANIMATION
// =====================================================

let petalQueue = [];

let petalIndex = 0;

let pointIndex = 0;


function startFlower() {

    drawBackground();

    petalQueue =
        makePetalQueue();

    petalIndex = 0;

    pointIndex = 0;

    message.style.opacity =
        "0";

    drawNextPoint();
}


function drawNextPoint() {

    if (
        petalIndex >=
        petalQueue.length
    ) {

        finishFlower();

        return;
    }


    const petal =
        petalQueue[petalIndex];


    if (
        pointIndex <
        petal.points.length
    ) {

        const point =
            petal.points[pointIndex];


        writeLove(
            point.x,
            point.y,
            petal.color
        );


        pointIndex++;


        setTimeout(
            drawNextPoint,
            POINT_DELAY
        );

        return;
    }


    petalIndex++;

    pointIndex = 0;


    setTimeout(
        drawNextPoint,
        PETAL_DELAY
    );
}


// =====================================================
// TURTLE CIRCLE
// =====================================================

function turtleCircle(
    state,
    radius,
    extent,
    path
) {

    const steps =
        Math.max(
            40,
            Math.ceil(
                Math.abs(extent) * 4
            )
        );


    const step =
        extent / steps;


    for (
        let i = 0;
        i < steps;
        i++
    ) {

        const centerX =
            state.x +
            Math.cos(
                (state.heading + 90) *
                Math.PI /
                180
            ) *
            radius;


        const centerY =
            state.y +
            Math.sin(
                (state.heading + 90) *
                Math.PI /
                180
            ) *
            radius;


        const startAngle =
            Math.atan2(
                state.y - centerY,
                state.x - centerX
            );


        const newAngle =
            startAngle +
            step *
            Math.PI /
            180;


        state.x =
            centerX +
            Math.cos(newAngle) *
            radius;


        state.y =
            centerY +
            Math.sin(newAngle) *
            radius;


        state.heading +=
            step;


        path.push({

            x:
                state.x,

            y:
                state.y

        });
    }
}


// =====================================================
// GREEN STEM
// =====================================================

function drawStem() {

    const state = {

        x: 0,

        y: -30,

        heading: 260

    };


    const path = [];


    path.push({

        x:
            state.x,

        y:
            state.y

    });


    turtleCircle(
        state,
        250,
        25,
        path
    );


    const pos1 = {

        x:
            state.x,

        y:
            state.y,

        heading:
            state.heading

    };


    turtleCircle(
        state,
        250,
        20,
        path
    );


    const pos2 = {

        x:
            state.x,

        y:
            state.y,

        heading:
            state.heading

    };


    turtleCircle(
        state,
        250,
        30,
        path
    );


    ctx.save();

    ctx.strokeStyle =
        "#2e8b57";

    ctx.lineWidth =
        4 * SCALE;

    ctx.lineCap =
        "round";

    ctx.lineJoin =
        "round";


    ctx.beginPath();


    ctx.moveTo(
        screenX(path[0].x),
        screenY(path[0].y)
    );


    for (
        let i = 1;
        i < path.length;
        i++
    ) {

        ctx.lineTo(
            screenX(path[i].x),
            screenY(path[i].y)
        );
    }


    ctx.stroke();

    ctx.restore();


    return {

        pos1:
            pos1,

        pos2:
            pos2

    };
}


// =====================================================
// LEAF
// =====================================================

function drawLeaf(
    base,
    angleDeg,
    length,
    width
) {

    const angle =
        angleDeg *
        Math.PI /
        180;


    const points =
        createPetalPoints(
            base.x,
            base.y,
            angle,
            length,
            width
        );


    ctx.save();

    ctx.fillStyle =
        "#2e8b57";


    ctx.beginPath();


    ctx.moveTo(
        screenX(
            points[0].x
        ),
        screenY(
            points[0].y
        )
    );


    for (
        let i = 1;
        i < points.length;
        i++
    ) {

        ctx.lineTo(
            screenX(
                points[i].x
            ),
            screenY(
                points[i].y
            )
        );
    }


    ctx.closePath();

    ctx.fill();

    ctx.restore();
}


// =====================================================
// LEAVES
// =====================================================

function drawLeaves(
    stemData
) {

    drawLeaf(
        stemData.pos1,
        160,
        50,
        25
    );


    drawLeaf(
        stemData.pos2,
        20,
        55,
        28
    );
}


// =====================================================
// RANDOM <3
// =====================================================

function drawRandomHearts() {

    ctx.save();

    ctx.fillStyle =
        "#ff99cc";

    ctx.font =
        "bold 10px Courier New";

    ctx.textAlign =
        "center";

    ctx.textBaseline =
        "middle";


    let count = 0;


    while (
        count < 12
    ) {

        const x =
            Math.floor(
                Math.random() * 501
            ) - 250;


        const y =
            Math.floor(
                Math.random() * 501
            ) - 250;


        if (
            Math.hypot(x, y) > 130
        ) {

            ctx.fillText(
                "<3",
                screenX(x),
                screenY(y)
            );


            count++;
        }
    }


    ctx.restore();
}


// =====================================================
// MESSAGE — ONE LETTER AT A TIME
// =====================================================

function showFinalMessage() {

    const text =
        "Maan tokhe pyaar tho karyan ❤️";


    let index = 0;


    message.textContent =
        "";

    message.style.opacity =
        "1";


    function typeText() {

        if (
            index < text.length
        ) {

            message.textContent =
                text.substring(
                    0,
                    index + 1
                );


            index++;


            setTimeout(
                typeText,
                120
            );

        }

    }


    typeText();
}


// =====================================================
// FINISH
// =====================================================

function finishFlower() {

    // Flower complete
    // ↓

    const stemData =
        drawStem();


    // Stem complete
    // ↓

    drawLeaves(
        stemData
    );


    // Leaves complete
    // ↓

    drawRandomHearts();


    // Everything complete
    // ↓

    // Message flower ke UPPER side
    // ek-ek letter karke

    showFinalMessage();
}


// =====================================================
// CLICK TO CLOSE
// =====================================================

document.addEventListener(
    "click",
    function () {

        document.body.style.transition =
            "opacity 0.6s ease";

        document.body.style.opacity =
            "0";


        setTimeout(
            function () {

                document.body.style.display =
                    "none";

            },
            600
        );
    }
);


// =====================================================
// RESIZE
// =====================================================

window.addEventListener(
    "resize",
    function () {

        resizeCanvas();

    }
);


// =====================================================
// START
// =====================================================

window.addEventListener(
    "load",
    function () {

        startFlower();

    }
);
