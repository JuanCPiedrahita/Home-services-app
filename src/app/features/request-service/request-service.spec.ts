import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RequestService } from './request-service';

describe('RequestService', () => {
  let component: RequestService;
  let fixture: ComponentFixture<RequestService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RequestService],
    }).compileComponents();

    fixture = TestBed.createComponent(RequestService);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
