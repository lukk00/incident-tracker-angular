import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResumenInscripcionComponent } from './resumen-inscripcion.component';

describe('ResumenInscripcionComponent', () => {
  let component: ResumenInscripcionComponent;
  let fixture: ComponentFixture<ResumenInscripcionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResumenInscripcionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ResumenInscripcionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
