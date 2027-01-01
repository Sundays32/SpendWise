import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Forgotpw } from './forgotpw';

describe('Forgotpw', () => {
  let component: Forgotpw;
  let fixture: ComponentFixture<Forgotpw>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Forgotpw],
    }).compileComponents();

    fixture = TestBed.createComponent(Forgotpw);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
