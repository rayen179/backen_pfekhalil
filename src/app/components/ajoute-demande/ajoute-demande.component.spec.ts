import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AjouteDemandeComponent } from './ajoute-demande.component';

describe('AjouteDemandeComponent', () => {
  let component: AjouteDemandeComponent;
  let fixture: ComponentFixture<AjouteDemandeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AjouteDemandeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AjouteDemandeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
