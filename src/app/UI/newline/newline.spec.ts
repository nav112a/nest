import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Newline } from './newline';

describe('Newline', () => {
  let component: Newline;
  let fixture: ComponentFixture<Newline>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Newline]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Newline);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
