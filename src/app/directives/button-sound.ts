import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: 'button, [mat-button], [mat-raised-button], [mat-icon-button]',
  standalone: true
})
export class ButtonSoundDirective {
  private audio = new Audio();

  constructor() {
    this.audio.src = 'assets/mixkit-mouse-click-close-1113.wav'; 
    this.audio.load();
  }

  @HostListener('click') onClick() {
    this.audio.currentTime = 0;
    this.audio.play();
  }
}
