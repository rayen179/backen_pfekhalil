import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StartDesignComponent } from './start-design.component';

describe('StartDesignComponent', () => {
  let component: StartDesignComponent;
  let fixture: ComponentFixture<StartDesignComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StartDesignComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StartDesignComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
