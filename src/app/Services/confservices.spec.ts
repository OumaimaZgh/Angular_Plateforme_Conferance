import { TestBed } from '@angular/core/testing';

import { Confservices } from './confservices';

describe('Confservices', () => {
  let service: Confservices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Confservices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
