import { Component, OnInit, OnDestroy } from '@angular/core';
import { NgStyle } from '@angular/common';

@Component({
  selector: 'app-carousel',
  imports: [NgStyle],
  templateUrl: './carousel.html',
  styleUrl: './carousel.css'
})
export class Carousel implements OnInit, OnDestroy {
  slides = [
    { src: 'images/image 68.png', alt: 'Astrox Series' },
    { src: 'images/image 69.png', alt: 'Thruster Series' },
    { src: 'images/Link 2.png',   alt: 'Nanoflare Series' },
    { src: 'images/Link 3.png',   alt: 'Astrox 100ZZ' },
    { src: 'images/Link 4.png',   alt: 'Voltric Series' },
    { src: 'images/Link 6.png',   alt: 'Auraspeed Series' },
  ];

  currentIndex = 0;
  private timer: any;

  ngOnInit(): void {
    this.startTimer();
  }

  ngOnDestroy(): void {
    clearInterval(this.timer);
  }

  get trackStyle() {
    return { transform: `translateX(-${this.currentIndex * 100}%)` };
  }

  go(index: number): void {
    this.currentIndex = ((index % this.slides.length) + this.slides.length) % this.slides.length;
    this.resetTimer();
  }

  prev(): void { this.go(this.currentIndex - 1); }
  next(): void { this.go(this.currentIndex + 1); }

  private startTimer(): void {
    this.timer = setInterval(() => this.go(this.currentIndex + 1), 4500);
  }

  private resetTimer(): void {
    clearInterval(this.timer);
    this.startTimer();
  }
}
