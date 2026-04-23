import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-media-two',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, RouterLinkActive],
  templateUrl: './media-two.component.html',
  styleUrl: './media-two.component.scss'
})
export class MediaTwoComponent {
  images: string[] = [
    'assets/Rectangle 12637.png',
    'assets/Rectangle 12640.png',
    'assets/Rectangle 12641.png',
    'assets/Rectangle 12642.png',
    'assets/Rectangle 12643.png',
    'assets/Rectangle 12644.png',
    'assets/Rectangle 12652.png',
    'assets/Rectangle 12653.png',
    'assets/Rectangle 12654.png',
    'assets/Rectangle 12655.png',
    'assets/Rectangle 12656.png',
    'assets/Rectangle 12657.png',
    'assets/Rectangle 12659.png',
    'assets/Rectangle 12660.png',
    'assets/Rectangle 12638.png',
  ];
}
