import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnalyticsChart } from './analytics-chart';

describe('AnalyticsChart', () => {
  let component: AnalyticsChart;
  let fixture: ComponentFixture<AnalyticsChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnalyticsChart],
    }).compileComponents();

    fixture = TestBed.createComponent(AnalyticsChart);
    component = fixture.componentInstance;

    // Set the required "data" input before Angular tries to render the template
    fixture.componentRef.setInput('data', []);

    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});