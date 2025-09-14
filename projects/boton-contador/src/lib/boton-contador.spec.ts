import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BotonContador } from './boton-contador';

describe('BotonContador', () => {
  let component: BotonContador;
  let fixture: ComponentFixture<BotonContador>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BotonContador]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BotonContador);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
