import { ChangeDetectionStrategy, Component, signal } from "@angular/core";


@Component({
  templateUrl: 'counter-page.component.html',
  styles: `
    button {
      padding: 5px;
      margin: 5px 10px;
      width: 75px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class CounterPageComponent {

  counter = 10;
  counterSignal = signal(10)


  constructor() {

  }

  increaseBy(value: number) {
    this.counter += value;
    /* Actualizar una señal en base a un valor anterior */
    this.counterSignal.update( current => current + value)
  }

  decreaseBy(value: number){
    if(this.counter > 0){
      this.counter -= value;
    }

  }

  reset():void{
    this.counter = 0;
    this.counterSignal.set(0);
  }
}
