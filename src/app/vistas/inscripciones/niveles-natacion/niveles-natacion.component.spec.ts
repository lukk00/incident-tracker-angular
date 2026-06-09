import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NivelesNatacionComponent } from './niveles-natacion.component';

describe('NivelesNatacionComponent', () => {
  let component: NivelesNatacionComponent;
  let fixture: ComponentFixture<NivelesNatacionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NivelesNatacionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NivelesNatacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
