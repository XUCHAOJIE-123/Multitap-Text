class Button {
	constructor(x, y, w, h, txt1, txt2, id, sz) {
		this.x = x;
		this.y = y;
		this.w = w;
		this.h = h;
		this.txt1 = txt1;
		this.txt2 = txt2;
		this.c = color(50, 200);
		this.id = id;
		this.sz = sz;
	}
	show() {
		push();
		translate(this.x, this.y);
		rectMode(CENTER);
		stroke(this.c);
		noFill();
		rect(0, height / 300, this.w, this.h, height / 60);
		stroke(100, 80);
		fill(0, 80);
		strokeWeight(2 * height / 566)
		rect(0, 0, this.w, this.h, height / 80);
		textAlign(CENTER, CENTER);
		textFont(font);
		noStroke();
		fill(255, 140);
		textSize(this.sz);
		text(this.txt1, 0, this.h / 9, this.w, this.h);
		textSize(this.sz / 1.5);
		if (this.txt1 == "1") {
			textSize(this.sz/2)
			text("punctuation", 0, -this.h / 4, this.w, this.h);
		}
		else text(this.txt2, 0, -this.h / 4, this.w, this.h);
		pop();
	}
	contains(x, y) {
		return (x > this.x - this.w / 2 && x < this.x + this.w / 2 && y > this.y - this.h / 2 && y < this.y + this.h / 2);
	}
}