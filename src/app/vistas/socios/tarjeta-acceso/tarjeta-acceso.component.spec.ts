import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TarjetaAccesoComponent } from './tarjeta-acceso.component';

describe('TarjetaAccesoComponent', () => {
  let component: TarjetaAccesoComponent;
  let fixture: ComponentFixture<TarjetaAccesoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetaAccesoComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TarjetaAccesoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
