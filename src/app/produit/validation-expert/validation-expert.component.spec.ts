import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValidationExpertComponent } from './validation-expert.component';

describe('ValidationExpertComponent', () => {
  let component: ValidationExpertComponent;
  let fixture: ComponentFixture<ValidationExpertComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValidationExpertComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ValidationExpertComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
