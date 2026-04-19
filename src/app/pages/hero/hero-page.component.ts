import { UpperCasePipe } from "@angular/common";
import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";


@Component({
  templateUrl: 'hero-page.component.html',
  imports: [UpperCasePipe]
})

export class HeroPageComponent {

  name = signal('Ironman');
  age = signal(45)


  heroDescription = computed(() => {
    const description = `${ this.name() } - ${ this.age() }`;
    console.log('Calculando descripción del héroe');
    return description;
  });


  capitalizedName = computed(() => this.name().toUpperCase());


  constructor() {

  }

  /* getHeroDescription(){
    return `${ this.name() } - ${ this.age() }`;
  } */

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
