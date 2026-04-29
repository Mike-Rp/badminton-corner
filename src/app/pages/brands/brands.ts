import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-brands',
  imports: [RouterLink],
  templateUrl: './brands.html',
  styleUrl: './brands.css',
})
export class Brands {
  flipped = new Set<string>();

  flip(id: string)   { this.flipped.add(id);    }
  unflip(id: string) { this.flipped.delete(id); }
  isFlipped(id: string) { return this.flipped.has(id); }

  brands = [
    {
      id: 'yonex',
      name: 'Yonex',
      country: 'Japan',
      founded: '1946',
      tagline: 'Precision Engineered for Champions',
      desc: 'The world\'s most trusted badminton brand. Yonex rackets are used by more top-ranked players than any other brand, delivering unmatched precision and power.',
      flagship: 'Astrox 100ZZ · Nanoflare 1000Z',
      initial: 'Y',
      filter: 'yonex',
    },
    {
      id: 'victor',
      name: 'Victor',
      country: 'Taiwan',
      founded: '1968',
      tagline: 'Speed Meets Power',
      desc: 'Victor pushes the boundaries of racket technology with cutting-edge materials and aerodynamic design, trusted by elite players across Asia and Europe.',
      flagship: 'Thruster F · Jetspeed S 12',
      initial: 'V',
      filter: 'victor',
    },
    {
      id: 'lining',
      name: 'Li-Ning',
      country: 'China',
      founded: '1989',
      desc: 'Born from Olympic legacy, Li-Ning blends innovation with craftsmanship. Their rackets are a favourite among world-class players for explosive power and control.',
      tagline: 'Olympic Legacy, Modern Innovation',
      flagship: 'Axforce 100 · Windstorm 78',
      initial: 'L',
      filter: 'lining',
    },
    {
      id: 'babolat',
      name: 'Babolat',
      country: 'France',
      founded: '1875',
      tagline: 'The Original Racket Maker',
      desc: 'The oldest racket brand in the world. Babolat brings French elegance and engineering heritage to badminton, offering a premium feel for discerning players.',
      flagship: 'Satelite Gravity · X-Feel Blast',
      initial: 'B',
      filter: 'babolat',
    },
    {
      id: 'apacs',
      name: 'Apacs',
      country: 'Malaysia',
      founded: '2007',
      tagline: 'Performance Without Compromise',
      desc: 'Apacs delivers professional-grade performance at accessible prices. A rising force in Southeast Asian badminton, built for serious players who demand results.',
      flagship: 'Nano Fusion Speed · Feather Weight 55',
      initial: 'A',
      filter: 'apacs',
    },
    {
      id: 'forza',
      name: 'FZ Forza',
      country: 'Denmark',
      founded: '1946',
      tagline: 'Scandinavian Craft, Global Performance',
      desc: 'FZ Forza combines Scandinavian design principles with high-performance materials, producing rackets that are as beautiful as they are powerful on court.',
      flagship: 'Precision 10000 · Power 988',
      initial: 'F',
      filter: 'forza',
    },
  ];
}
