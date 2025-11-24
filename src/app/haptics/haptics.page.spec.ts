import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HapticsPage } from './haptics.page';

describe('HapticsPage', () => {
  let component: HapticsPage;
  let fixture: ComponentFixture<HapticsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(HapticsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
