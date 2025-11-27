

import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TvmazeService } from './tvmaze';

describe('TvmazeService', () => {
  let service: TvmazeService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TvmazeService]
    });
    service = TestBed.inject(TvmazeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
