import { ChangeDetectorRef, Component, NgZone } from '@angular/core';
import { CountryProperties } from '../country-properties';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './map.html',
  styleUrl: './map.css'
})
export class Map {
  country: any = null;
  
  constructor(private countryProperties: CountryProperties,
              private cdr: ChangeDetectorRef,
              private ngZone: NgZone
  ) {}

  /*ngOnInit(): void {
    this.getCountryProperties('au');
  }
    
  EXAMPLE FOR JSON RENDERING
  */

    getCountryProperties(code: string): void {
      this.countryProperties.getCountry(code.toLowerCase()).subscribe({
        next: (response: any) => {
          this.ngZone.run(() => {
            this.country = response?.[1]?.[0];
            this.cdr.detectChanges();
          });
        },
        error: () => {
          this.ngZone.run(() => {
            this.country = null;
            this.cdr.detectChanges();
          });
        }
      });
    }

    onMapHover(event: MouseEvent): void {
    let target = event.target as SVGPathElement;
    let id = (target?.tagName === 'path') ? target.id?.toLowerCase() : null;

    if (id) {
      this.getCountryProperties(id);
    }
  }

}
