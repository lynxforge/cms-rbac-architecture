import { TestBed } from '@angular/core/testing';

import { ClientInsightService } from './client-insight.service';

describe('ClientInsightService', () => {
  let service: ClientInsightService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ClientInsightService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
