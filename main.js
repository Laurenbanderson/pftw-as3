let rotateBy = 3
function setup(){
    createCanvas (800, 800);
    background(0);
    angleMode(DEGREES);
    //using color mode 
    colorMode(HSB, 360, 100, 100);
}
function makeArm(rotateBy) {
    let alt = Math.round(rotateBy / 360);
    let hue = (120 + rotateBy * 0.5) % 360;
    noFill ();
    stroke(hue, 100, 100);
    strokeWeight(1);
    rect(0, 0 + alt, 700 / alt);
}
function draw(){
    translate(400, 400);
    rotate(rotateBy);
    makeArm (rotateBy);
    rotateBy += 5;
}
function mousePressed(){
   if (isLooping()){
    noLoop();
    } else {
    loop();
    }
}
function keyPressed(){
    if (key === ' ')
    if (isLooping()){
     noLoop();
     } else {
     loop();
     }
 }
window.alert ("After clicking 'OK' a piece of art will begin to display. Click or press the space bar to pause and click again to resume. Enjoy my art!") 