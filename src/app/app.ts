import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';

interface Point {
  x: number;
  y: number;
}

interface AngleZone {
  start: number;
  end: number;
}

interface Slice {
  path: string;
  color: string;
  index: string;
}

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  names: string[] = [
  "Sofía",
  "Mateo",
  "Valentina",
  "Diego",
  "Camila",
  "Daniel",
  "Regina",
  "Leonardo",
  "Isabella",
  "Sebastián",
  "Mariana",
  "Emilio",
  "Renata",
  "Julián",
  "Ana Paula",
  "Gael",
  "Victoria",
  "Andrés",
  "Alexa",
  "Santiago"
];

  zoom = signal(false);

  slices = signal<Slice[]>([]);

  constructor() {
    let slices: Slice[] = [];
    let n = 600;
    let array: number[] = this.range(n);
    for (let item of array) {
      let angle: number = 360 / n;
      let path = this.calc(angle * item);
      let color = 'background-color:' + (item % 2 ? 'blue;' : 'white;');
      let index = `z-index:` + (n + 1 - item);
      let slice = { path, color, index };
      slices.push(slice)
    }
    console.log(slices);
    this.slices.set(slices);
  }

  calc(angle: number) {
    let first: AngleZone = { start: 0, end: 45 };
    let second: AngleZone = { start: 45, end: 45 + 90 };
    let third: AngleZone = { start: 45 + 90, end: 45 + 90 * 2 };
    let fourth: AngleZone = { start: 45 + 90 * 2, end: 45 + 90 * 3 };
    let fifth: AngleZone = { start: 45 + 90 * 3, end: 360 };

    let radians = (Math.PI / 180) * angle;
    let pendant = Math.tan(radians);
    let component = (pendant * (100 - 0) + 0) / 2;
    component = component * -1 + 50;
    let point: Point = { x: 0, y: 0 };

    if (angle > first.start && angle <= first.end) {
      let component = pendant * (50);
      component = component * -1 + 50;
      point = { x: 100, y: component };
    }
    if (angle > second.start && angle <= second.end) {
      let component = ((50) / pendant);
      component = component + 50;
      point = { x: component, y: 0 };
    }
    if (angle > third.start && angle <= third.end) {
      let component = pendant * -50;
      component = component * -1 + 50;
      point = { x: 0, y: component };
    }
    if (angle > fourth.start && angle <= fourth.end) {
      let component = ((-50) / pendant);
      component = component + 50;
      point = { x: component, y: 100 };
    }
    if (angle > fifth.start && angle <= fifth.end) {
      let component = pendant * (50);
      component = component * -1 + 50;
      point = { x: 100, y: component };
    }

    let corners = '';
    if (angle >= 90 * 3 + 45)
      corners += `,${100}% ${100}%`;
    if (angle >= 90 * 2 + 45)
      corners += `,${0}% ${100}%`;
    if (angle >= 90 + 45)
      corners += `,${0}% ${0}%`;
    if (angle > 45)
      corners += `,${100}% ${0}%`;
    // let path = `clip-path: polygon(${100}% ${50}%,${50}% ${50}%,${point.x}% ${point.y}%)`;
    let path = `clip-path: polygon(${100}% ${50}%,${50}% ${50}%,${point.x}% ${point.y}%${corners});`;
    console.log(path);
    return path;
  }

  range(n: number): number[] {
    return Array.from({ length: n }, (_, i) => i + 1);
  }

}

