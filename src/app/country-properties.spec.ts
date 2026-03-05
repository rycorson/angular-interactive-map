import { TestBed } from '@angular/core/testing';

import { CountryProperties } from './country-properties';

describe('CountryProperties', () => {
  let service: CountryProperties;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CountryProperties);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
