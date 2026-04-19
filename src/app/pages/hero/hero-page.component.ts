import { ChangeDetectionStrategy, Component, signal } from "@angular/core";


@Component({
  templateUrl: 'hero-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class HeroPageComponent {

  name = signal('Ironman');
  age = signal(45)


  constructor() {

  }

  getHeroDescription(){
    return `${ this.name() } - ${ this.age() }`;
  }

  changeHero(): void{
    this.name.set('Spiderman');
    this.age.set(30);
  }

  changeAge(): void{
    this.age.update( (currentAge) => currentAge  = 60 );
  }

  resetForm(): void{
    this.name.set('Ironman');
    this.age.set(45);
  }

}
