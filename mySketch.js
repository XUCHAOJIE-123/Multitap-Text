// For the #WCCChallenge, theme: "textmode."
// This sketch attempts to recreate the exquisite agony of composing
// SMS messages using the multitap text-entry paradigm, which was standard
// on cell phones before the proliferation of touchscreen displays.
// https://en.wikipedia.org/wiki/Multi-tap
// Nokia font: distributed freely by Zeh Fernando,
// https://fontmeme.com/fonts/nokia-cellphone-fc-font

let osc1, env1;
let buttons = [];
let ntext = ["!?.,@#$%&-+", "ABC", "DEF", "GHI", "JKL", "MNO", "PQRS", "TUV", "WXYZ"];
let message = "_";
let timer = 0;
let lastkey = '';
let keyindex = 0;
let shift = 0;
let toggle = true;
let lastindex = 0;
let nextindex = 0;

function preload() {
	font = loadFont("Roboto-Medium.ttf");
	font2 = loadFont("nokiafc22.ttf")
}

function setup() {
	createCanvas(windowHeight, windowHeight);
	setupOscillator();
	createButtons();
}

function setupOscillator() {
	osc1 = new p5.Oscillator('square');
	env1 = new p5.Envelope();
	env1.setADSR(0.01, 0.01, 0.01, 0.01);
	osc1.start();
	osc1.amp(0);
}

function createButtons() {
	let x = -height / 7;
	let y = height / 24;
	for (let i = 1; i < 10; i++) {
		buttons.push(new Button(x, y, height / 8, height / 10, i, ntext[i - 1], 48 + i, height / 24));
		x += height / 7;
		if (x > height / 7) {
			x = -height / 7;
			y += height / 9;
		}
	}
	buttons.push(new Button(0, y, height / 8, height / 10, 0, "back", 48, height / 24));
	buttons.push(new Button(-height / 7, y, height / 8, height / 10, "*", "space", 82, height / 24));
	buttons.push(new Button(height / 7, y, height / 8, height / 10, "#", "shift", 66, height / 24));
}

function draw() {
	background(40);
	translate(height / 2, height / 2);
	drawPhone();
	for (let b of buttons) {
		b.show();
	}
	if (frameCount < 60) return;
	drawMessage();
	drawTopDisplay();
}

function drawPhone() {
	rectMode(CENTER);
	strokeWeight(2 * height / 566);
	stroke(255, 80);
	fill(50)
	rect(0, height / 300, 0.5 * height, 0.95 * height, height / 16);
	stroke(0, 120);
	fill(200, 40);
	rect(0, 0, 0.5 * height, 0.95 * height, height / 16);
	stroke(0, 50)
	noFill();
	ellipse(0, -height / 2.3, height / 32);
	ellipse(0, -height / 2.3, height / 64);
	fill(0, 200);
	ellipse(0, -height / 2.3, height / 128);
	if (frameCount > 60) fill(137, 255, 54, 140);
	else fill(150, 140);
	rect(0, -height / 4.5, 0.42 * height, height / 3, height / 100);
	noFill();
	stroke(255, 80);
	rect(0, -height / 4.48, 0.42 * height, height / 3, height / 100);
}

function drawMessage() {
	textFont(font2);
	noStroke();
	fill(50, 180);
	textSize(height / 36);
	textAlign(LEFT, TOP);
	if (message.substring(message.length - 1) == '_' && toggle) text(message, 0, -height / 5, height * 0.4, height / 4);
	else if (message.substring(message.length - 1) == '_' && !toggle) text(message.substring(0, message.length - 1), 0, -height / 5, height * 0.4, height / 4);
	else text(message, 0, -height / 5, height * 0.4, height / 4);
	if (frameCount % 12 == 0) toggle = !toggle;
	timer += 1;
	if (timer == 60 && message.substring(message.length - 1) != '_') {
		let last = message.length;
		message = message.substring(0, last) + '_';
		keyindex = 0;
		lastkey = ' ';
		if (shift == 1) shift = 0;
		lastindex = nextindex;
	}
}

function drawTopDisplay() {
	textAlign(LEFT, TOP);
	let h = hour();
	if (h > 12) h -= 12;
	text(nf(h, 2) + ":" + nf(minute(), 2) + ":" + nf(second(), 2), 0.06 * height, -height / 2.6);
	if (shift == 2) text("123", -height * 0.2, -height / 2.6);
	else if (shift == 1) text("ABC", -height * 0.2, -height / 2.6);
	else text("abc", -height * 0.2, -height / 2.6);
	fill(0, 40)
	let x = -height * 0.125;
	let y = -height / 2.81;
	let lim = ceil(1 + 4 * noise(frameCount / 120));
	for (let h = 1; h <= 5; h++) {
		rectMode(CORNER);
		rect(x, y, height / 150, -h * height / 180);
		x += height / 120;
	}
	fill(0, 90);
	x = -height * 0.125;
	for (let h = 1; h <= lim; h++) {
		rectMode(CORNER);
		rect(x, y, height / 150, -h * height / 180);
		x += height / 120;
	}
	noFill();
	stroke(0, 100);
	line(-height * 0.2, -height / 2.85, height * 0.2, -height / 2.85);
}

function mousePressed() {
	userStartAudio();
	for (let b of buttons) {
		if (b.contains(mouseX - height / 2, mouseY - height / 2)) {
			if (b.txt1 == "#") {
				shift = (shift + 1) % 3;
			} else if (b.txt1 == "0" && message.length > 0 && shift < 2) {
				message = message.substring(0, message.length - 2) + '_';
			} else {
				timer = 0;
				if (b.txt1 == "*") {
					lastkey = " ";
					timer = 40;
					keyindex = 0;
				} else if (shift == 2) {
					lastkey = b.txt1;
				} else if (shift == 1) {
					lastkey = b.txt2.substring(keyindex, keyindex + 1);
				} else {
					lastkey = b.txt2.substring(keyindex, keyindex + 1).toLowerCase();
				}
				let last = message.length - 1;
				message = message.substring(0, last) + lastkey;
				keyindex = (keyindex + 1) % b.txt2.length;
				nextindex = buttons.indexOf(b);
			}
			b.c = color(255, 100);
			userStartAudio();
			if (buttons.indexOf(b) == 9 && shift == 2) osc1.freq(4000);
			else if (buttons.indexOf(b) < 9) osc1.freq(4000);
			else osc1.freq(5000);
			env1.play(osc1);
		}
	}
}

function mouseReleased() {
	for (let b of buttons) {
		b.c = color(50, 200);
	}
}