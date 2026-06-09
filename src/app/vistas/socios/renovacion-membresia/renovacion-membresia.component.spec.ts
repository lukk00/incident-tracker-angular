import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RenovacionMembresiaComponent } from './renovacion-membresia.component';

describe('RenovacionMembresiaComponent', () => {
  let component: RenovacionMembresiaComponent;
  let fixture: ComponentFixture<RenovacionMembresiaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RenovacionMembresiaComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RenovacionMembresiaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
