import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmisionReciboComponent } from './emision-recibo.component';

describe('EmisionReciboComponent', () => {
  let component: EmisionReciboComponent;
  let fixture: ComponentFixture<EmisionReciboComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmisionReciboComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EmisionReciboComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
