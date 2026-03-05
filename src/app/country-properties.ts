import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CountryProperties {

  private apiCall = 'https://api.worldbank.org/v2/country/';

  constructor(private http: HttpClient) { }

  public getCountry(code: string) {
    return this.http.get(this.apiCall + code, {
      params: {
        format: 'json'
      }
    });
  }
}
