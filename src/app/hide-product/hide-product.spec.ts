import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HideProduct } from './hide-product';

describe('HideProduct', () => {
  let component: HideProduct;
  let fixture: ComponentFixture<HideProduct>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HideProduct]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HideProduct);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
